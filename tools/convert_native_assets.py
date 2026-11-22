#!/usr/bin/env python3
"""Convert curated Kenney GLBs to self-contained USDZ using macOS USD tools.

Apple's GLB importer selects the first animation. Export one explicitly
selected clip per character file so RealityKit playback is unambiguous.
This is an authoring tool, never an Xcode build dependency.
"""
import argparse
from datetime import date
import hashlib
import json
import re
import shutil
import struct
import subprocess
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'ios/RushHour/Models'
SOURCE = ROOT / 'assets/native-source'
SELECTION = [
    ('kenney_mini-characters', 'Models/GLB format/character-worker.glb', 'worker', ('idle', 'walk', 'sit')),
    ('kenney_furniture-kit', 'Models/GLTF format/tableRound.glb', 'table', (None,)),
    ('kenney_furniture-kit', 'Models/GLTF format/chair.glb', 'chair', (None,)),
    ('kenney_furniture-kit', 'Models/GLTF format/kitchenBar.glb', 'counter', (None,)),
    ('kenney_furniture-kit', 'Models/GLTF format/pottedPlant.glb', 'plant', (None,)),
]

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def run(*args):
    result = subprocess.run(args, capture_output=True, text=True)
    if result.returncode:
        raise RuntimeError(result.stdout + result.stderr)
    return result.stdout + result.stderr

def split_glb(data):
    length = struct.unpack_from('<I', data, 12)[0]
    return json.loads(data[20:20+length]), data[20+length:]

def write_clip(source, target, clip):
    doc, tail = split_glb(source.read_bytes())
    doc['animations'] = [a for a in doc.get('animations', []) if a['name'] == clip]
    if len(doc['animations']) != 1:
        raise ValueError(f'Clip {clip} not found exactly once')
    data = json.dumps(doc, separators=(',', ':')).encode()
    data += b' ' * (-len(data) % 4)
    target.write_bytes(struct.pack('<III', 0x46546C67, 2, 20+len(data)+len(tail))
                       + struct.pack('<II', len(data), 0x4E4F534A) + data + tail)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify committed assets without conversion or parent source packs')
    args = parser.parse_args()
    if args.check:
        manifest = json.loads((ROOT / 'assets/manifests/native-assets.json').read_text())
        for row in manifest['assets']:
            for key in ('source', 'output'):
                path = ROOT / row['source_copy' if key == 'source' else 'output_path']
                if sha(path) != row[key + '_sha256']:
                    raise ValueError(f'Hash mismatch: {path}')
            for texture in row['textures']:
                if sha(ROOT / texture['path']) != texture['sha256']:
                    raise ValueError(f"Texture hash mismatch: {texture['path']}")
            with zipfile.ZipFile(ROOT / row['output_path']) as archive:
                if archive.testzip() is not None or not any(name.endswith('.usdc') for name in archive.namelist()):
                    raise ValueError(f"Invalid USDZ package: {row['id']}")
        print(f"Native asset integrity passed: {len(manifest['assets'])} bundled USDZ files")
        return
    OUTPUT.mkdir(parents=True, exist_ok=True)
    rows = []
    for pack, relative, name, clips in SELECTION:
        source = SOURCE / pack / relative
        if not source.exists():
            original = ROOT.parent / pack / relative
            source.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(original, source)
            doc, _ = split_glb(source.read_bytes())
            for image in doc.get('images', []):
                uri = image.get('uri')
                if uri and not uri.startswith('data:'):
                    target = source.parent / uri
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(original.parent / uri, target)
        for clip in clips:
            identifier = f'{name}-{clip}' if clip else name
            with tempfile.TemporaryDirectory(prefix='rushhour-usd-') as directory:
                work = Path(directory)
                glb = work / f'{identifier}.glb'
                if clip:
                    write_clip(source, glb, clip)
                else:
                    shutil.copyfile(source, glb)
                doc, _ = split_glb(glb.read_bytes())
                textures = []
                for image in doc.get('images', []):
                    uri = image.get('uri')
                    if uri and not uri.startswith('data:'):
                        target = work / uri
                        target.parent.mkdir(parents=True, exist_ok=True)
                        shutil.copyfile(source.parent / uri, target)
                        textures.append({'path': (source.parent / uri).relative_to(ROOT).as_posix(),
                                         'sha256': sha(source.parent / uri)})
                usda = work / f'{identifier}.usda'
                run('/usr/bin/usdcat', str(glb), '-o', str(usda))
                # The importer encodes external GLB textures as package-like
                # references. Point them at real copied files before packaging.
                text = re.sub(r'@[^@\n]+\.glb\[([^\]]+)\]@',
                              lambda m: '@' + m.group(1) + '@', usda.read_text())
                usda.write_text(text)
                usdc = work / f'{identifier}.usdc'
                run('/usr/bin/usdcat', str(usda), '-o', str(usdc))
                target = OUTPUT / f'{identifier}.usdz'
                run('/usr/bin/usdzip', '--arkitAsset', str(usdc), str(target))
                validation = run('/usr/bin/usdchecker', str(target))
                if 'Success!' not in validation:
                    raise RuntimeError(validation)
                end = re.search(r'endTimeCode = ([0-9.eE+-]+)', text)
                rows.append({'id': identifier, 'source_pack': pack, 'source_path': relative,
                             'source_copy': source.relative_to(ROOT).as_posix(), 'source_sha256': sha(source),
                             'output_path': target.relative_to(ROOT).as_posix(), 'output_sha256': sha(target),
                             'license': 'CC0-1.0',
                             'source_url': 'https://kenney.nl/assets/' + pack.removeprefix('kenney_'),
                             'license_notice': 'docs/licenses/' + pack.replace('_', '-') + '.txt',
                             'clip': clip, 'duration_seconds': float(end[1]) if end else None,
                             'textures': textures, 'conversion': 'Select clip, GLB to USDA, resolve texture paths, USDC to USDZ',
                             'tool': 'macOS usdcat/usdzip', 'tool_version': run('/usr/bin/usdcat', '--version').strip(),
                             'checked_on': date.today().isoformat(), 'validation': 'usdchecker passed'})
                print(f'{identifier}: packaged and validated')
    (ROOT / 'assets/manifests/native-assets.json').write_text(json.dumps({'schema_version': 1, 'assets': rows}, indent=2) + '\n')

if __name__ == '__main__':
    main()
