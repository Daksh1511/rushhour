"""Regression checks for naming collisions and asset-manifest drift; no USD tools required."""
import contextlib
import importlib.util
import io
import json
from pathlib import Path
import struct
import tempfile
import unittest
from unittest.mock import patch
import zipfile

spec = importlib.util.spec_from_file_location('converter', Path(__file__).resolve().parents[1] / 'convert_native_assets.py')
converter = importlib.util.module_from_spec(spec)
spec.loader.exec_module(converter)

class NativeAssetChecks(unittest.TestCase):
    def test_duplicate_display_names_preserve_binary_and_references(self):
        doc = {'asset': {'version': '2.0'}, 'nodes': [{'name': 'fries', 'mesh': 0}, {'name': 'fries', 'mesh': 1}],
               'meshes': [{'name': 'fries', 'primitives': []}, {'name': 'fries', 'primitives': []}],
               'scenes': [{'nodes': [0, 1]}], 'scene': 0}
        data = json.dumps(doc).encode(); data += b' ' * (-len(data) % 4)
        tail = struct.pack('<II', 4, 0x004E4942) + b'1234'
        raw = struct.pack('<III', 0x46546C67, 2, 20 + len(data) + len(tail)) + struct.pack('<II', len(data), 0x4E4F534A) + data + tail
        with tempfile.TemporaryDirectory() as directory:
            original = Path(directory) / 'source.glb'; output = Path(directory) / 'derived.glb'
            original.write_bytes(raw)
            changes = converter.prepare_glb(original, output, None)
            derived, binary = converter.split_glb(output.read_bytes())
            self.assertEqual(original.read_bytes(), raw)
            self.assertEqual(binary, tail)
            self.assertEqual(derived['scenes'], doc['scenes'])
            self.assertEqual([n['mesh'] for n in derived['nodes']], [0, 1])
            self.assertEqual(len(set(n['name'] for n in derived['nodes'])), 2)
            self.assertEqual(len(set(n['name'] for n in derived['meshes'])), 2)
            self.assertEqual(len(changes), 4)

    def fixture(self, directory):
        root = Path(directory)
        for name in ['assets/manifests', 'assets/native-source', 'ios/RushHour/Models', 'docs/licenses']:
            (root / name).mkdir(parents=True)
        source = root / 'assets/native-source/model.glb'; source.write_bytes(b'source')
        texture = root / 'assets/native-source/palette.png'; texture.write_bytes(b'palette')
        output = root / 'ios/RushHour/Models/item.usdz'
        with zipfile.ZipFile(output, 'w') as z: z.writestr('item.usdc', b'package')
        notice = root / 'docs/licenses/notice.txt'; notice.write_text('test notice')
        row = {'id': 'item', 'source_copy': str(source.relative_to(root)), 'source_sha256': converter.sha(source),
               'output_path': str(output.relative_to(root)), 'output_sha256': converter.sha(output),
               'license_notice': str(notice.relative_to(root)),
               'textures': [{'path': str(texture.relative_to(root)), 'sha256': converter.sha(texture)}]}
        (root / 'assets/manifests/native-assets.json').write_text(json.dumps({'assets': [row]}))
        return root

    def test_accepts_exact_registered_files(self):
        with tempfile.TemporaryDirectory() as directory, patch.object(converter, 'SELECTION', [('pack', 'source', 'item', (None,))]), contextlib.redirect_stdout(io.StringIO()):
            converter.verify_assets(self.fixture(directory))

    def test_rejects_unregistered_bundled_model(self):
        with tempfile.TemporaryDirectory() as directory, patch.object(converter, 'SELECTION', [('pack', 'source', 'item', (None,))]):
            root = self.fixture(directory)
            (root / 'ios/RushHour/Models/retired.usdz').write_bytes(b'old')
            with self.assertRaisesRegex(ValueError, 'Bundled USDZ'):
                converter.verify_assets(root)

    def test_rejects_changed_palette(self):
        with tempfile.TemporaryDirectory() as directory, patch.object(converter, 'SELECTION', [('pack', 'source', 'item', (None,))]):
            root = self.fixture(directory)
            (root / 'assets/native-source/palette.png').write_bytes(b'changed')
            with self.assertRaisesRegex(ValueError, 'Texture hash mismatch'):
                converter.verify_assets(root)

if __name__ == '__main__': unittest.main()
