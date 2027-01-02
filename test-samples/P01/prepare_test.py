"""P01 test-only preparation using actual MiniMax vo.json. Never publishes."""
from pathlib import Path
import os, json, math, subprocess, sys
import yaml
from PIL import Image

ROOT=Path(__file__).resolve().parent
os.chdir(ROOT)
S=Path('src')
VO=json.loads((S/'vo/vo.json').read_text(encoding='utf-8'))
SC=json.loads((S/'ep/scenes.json').read_text(encoding='utf-8'))
B=json.loads((S/'ep/build.json').read_text(encoding='utf-8'))
M=yaml.safe_load((S/'制作说明.yaml').read_text(encoding='utf-8'))
sent=VO['sentences']
target=54.5
tail=3.0
# Actual narration timing determines the run time, not fixed sentence or scene counts.
# Keep scene holds >=3 sec, the share card >=4 sec, and subtitles <=9 chars/sec.
raw=VO['dur']
starts=[0.0]+[sent[s['start_line']]['s']-.045 for s in SC['scenes'][1:]]
caps=[]
for j,s in enumerate(SC['scenes'][:-1]):
    delta=starts[j+1]-starts[j]
    required=4.39 if s['layout']=='share' else 3.02
    caps.append(delta/required)
caps += [(sub['e']-sub['s'])*9.0/max(1,len(sub['t'].replace(' ',''))) for x in sent for sub in x.get('subs',[]) if sub['e']>sub['s']]
rate0=raw/(target-tail) if raw+tail<45 or raw+tail>60 else 1.0
rate=min(rate0,min(caps,default=1.0))
rate=round(rate,5)
if not .68<=rate<=1.30: raise ValueError(f'actual VO pacing requires {rate:.3f}x; review speech or edit copy')
dur=math.ceil((raw/rate+tail)*30)/30
if not 45<=dur<=75: raise ValueError(f'actual duration {dur:.1f}s outside 45–75s; adjust narration before rendering')
if sent[0]['e']/rate>3.0: print(f'opening needs visual action: first line ends {sent[0]["e"]/rate:.2f}s, first frame contrast at 0s')
B.update(name='P01-倒影退场-测试',dur=round(dur,6),vo_rate=rate,sfx_vol=.10,bgm_vol=.22,bgm_order='0,1,2,3',pal='ink',lead=VO.get('lead',.2),spec_version='2027-01-02',test_only=True)
(S/'ep/build.json').write_text(json.dumps(B,ensure_ascii=False,indent=2)+'\n')
M['actual_duration_sec']=round(dur,3)
M['actual_vo_rate']=rate
M['product']['timestamps']=[round(sent[sc['start_line']]['s']/rate,2) for sc in SC['scenes'] if sc['id']=='fit']
M['footage_slots'][0]['end']=round(min(3,sent[0]['e']/rate),3)
M['compliance']['human_confirmed']=False
(S/'制作说明.yaml').write_text(yaml.safe_dump(M,allow_unicode=True,sort_keys=False),encoding='utf-8')
docs=['# P01 倒影退场 · 仅测试，不发布','实际旁白、分镜时间表（秒；从真实 vo.json 读取）','',f'成片 {dur:.2f} 秒；共 {len(sent)} 句、{len(SC["scenes"])} 场；旁白倍率 {rate}。','', '## 逐字稿']
for x in sent:
    docs.append(f'- {x["s"]/rate:.2f}–{x["e"]/rate:.2f}  {x["text"]}')
docs += ['','## 分镜']
for j,sc in enumerate(SC['scenes']):
    end=(starts[j+1]/rate) if j+1<len(starts) else dur
    docs += [f'### {sc["chapter"]}｜{starts[j]/rate:.2f}–{end:.2f}s',sc['visual'],'动作：'+'；'.join(sc['actions'])]
docs += ['','截图帧：'+M['screenshot_frame'],'可转发句：'+M['shareable_sentence'],'','## 来源']+['- '+x['title']+' — '+x['url']+'（'+x['supports']+'）' for x in M['sources']]
(S/'分镜脚本_P01.md').write_text('\n'.join(docs)+'\n',encoding='utf-8')
preview=Path('preview')
preview.mkdir(exist_ok=True)
# True-size PNG outputs from copied cover.html, all three hook variants.
subprocess.run(['node','src/cover/render_variants.js','preview'],check=True)
for f in list(preview.glob('cover*.png')):
    with Image.open(f) as im:
        img=im.copy()
        img.thumbnail((180,1000))
        img.save(preview/('glance_'+f.name))
for name,size in [('cover_3x4.png',(1080,1440)),('cover_4x3.png',(1440,1080))]:
    with Image.open(preview/name) as im: assert im.size==size,(name,im.size)
meta=yaml.safe_load((preview/'publish.yaml').read_text(encoding='utf-8'))
meta['duration']=round(dur,3)
meta['spec_version']='2027-01-02'
for x in M['sources']:
    if x['url'] not in meta['description']:meta['description']+='\n'+x['url']
meta['test_only']=True
meta.pop('publish_time',None)
(preview/'publish.yaml').write_text(yaml.safe_dump(meta,allow_unicode=True,sort_keys=False),encoding='utf-8')
TOOLS=Path(os.environ.get('TOOLS_DIR','tools'))
subprocess.run([sys.executable,str(TOOLS/'check_episode.py'),'--script','src/逐字稿.txt','--scenes','src/ep/scenes.json'],check=True)
subprocess.run([sys.executable,str(TOOLS/'preflight_publish.py'),'--platform','douyin','--folder','preview','--require-collection'],check=True)
print(f'P01 READY: {len(sent)} sentences, {len(SC["scenes"])} scenes, {dur:.2f}s, vo_rate={rate}; 9:16 only; no posting')
