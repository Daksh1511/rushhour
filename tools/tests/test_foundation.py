"""Exercise change coverage and attribution guards in disposable repositories."""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]

class FoundationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        for name in ('tools/check_project.py', 'src/contract/rushhour-contract.ts'):
            target = self.root / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / name, target)
        (self.root / 'docs/changes').mkdir(parents=True)
        (self.root / 'README.md').write_text('# Fixture\n')
        subprocess.run(['git', 'init', '-q', str(self.root)], check=True)
        paths = ['README.md', 'tools/check_project.py', 'src/contract/rushhour-contract.ts', 'docs/changes/test.json']
        record = {'id':'test','date':'2026-11-16','task':'test','goal':'Validate guards','summary':'Fixture',
                  'checks':[],'outcome':'fixture','next_action':'none','files':[
                      {'path':p,'change':'Create fixture','why':'Test guard','goal':'Test coverage',
                       'verification':'Test fixture','result':'not_run'} for p in paths]}
        (self.root / 'docs/changes/test.json').write_text(json.dumps(record))
        self.stage()

    def tearDown(self):
        self.temp.cleanup()

    def stage(self):
        subprocess.run(['git', '-C', str(self.root), 'add', '.'], check=True)

    def check(self):
        return subprocess.run([sys.executable, str(self.root / 'tools/check_project.py'), '--staged'],
                              capture_output=True, text=True)

    def test_complete_staged_record_passes(self):
        self.assertEqual(self.check().returncode, 0)

    def test_unrecorded_new_file_is_rejected(self):
        (self.root / 'missed.txt').write_text('Unrecorded change')
        self.stage()
        result = self.check()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('missed.txt', result.stderr)

    def test_unstaged_log_update_does_not_cover_staged_file(self):
        (self.root / 'missed.txt').write_text('Unrecorded change')
        self.stage()
        path = self.root / 'docs/changes/test.json'
        record = json.loads(path.read_text())
        entry = dict(record['files'][0], path='missed.txt')
        record['files'].append(entry)
        path.write_text(json.dumps(record))
        self.assertNotEqual(self.check().returncode, 0)

    def test_contract_mutation_is_rejected(self):
        path = self.root / 'src/contract/rushhour-contract.ts'
        path.write_bytes(path.read_bytes() + b'\n')
        self.stage()
        self.assertIn('Frozen contract differs', self.check().stderr)

    def test_false_result_label_is_rejected(self):
        path = self.root / 'docs/changes/test.json'
        record = json.loads(path.read_text())
        record['files'][0]['result'] = 'probably'
        path.write_text(json.dumps(record))
        self.stage()
        self.assertNotEqual(self.check().returncode, 0)

    def test_commit_attribution_guard(self):
        path = self.root / 'message.txt'
        path.write_text('Add restaurant scene\n')
        hook = ROOT / '.githooks/commit-msg'
        self.assertEqual(subprocess.run(['sh', str(hook), str(path)], capture_output=True).returncode, 0)
        path.write_text('Add restaurant scene\n\nCo-authored-by: Claude <noreply@example.com>\n')
        self.assertNotEqual(subprocess.run(['sh', str(hook), str(path)], capture_output=True).returncode, 0)

if __name__ == '__main__':
    unittest.main()
