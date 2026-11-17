#!/usr/bin/env python3
"""Preserve supplied references and compare their shared interface before extraction."""
import hashlib
import json
import shutil
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
DOCS = ('RushHour_1_Game_Plan.docx', 'RushHour_2_Game_Brain_Build_Prompt.docx', 'RushHour_3_UI_Build_Prompt.docx')

def sha(data):
    return hashlib.sha256(data).hexdigest()

def text_from_docx(path):
    with ZipFile(path) as archive:
        tree = ET.fromstring(archive.read('word/document.xml'))
    paras = [''.join(t.text or '' for t in p.findall('.//w:t', NS)) for p in tree.findall('.//w:p', NS)]
    return '\n'.join(p for p in paras if p)

def contract(text):
    start = text.index('// rushhour-contract.ts')
    end = text.index('  deserialize(json: string): Result<{ state: CampaignState; history: RunSummary[] }>;')
    end = text.index('\n}', end) + 2
    return text[start:end].encode()

def main():
    records = []
    texts = {}
    for name in DOCS:
        original = SOURCE / name
        dest = ROOT / 'docs/reference/originals' / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(original, dest)
        texts[name] = text_from_docx(original)
        records.append({'kind': 'owner_reference', 'source_path': name,
                        'repository_copy': dest.relative_to(ROOT).as_posix(),
                        'sha256': sha(original.read_bytes()), 'instruction_status': 'reference_only'})
    a, b = (contract(texts[name]) for name in DOCS[1:])
    if a != b:
        raise SystemExit('The two source contracts differ; no contract was written')
    path = ROOT / 'src/contract/rushhour-contract.ts'
    if path.exists() and path.read_bytes() != a:
        raise SystemExit('Existing contract differs; refusing to overwrite')
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(a)
    (path.parent / 'rushhour-contract.sha256').write_text(sha(a) + '  rushhour-contract.ts\n')
    for folder, slug, url in (
        ('kenney_food-kit', 'kenney-food-kit', 'https://kenney.nl/assets/food-kit'),
        ('kenney_furniture-kit', 'kenney-furniture-kit', 'https://kenney.nl/assets/furniture-kit'),
        ('kenney_mini-characters', 'kenney-mini-characters', 'https://kenney.nl/assets/mini-characters'),
    ):
        source = SOURCE / folder / 'License.txt'
        dest = ROOT / 'docs/licenses' / (slug + '.txt')
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, dest)
        records.append({'kind': 'asset_license', 'pack': folder, 'source_path': folder + '/License.txt',
                        'repository_copy': dest.relative_to(ROOT).as_posix(), 'sha256': sha(source.read_bytes()),
                        'license': 'CC0-1.0', 'version': '2.0', 'source_url': url,
                        'verification': 'supplied_license_file', 'checked_on': '2026-11-16'})
    manifest = {'schema_version': 1, 'contract_sha256': sha(a), 'contract_blocks_match': True, 'sources': records}
    (ROOT / 'docs/reference/sources.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print('Preserved 3 reference documents, 3 license originals and matching shared contract')

if __name__ == '__main__':
    main()
