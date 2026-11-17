#!/usr/bin/env python3
"""Validate foundation integrity and staged per-file change-log coverage."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
FROZEN_CONTRACT_SHA = 'a9fb42b1473153bc565d910e50e3216ca83ef2af675e596fb379727942ba9867'
RESULTS = {'passed', 'failed', 'blocked', 'not_run'}

def git(*args):
    return subprocess.check_output(['git', '-C', str(ROOT), *args])

def read_record(data, label):
    record = json.loads(data)
    for key in ('id', 'date', 'task', 'goal', 'summary', 'checks', 'outcome', 'next_action', 'files'):
        if key not in record:
            raise ValueError(f'{label}: missing {key}')
    if not isinstance(record['files'], list) or not record['files']:
        raise ValueError(f'{label}: files must be a nonempty list')
    paths = set()
    for item in record['files']:
        for key in ('path', 'change', 'why', 'goal', 'verification', 'result'):
            if not isinstance(item.get(key), str) or not item[key].strip():
                raise ValueError(f'{label}: missing or empty file field {key}')
        if item['result'] not in RESULTS:
            raise ValueError(f'{label}: invalid result {item["result"]}')
        path = Path(item['path'])
        if path.is_absolute() or '..' in path.parts:
            raise ValueError(f'{label}: file path must be repository-relative')
        if item['path'] in paths:
            raise ValueError(f'{label}: duplicate file path {item["path"]}')
        paths.add(item['path'])
    return paths

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--staged', action='store_true')
    args = parser.parse_args()
    contract_path = 'src/contract/rushhour-contract.ts'
    contract = git('show', ':' + contract_path) if args.staged else (ROOT / contract_path).read_bytes()
    if hashlib.sha256(contract).hexdigest() != FROZEN_CONTRACT_SHA:
        raise SystemExit('Frozen contract differs; coordinate and record a versioned interface change')
    records = sorted((ROOT / 'docs/changes').glob('*.json'))
    if not records:
        raise SystemExit('No change records found')
    for path in records:
        read_record(path.read_bytes(), path.name)
    for path in ROOT.rglob('*.json'):
        if any(x in path.parts for x in ('.git', 'node_modules', '.expo', 'build', 'dist')):
            continue
        json.loads(path.read_bytes())
    for path in [ROOT / 'README.md', *(ROOT / 'docs').rglob('*.md')]:
        for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)', path.read_text()):
            if '://' in target or target.startswith(('#', 'mailto:')):
                continue
            target = unquote(target.split('#')[0].split(' "')[0])
            if target and not (path.parent / target).exists():
                raise SystemExit(f'Broken local link in {path.relative_to(ROOT)}: {target}')
    if args.staged:
        changed = {p.decode() for p in git('diff', '--cached', '--name-only', '--no-renames', '-z').split(b'\0') if p}
        covered = set()
        for path in changed:
            if path.startswith('docs/changes/') and path.endswith('.json'):
                try:
                    data = git('show', ':' + path)
                except subprocess.CalledProcessError:
                    continue
                covered.update(read_record(data, path))
        missing = changed - covered
        if missing:
            raise SystemExit('Staged files missing from staged change record: ' + ', '.join(sorted(missing)))
        print(f'Staged change records cover {len(changed)} files')
    print(f'Foundation checks passed; {len(records)} change record(s) valid')

if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, subprocess.CalledProcessError) as exc:
        raise SystemExit(str(exc))
