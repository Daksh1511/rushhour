#!/usr/bin/env python3
"""Convert curated Kenney GLBs to self-contained USDZ using macOS USD tools.

Apple's GLB importer selects the first animation. Export one explicitly
selected clip per character file so RealityKit playback is unambiguous.
This is an authoring tool, never an Xcode build dependency.
"""
import argparse
from collections import Counter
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
SELECTION = [('kenney_mini-characters', 'Models/GLB format/character-male-d.glb', 'sam', ('idle', 'walk', 'sit')),
 ('kenney_mini-characters', 'Models/GLB format/character-female-a.glb', 'customer-a', ('idle', 'walk', 'sit')),
 ('kenney_mini-characters', 'Models/GLB format/character-male-b.glb', 'customer-b', ('idle', 'walk', 'sit')),
 ('kenney_furniture-kit', 'Models/GLTF format/tableRound.glb', 'table', (None,)),
 ('kenney_furniture-kit', 'Models/GLTF format/chair.glb', 'chair', (None,)),
 ('kenney_furniture-kit', 'Models/GLTF format/kitchenBar.glb', 'counter', (None,)),
 ('kenney_furniture-kit', 'Models/GLTF format/pottedPlant.glb', 'plant', (None,)),
 ('kenney_food-kit', 'Models/GLB format/burger.glb', 'burger', (None,)),
 ('kenney_food-kit', 'Models/GLB format/fries.glb', 'fries', (None,)),
 ('kenney_food-kit', 'Models/GLB format/pizza.glb', 'pizza', (None,)),
 ('kenney_food-kit', 'Models/GLB format/plate.glb', 'plate', (None,)),
 ('kenney_food-kit', 'Models/GLB format/bag.glb', 'bag', (None,)),
 ('kenney_food-kit', 'Models/GLB format/frappe.glb', 'frappe', (None,))]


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

def prepare_glb(source, target, clip):
    doc, tail = split_glb(source.read_bytes())
    if clip:
        doc['animations'] = [a for a in doc.get('animations', []) if a['name'] == clip]
        if len(doc['animations']) != 1:
            raise ValueError(f'Clip {clip} not found exactly once')
    renames = []
    # glTF permits repeated display names; Apple's USD importer needs distinct prim names.
    # References and animation channels use indices, so these display-name edits do not change geometry/keyframes.
    for kind in ('nodes', 'meshes'):
        items = doc.get(kind, [])
        counts = Counter(item.get('name', '') for item in items)
        used = {item.get('name', '') for item in items}
        for index, item in enumerate(items):
            old = item.get('name', '')
            if counts[old] > 1:
                new = f'{old}_{kind}_{index}'
                while new in used:
                    new += '_unique'
                used.add(new)
                item['name'] = new
                renames.append({'kind': kind, 'index': index, 'from': old, 'to': new})
    if not clip and not renames:
        shutil.copyfile(source, target)
        return renames
    data = json.dumps(doc, separators=(',', ':')).encode()
    data += b' ' * (-len(data) % 4)
    target.write_bytes(struct.pack('<III', 0x46546C67, 2, 20+len(data)+len(tail))
                       + struct.pack('<II', len(data), 0x4E4F534A) + data + tail)
    return renames


def expected_ids():
    return {f'{name}-{clip}' if clip else name for _, _, name, clips in SELECTION for clip in clips}


def verify_assets(root):
    manifest = json.loads((root / 'assets/manifests/native-assets.json').read_text())
    ids = [row['id'] for row in manifest['assets']]
    if len(ids) != len(set(ids)) or set(ids) != expected_ids():
        raise ValueError('Native manifest does not match the curated selection')
    outputs = {row['output_path'] for row in manifest['assets']}
    bundled = {p.relative_to(root).as_posix() for p in (root / 'ios/RushHour/Models').glob('*.usdz')}
    if outputs != bundled:
        raise ValueError('Bundled USDZ files do not match the active manifest')
    for row in manifest['assets']:
        for key in ('source', 'output'):
            path = root / row['source_copy' if key == 'source' else 'output_path']
            if sha(path) != row[key + '_sha256']:
                raise ValueError(f'Hash mismatch: {path}')
        if not (root / row['license_notice']).is_file():
            raise ValueError(f"Missing license notice: {row['id']}")
        for texture in row['textures']:
            if sha(root / texture['path']) != texture['sha256']:
                raise ValueError(f"Texture hash mismatch: {texture['path']}")
        with zipfile.ZipFile(root / row['output_path']) as archive:
            if archive.testzip() is not None or not any(name.endswith('.usdc') for name in archive.namelist()):
                raise ValueError(f"Invalid USDZ package: {row['id']}")
    print(f'Native asset integrity passed: {len(ids)} registered bundled USDZ files')


def reusable(row, source, tool_version):
    try:
        return (row['source_sha256'] == sha(source) and row['tool_version'] == tool_version
                and row['output_sha256'] == sha(ROOT / row['output_path'])
                and all(sha(ROOT / t['path']) == t['sha256'] for t in row['textures']))
    except (OSError, KeyError):
        return False


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify committed assets without conversion or parent source packs')
    parser.add_argument('--force', action='store_true', help='Reconvert even when source, textures, tool version and output are unchanged')
    args = parser.parse_args()
    if args.check:
        verify_assets(ROOT)
        return
    OUTPUT.mkdir(parents=True, exist_ok=True)
    manifest_path = ROOT / 'assets/manifests/native-assets.json'
    previous = json.loads(manifest_path.read_text()) if manifest_path.exists() else {'assets': []}
    previous_by_id = {row['id']: row for row in previous['assets']}
    tool_version = run('/usr/bin/usdcat', '--version').strip()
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
            cached = previous_by_id.get(identifier)
            if not args.force and cached and reusable(cached, source, tool_version):
                rows.append(cached)
                print(f'{identifier}: retained verified output')
                continue
            with tempfile.TemporaryDirectory(prefix='rushhour-usd-') as directory:
                work = Path(directory)
                glb = work / f'{identifier}.glb'
                name_changes = prepare_glb(source, glb, clip)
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
                             'textures': textures, 'display_name_changes': name_changes, 'conversion': 'Select clip, GLB to USDA, resolve texture paths, USDC to USDZ',
                             'tool': 'macOS usdcat/usdzip', 'tool_version': tool_version,
                             'checked_on': date.today().isoformat(), 'validation': 'usdchecker passed'})
                print(f'{identifier}: packaged and validated')
    active_ids = {row['id'] for row in rows}
    retired = previous.get('retired_assets', [])
    retired_ids = {row['id'] for row in retired}
    for row in previous['assets']:
        if row['id'] not in active_ids and row['id'] not in retired_ids:
            retired.append({**row, 'status': 'retired', 'retired_on': date.today().isoformat(),
                            'reason': 'Replaced by the curated restaurant cast; original source retained, runtime output removed',
                            'last_active_commit': 'd411d851c1cd869cd0c966d36bd8d2f6d2b09bf2'})
    manifest_path.write_text(json.dumps({'schema_version': 1, 'assets': rows, 'retired_assets': retired}, indent=2) + '\n')
    verify_assets(ROOT)

if __name__ == '__main__':
    main()
