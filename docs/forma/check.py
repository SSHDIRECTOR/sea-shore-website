"""Validate the audit, optionally against a static preview dist and a FORMA checkout."""
import csv
import json
import sys
from collections import Counter
from pathlib import Path

here = Path(__file__).resolve().parent
root = here.parents[1]


def read(name):
    with (here / (name + '.csv')).open(encoding='utf-8', newline='') as file:
        return list(csv.DictReader(file))


catalogue, pages, register = map(read, ['catalogue', 'pages', 'register'])
items = {x['Key']: x for x in catalogue}
routes = {x['Page']: x['Route'] for x in pages}
assert len(items) == len(catalogue) == 394
assert len(routes) == len(pages) == 19
assert len({(x['Page'], x['Key']) for x in register}) == len(register)
assert {x['Page'] for x in register} == set(routes)
assert {x['Key'] for x in register} == {k for k, x in items.items() if x['SSH pages']}
for row in pages:
    assert row['Register keys'].split(', ') == [x['Key'] for x in register if x['Page'] == row['Page']]
for key, item in items.items():
    assert item['Reason'] and item['Source'] and item['Name']
    assert item['SSH pages'] == ', '.join(x['Page'] for x in register if x['Key'] == key)
    if item['Tier or state'] == 'Retired':
        assert not item['SSH pages']
    if item['Kind'] == 'Template' and item['Pair or contents']:
        assert all('E/' + slug in items for slug in item['Pair or contents'].split(' + '))
for row in register:
    item = items[row['Key']]
    assert row['Route'] == routes[row['Page']]
    assert row['Original'] == item['Name'] and row['FORMA source'] == item['Source']
    assert (root / row['SSH file or target']).is_file()
    assert row['Observed evidence'] and row['Next action']
    assert row['Private preview'] in ('Yes', 'No')
    if row['Private preview'] == 'Yes':
        assert row['Relationship'] in ('Adapted', 'Direct', 'Port')
        assert row['Preview revision'] and row['Test or blocker'].startswith(('Mobile', 'Chromium'))
    assert row['Public production'] == 'Unverified', 'Add independent production evidence before changing this baseline'
print(Counter(x['Kind'] for x in catalogue), Counter(x['Relationship'] for x in register))

if len(sys.argv) > 1:
    dist = Path(sys.argv[1])
    files = {('/' + str(f.relative_to(dist))).removesuffix('index.html'): f.read_text()
             for f in dist.rglob('*.html') if f.relative_to(dist).parts[0] != 'forma'}
    assert set(files) == set(routes.values()) - {routes['Global'], routes['Detail']}, set(files)
    for route, html in files.items():
        if route != '/holding/':
            assert 'class="menu"' in html and 'Escape' in html, route
        assert 'data-fx="studio-footer"' in html and 'data-directory' not in html, route
    assert '<form' not in files[routes['Callback']]
    assert 'data-gallery' in files['/'] and 'Enlarge photo' in files['/']
    assert 'data-answers' in files['/faqs/']
    homes = files['/accommodation/']
    assert 'data-fx="bar-reveal"' in homes and homes.count('data-place="') == 8
    assert 'id="areas-h"' in homes and '/accommodation/#areas-h' in files['/find-housing/']
    assert (dist / 'forma' / 'water.webp').is_file()
    for page in ['Find', 'Policies']:
        assert 'topic-links' in files[routes[page]] and 'aria-current' in files[routes[page]]
    print(len(files), 'preview pages checked')

if len(sys.argv) > 2:
    forma = Path(sys.argv[2])
    registry = json.loads((forma / 'dist/registry.json').read_text())['templates']
    snapshot = json.loads((forma / 'mcp/snapshot/catalogue.json').read_text())
    pairs = json.loads((forma / 'dist/pairs.json').read_text())
    assert {t['slug'] for t in registry} == {t['slug'] for t in snapshot['templates']}
    for kind, source in [('Template', registry), ('Essential', snapshot['essentials']['items'])]:
        group = {x['Slug']: x for x in catalogue if x['Kind'] == kind}
        assert set(group) == {x['slug'] for x in source}
        for x in source:
            row = group[x['slug']]
            assert row['Group'] == x['group'] and row['Name'] == x['name']
            if kind == 'Template':
                assert row['Key'] == 'T' + str(x['id'])
                assert row['Tier or state'] == ('Retired' if x['retired'] else x['tier'])
                assert row['Pair or contents'] == ' + '.join(pairs.get(x['slug'], []))
    for row in catalogue:
        path, _, line = row['Source'].split('/blob/')[1].split('/', 1)[1].partition('#L')
        content = (forma / path).read_text()
        if line and row['Kind'] != 'Bundle':
            assert row['Slug'].lower() in content.splitlines()[int(line)-1].lower(), row['Key']
    print('Upstream metadata and source anchors checked')

