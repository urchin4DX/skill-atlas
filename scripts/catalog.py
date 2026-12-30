"""Build disposable browser indices from the approved tables."""
import csv
import json
from pathlib import Path

out = Path('public/data')
out.mkdir(parents=True, exist_ok=True)

def read(name):
    with open(f'docs/{name}.csv', encoding='utf-8-sig') as f:
        return list(csv.reader(f))[1:]

def write(name, data):
    (out / (name+'.json')).write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))

lessons = read('design/lessons')
survey = read('survey/expressions')
skills = read('survey/skills')
mapping = read('survey/mapping')
pilots = 'V001 V058 V059 V073 V155 V153 V273 V282 V317 V360 V385 V377'.split()
assert set(pilots)=={r[0] for r in lessons if r[7]=='P'}
assert len(skills)==82 and len(survey)==len(lessons)==468
items = {}
for r, v in zip(lessons, survey):
    assert r[0]==v[0] and r[1]==v[2]
    items[v[0]]=dict(id=v[0],ja=v[2],en=v[3],group=r[2],category=r[3],grade=v[4],
        summary=v[7],parts=v[8],vary=v[9],use=v[11],needs=v[12],android=v[13],
        related=r[5].split(),path=v[-3],line=v[-2],url=v[-1])
pairs = {(k,s) for k,i in items.items() for s in i['related']}
assert len(pairs)==537 and pairs=={(r[4],r[0]) for r in mapping if r[4]}
assert len({r['group'] for r in items.values()})==18
for s in skills:
    items[s[0]]=dict(id=s[0],ja=s[2],en=s[1],category=s[3],summary=s[4],needs=s[5],siblings=s[6],related=s[7].split(),path=s[8])
assert len(items)==550 and pairs=={(v,s[0]) for s in skills for v in s[7].split()}
aux='V002 V010 V011 V085 V106 V107 V143 V146 V277 V280 V283 V290 V313 V319'.split()
subset = list(dict.fromkeys(pilots+aux+[s for k in pilots+aux for s in items[k]['related']]))
print('550 entries / 537 pairs / 18 categories / 12 pilots')

# Gate publication on the lesson plan. The 12 pilot IDs keep their original modules.
waves=sorted(int(f.stem[1:]) for f in Path('src/lessons').glob('W[1-8].js'))
assert waves==list(range(1,len(waves)+1))
new=[r for r in lessons if int(r[6][1]) in waves and r[7]!='P']
for r in new:
    items[r[0]].update(wave=r[6],guide='。'.join(r[12:14]+[r[16]]),level=r[8])
write('atlas',items)
write('pilots',dict(pilots=pilots,items={k:items[k] for k in subset},more={r[0]:r[1] for r in new}))
print('Published lessons',len(new)+len(pilots))
