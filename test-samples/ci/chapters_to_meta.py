from pathlib import Path
import sys,re,yaml,json
d=Path(sys.argv[1]); p=d/'preview/发布信息.yaml'
m=yaml.safe_load(p.read_text()); desc=m.get('desc') or ''
desc='\n'.join(line for line in desc.splitlines() if not re.match(r'^\s*(\d+:)?\d{1,2}:\d{2}\b',line)).strip()
lines=desc.splitlines()
chap=(d/'preview/chapters.txt').read_text().strip()
m['desc']='\n'.join(lines[:1]+[chap]+lines[1:]).strip()
m['duration']=json.loads((d/'src/ep/build.json').read_text())['dur']
p.write_text(yaml.safe_dump(m,allow_unicode=True,sort_keys=False,width=200))
