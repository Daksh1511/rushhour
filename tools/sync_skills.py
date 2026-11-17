#!/usr/bin/env python3
"""Copy canonical project skills to Claude's project discovery directory."""
import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    sources = sorted((ROOT / '.agents/skills').glob('*/SKILL.md'))
    if not sources:
        raise SystemExit('No canonical project skills found')
    errors = []
    for source in sources:
        target = ROOT / '.claude/skills' / source.parent.name / 'SKILL.md'
        if args.check:
            if not target.exists() or target.read_bytes() != source.read_bytes():
                errors.append(str(target.relative_to(ROOT)))
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(source.read_bytes())
    if errors:
        raise SystemExit('Skill copies differ: ' + ', '.join(errors))
    print(f'{len(sources)} project skills match' if args.check else f'Synced {len(sources)} project skills')

if __name__ == '__main__':
    main()
