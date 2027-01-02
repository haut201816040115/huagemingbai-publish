"""Test-only setup from genuine voice metadata, followed by chapter and preflight checks."""
import json,re,os,sys,math,subprocess
from pathlib import Path
import yaml
root=Path.cwd()
tools=Path(os.environ.get('TOOLS_DIR',str(root/'tools')))
if not tools.is_absolute():tools=(root/tools).resolve()
vo=json.loads(Path('src/vo/vo.json').read_text())
scenes=json.loads(Path('src/ep/scenes.json').read_text())
if not vo.get('sentences') or not vo.get('dur'): raise ValueError('缺少实际配音')
script=[x.strip() for x in Path('src/逐字稿.txt').read_text().splitlines() if x.strip() and not x.strip().startswith('#') and not re.fullmatch(r'~\s*[\d.]+',x.strip())]
if len(script)!=len(vo['sentences']): raise ValueError(f'实际配音有{len(vo["sentences"])}句，逐字稿有{len(script)}句')
# Respect actual voice pacing by default; only slow if needed for <=9 Chinese chars/s subtitle rate.
max_cps=max((len(sub['t'].replace(' ',''))/max(.01,sub['e']-sub['s']) for sent in vo['sentences'] for sub in sent.get('subs',[])),default=0)
rate=min(1,8.85/max_cps if max_cps else 1)
if rate<.80: raise RuntimeError(f'紧急重配音：最快字幕 {max_cps:.2f}/秒，单纯拉伸不自然')
vo_dur=float(vo['dur'])/rate
# End card 7s, rounded to exactly whole 30-fps frames. Build dur, no fixed chapter or sentence counts.
dur=math.ceil((vo_dur+7.0)*30)/30
if not (180<=dur<=480):raise ValueError(f'时长不符系列规范: {dur:.2f}秒')
bpath=Path('src/ep/build.json')
b=json.loads(bpath.read_text()); b.update(name='金属木头',dur=dur,vo_rate=round(rate,6),sfx_vol=.10,bgm_vol=.24,lead=.2,spec_version='2027-01-02',pal='pine')
# Use authorized original private BGM in CI. Derive phrase count from actual video duration; fallback repeat within authorized original, not external track.
pool=[0,1,2,3,4,6,7,5,6,7,8,9]
need=max(1,math.ceil(dur/17)-1)
b['bgm_order']=','.join(str(pool[i%len(pool)]) for i in range(need))
bpath.write_text(json.dumps(b,ensure_ascii=False,indent=2)+'\n')
# Generate exact chapters from the repository tool, not handwritten estimates.
subprocess.run([sys.executable,str(tools/'make_chapters.py'),'--scenes','src/ep/scenes.json','--script','src/逐字稿.txt','--vo','src/vo/vo.json','--build','src/ep/build.json','--out','preview/chapters.txt'],check=True)
chapters=Path('preview/chapters.txt').read_text().strip()
mfile=Path('preview/发布信息.yaml');m=yaml.safe_load(mfile.read_text())
d=m['desc']
if '章节（配音生成后填充）' in d:d=d.replace('章节（配音生成后填充）',chapters)
else:
 d=re.sub(r'(?m)^\d{2}:\d{2}[^\n]*\n(?:\d{2}:\d{2}[^\n]*\n)*',chapters+'\n',d,1)
m.update(desc=d,duration=dur,test_only=True);m.pop('dtime',None)
mfile.write_text(yaml.safe_dump(m,allow_unicode=True,sort_keys=False))
# Exact line timing and scene plan in a separate deliverable.
sout=['# 分镜脚本：金属与木头（仅测试）','',f'实际配音 {vo_dur:.2f}s；成片 {dur:.2f}s；松绿；{len(script)} 句 / {len(scenes["scenes"])} 场。','',
     '## 逐字稿（成片秒数）','']
for q in vo['sentences']:sout.append(f'- {q["s"]/rate:.2f}–{q["e"]/rate:.2f}s　{q["text"]}')
sout.extend(['','## 分镜',''])
for s in scenes['scenes']:
 a,c=s['start_line'],s['end_line'];q0,q1=vo['sentences'][a],vo['sentences'][c]
 sout.extend([f'### {s["id"]}　{q0["s"]/rate:.2f}–{q1["e"]/rate:.2f}s',s['visual'],f'画面关键词：{s["heading"]}；动作：按对应句子触发；章节：{s["chapter"]}。',''])
sout.extend(['## 可转发句','',scenes['line'],'','## 截图帧','', '同为20℃示例的金属、木头块，热交换速率不同的箭头；无账号名或互动引导。','',
             '可转发对象：冬天抱怨室内门把手冰凉的家人。',''])
Path('preview/分镜脚本_金属木头.md').write_text('\n'.join(sout)+'\n')
# Cover artifacts genuinely rendered from copied HTML; branch never holds publishing-ready release paths.
subprocess.run(['node','make_cover.js'],check=True)
print(f'TEST ONLY: duration={dur:.3f}; vo_rate={rate:.6f}; subtitle fastest={max_cps*rate:.3f}/s; {len(script)} lines; {len(scenes["scenes"])} scenes')
