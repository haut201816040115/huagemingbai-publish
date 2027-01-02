"""Prepare only the isolated sample after actual MiniMax TTS; never publish."""
from pathlib import Path
import json,math,os,subprocess,sys,struct,yaml,re
p=Path.cwd()
src=Path('src')
out=Path('preview')
out.mkdir(exist_ok=True)
tools=Path(os.environ.get('TOOLS_DIR','repo/tools'))
if not tools.is_dir():
    for parent in p.parents:
        if (parent/'tools/check_episode.py').is_file():
            tools=parent/'tools'; break
if not (tools/'check_episode.py').is_file():
    raise SystemExit('TOOLS_DIR must point to repository tools/')
def pytool(name,*args):
    cmd=[sys.executable,str(tools/name),*[str(x) for x in args]]
    print('running',name,flush=True)
    subprocess.run(cmd,check=True)
vo=json.loads((src/'vo/vo.json').read_text())
actual=vo['sentences']
script=[l.strip() for l in (src/'逐字稿.txt').read_text().splitlines() if l.strip()]
assert len(actual)==len(script) and actual, '配音句数不匹配'
assert (src/'vo/vo.js').is_file() and (src/'vo/vo.wav').is_file() and (src/'vo/vo.srt').is_file(), '需要真实 MiniMax 配音文件'
assert all(x['e']>x['s'] for x in actual), '配音时间不合理'
# Maintain the configured voice with mild rate correction only. Keep the
# first spoken line inside three seconds and leave a four-second tail.
rate=max(.88,min(1.16,float(vo['dur'])/(float(vo.get('chars') or len(re.sub(r'[\W\s]','',''.join(script))))/275*60)))
first_end=float(actual[0]['e'])
rate=min(1.20,max(rate,first_end/2.98))
v_dur=float(vo['dur'])/rate
dur=math.ceil((v_dur+4)*30)/30
assert 75<=dur<=150, f'样片时长出界：{dur}'
b=json.loads((src/'ep/build.json').read_text())
b.update(name='Z01 开心果壳色仅测试',pal='pine',dur=dur,vo_rate=round(rate,6),sfx_vol=.10,bgm_vol=.22,lead=.2,spec_version='2027-01-02')
# The BGM assembler count follows actual voice duration; it is trimmed to dur
# by the isolated rendering job. The BGM file itself is never written to repo.
b['bgm_order']=','.join(str(x) for x in [0,1,2,3,5,6,7,8,9][:max(2,min(9,math.ceil(dur/17)-1))])
(src/'ep/build.json').write_text(json.dumps(b,ensure_ascii=False,indent=2)+'\n')
scene=json.loads((src/'ep/scenes.json').read_text())
def start(i):return actual[i]['s']/rate
def end(i):return actual[i]['e']/rate
pytool('make_chapters.py','--script',src/'逐字稿.txt','--scenes',src/'ep/scenes.json','--vo',src/'vo/vo.json','--build',src/'ep/build.json','--out',out/'chapters.txt')
pytool('check_episode.py','--script',src/'逐字稿.txt','--scenes',src/'ep/scenes.json','--chapters',out/'chapters.txt','--duration',dur)
m=yaml.safe_load((src/'制作说明.yaml').read_text())
m['duration_actual_sec']=round(dur,3)
m['product']['timestamps']=[f"{start(next(x['start_line'] for x in scene['scenes'] if x['id']=='pack')):.2f}s：包装和日期",f"{start(next(x['start_line'] for x in scene['scenes'] if x['id']=='label')):.2f}s：配料与每百克钠"]
for f in m.get('footage_slots',[]):
    f.update(start=round(start(f['start_line']),3),end=round(min(end(f['end_line']),start(f['start_line'])+4),3),file='')
(src/'制作说明.yaml').write_text('# 仅测试，不构成发布授权。\n'+yaml.safe_dump(m,allow_unicode=True,sort_keys=False))
# Fully timecoded storyboard, exact spoken lines and English generation prompts.
story=['# Z01 开心果一定要漂白吗（仅测试）','',f'实际配音：{v_dur:.2f}s；成片计划：{dur:.2f}s；{len(actual)} 句 / {len(scene["scenes"])} 场。','', '## 逐字稿（实际配音时间轴）','']
for i,x in enumerate(actual):
    story.append(f"{i+1:02d}. [{start(i):.3f} – {end(i):.3f}] {script[i]}")
story+=['','## 分镜表','', '| 场次 / 时间 | 时长 | 画面和动作 | 对应口播 | English visual prompt |','|---|---:|---|---|---|']
for n,s in enumerate(scene['scenes']):
    i,j=s['start_line'],s['end_line']
    t0=0 if n==0 else start(i)-.045
    t1=v_dur if n==len(scene['scenes'])-1 else start(j+1)-.045
    story.append(f"| {s['id']} {t0:.2f}–{t1:.2f}s | {t1-t0:.2f}s | {s['visual']}；{'；'.join(s['actions'])} | {' '.join(script[i:j+1])} | {s['prompt_en']} |")
story.append(f'| end {v_dur:.2f}–{dur:.2f}s | {dur-v_dur:.2f}s | 结论与主要来源片尾 | 无 | Pine green flat vector mascot and minimal end card |')
story+=['','可转发句：「白壳不是品质或安全的证明。」；截图帧：三项选择清单（渠道包装、日期配料、每百克钠）。','材质与色斑均是示意，不用画面颜色判定某一商品是否漂白。']
(src/'分镜脚本_开心果.md').write_text('\n'.join(story)+'\n')
# Generate all three real PNGs and thumbnail checks; no placeholder accepted.
subprocess.run(['node','src/cover/render_variants.js','preview'],check=True)
for v in ('A','B','C'):
    for f,wh in ((out/f'cover_{v}_9x16.png',(1080,1920)),(out/f'glance_{v}.png',(180,320))):
        data=f.read_bytes()
        assert data[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack('>II',data[16:24])==wh, f'封面尺寸错误 {f}'
meta=yaml.safe_load((out/'publish.yaml').read_text())
assert not meta.get('publish_time') and not m['compliance']['human_confirmed']
pytool('preflight_publish.py','--platform','shipinhao','--folder',out)
print(f'实际配音 {len(actual)}句 / {len(scene["scenes"])}场；{v_dur:.2f}s → {dur:.2f}s，封面及预检通过（未发布）')
