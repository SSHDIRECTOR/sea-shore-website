"""Build the FORMA reference browser inside an owner-only static SSH preview."""
import csv
import json
from pathlib import Path
import shutil
import sys

docs = Path(__file__).resolve().parent
preview = Path(sys.argv[1]).resolve()
dist = Path(sys.argv[2]).resolve() / 'dist'
target = preview / 'forma'
assert (target / 'sea-shore.mjs').is_file()
assert 'noindex' in (preview / 'index.html').read_text()
assert (preview.parent / '.openai/hosting.json').is_file()


def read(name):
    with (docs / (name + '.csv')).open(encoding='utf-8') as file:
        return list(csv.DictReader(file))


catalogue = read('catalogue')
register = read('register')
thumbnails = target / 'thumbs'
thumbnails.mkdir(exist_ok=True)
for item in catalogue:
    if item['Kind'] == 'Template' and item['Tier or state'] != 'Retired':
        file = item['Key'][1:] + '.webp'
        shutil.copyfile(dist / file, thumbnails / file)

for file in ('sea-shore.json', 'register.csv', 'catalogue.csv'):
    shutil.copyfile(docs / file, target / file)

# Give the browser only the display fields it needs.
for item in catalogue:
    item['placements'] = [
        {key: row[key] for key in ('Page','Route','Relationship','Observed evidence')}
        for row in register if row['Key'] == item['Key'] and row['Private preview'] == 'Yes'
    ]
data = json.dumps(catalogue, ensure_ascii=False).replace('<', r'\u003c')
template = (docs / 'showcase.html').read_text()
(target / 'index.html').write_text(template.replace('CATALOGUE_JSON', data))
