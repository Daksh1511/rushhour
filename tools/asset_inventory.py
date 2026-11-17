#!/usr/bin/env python3
"""Audit original supplied packs without modifying or importing their assets."""
import argparse
import csv
import hashlib
import io
import json
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PACKS = ('kenney_food-kit', 'kenney_furniture-kit', 'kenney_mini-characters')

def sha(data):
    return hashlib.sha256(data).hexdigest()

def glb_info(data):
    if len(data) < 20 or data[:4] != b'glTF':
        raise ValueError('Invalid GLB header')
    version, length = struct.unpack_from('<II', data, 4)
    chunk_len, chunk_type = struct.unpack_from('<II', data, 12)
    if version != 2 or length != len(data) or chunk_type != 0x4E4F534A:
        raise ValueError('Unsupported or corrupt GLB')
    doc = json.loads(data[20:20+chunk_len])
    return {
        'rigged': bool(doc.get('skins')),
        'animations': [a.get('name', 'unnamed') for a in doc.get('animations', [])],
        'external_dependencies': [x['uri'] for group in ('buffers', 'images')
                                  for x in doc.get(group, [])
                                  if 'uri' in x and not x['uri'].startswith('data:')],
    }

def generate(source_root):
    models = []
    output = io.StringIO(newline='')
    writer = csv.writer(output, lineterminator='\n')
    writer.writerow(['pack', 'source_path', 'bytes', 'sha256'])
    for pack in PACKS:
        directory = source_root / pack
        if not directory.is_dir():
            raise ValueError(f'Source pack missing: {directory}. This audit requires the original packs.')
        for path in sorted(p for p in directory.rglob('*') if p.is_file() and p.name != '.DS_Store'):
            data = path.read_bytes()
            row = {'pack': pack, 'source_path': path.relative_to(directory).as_posix(),
                   'bytes': len(data), 'sha256': sha(data)}
            writer.writerow(row.values())
            if path.suffix.lower() == '.glb':
                models.append({**row, **glb_info(data)})
    return {
        'source-files.csv': output.getvalue().encode(),
        'source-models.json': (json.dumps({'schema_version': 1, 'models': models}, indent=2) + '\n').encode(),
    }

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source-root', type=Path, default=ROOT.parent)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    directory = ROOT / 'assets/manifests'
    try:
        outputs = generate(args.source_root)
    except (ValueError, OSError, json.JSONDecodeError) as exc:
        raise SystemExit(str(exc))
    for name, data in outputs.items():
        target = directory / name
        if args.check:
            if not target.exists() or target.read_bytes() != data:
                raise SystemExit(f'Inventory differs: {target}. Review source changes before regenerating.')
        else:
            directory.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
    print('Source inventory verified' if args.check else 'Source inventory generated')

if __name__ == '__main__':
    main()
