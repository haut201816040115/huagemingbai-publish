"""Validate actual narration timing and template-derived settings, before any clip render."""
from pathlib import Path
import sys,json,math,yaml
from PIL import Image
d=Path(sys.argv[1]); platform=sys.argv[2]
p=d/'src'
build_path=p/'ep/build.json'
b=json.loads(build_path.read_text())
v=json.loads((p/'vo/vo.json').read_text())
doc=yaml.safe_load((p/'制作说明.yaml').read_text())
assert doc['spec_version']=='2027-01-02'
assert doc['compliance']['human_confirmed'] is False
assert doc['compliance']['no_private_info'] is True
assert doc['compliance']['sources_checked'] is True
assert doc['compliance']['copyright_ok'] is True
assert doc['has_live_footage'] is False
assert len(doc['hooks'])>=3
duration=float(b['dur']); rate=float(b.get('vo_rate',1))
assert math.isfinite(duration) and duration>v['dur']/rate
limits={'bilibili':(180,480),'shipinhao':(75,150),'douyin':(45,75)}
lo,hi=limits[platform]
assert lo<=duration<=hi,(platform,duration,limits[platform])
# Actual narration timing used by scenes, subtitle timing and chapter generation.
assert v['sentences'] and v['sentences'][0]['s']/rate<0.5
# Extend the authorized BGM with enough complete existing phrases in the template order.
base=[int(x) for x in str(b.get('bgm_order') or '0,1,2,3,5,6,7,8,9').split(',')]
assert all(0<=i<=9 for i in base)
n=max(1, math.ceil((duration-13.0)/17.0208))
order=(base+([1,2,3,4,5,6,7,8,9]*math.ceil(n/9)))[:n]
b['bgm_order']=','.join(map(str,order))
# Set exact 30fps frame-derived target to keep audio and video duration identical.
b['dur']=math.ceil(duration*30)/30
build_path.write_text(json.dumps(b,ensure_ascii=False,indent=2)+'\n')
meta_name='发布信息.yaml' if platform=='bilibili' else 'publish.yaml'
meta=yaml.safe_load((d/'preview'/meta_name).read_text())
for key in ('dtime','publish_time'):
    # Test metadata has no active scheduling instructions.
    assert meta.get(key) in (None,'','TEST_ONLY','test-only'),(key,meta.get(key))
# Dimensions, including generated cover authority. More versions may coexist.
if platform=='bilibili':
    wd,ht=1920,1080; f=meta['cover']
elif platform=='shipinhao':
    wd,ht=1080,1920; f=meta.get('cover','cover_9x16.png')
else:
    wd,ht=1080,1440; f=meta.get('cover_vertical') or meta.get('cover')
assert Path(f).name==f
with Image.open(d/'preview'/f) as im:
    assert im.size==(wd,ht),(f,im.size,(wd,ht))
if platform=='douyin' and meta.get('cover_horizontal'):
    f=meta['cover_horizontal']
    assert Path(f).name==f
    with Image.open(d/'preview'/f) as im: assert im.size==(1440,1080), im.size
res={'platform':platform,'duration_sec':b['dur'],'sentence_count':len(v['sentences']),'scene_count':len(json.loads((p/'ep/scenes.json').read_text())['scenes']),'first_line_end':v['sentences'][0]['e']/rate,'chars_per_min':v.get('chars_per_min',0)*rate,'vo_rate':rate,'test_only':True}
print(json.dumps(res,ensure_ascii=False))
(d/'preview/timing_report.json').write_text(json.dumps(res,ensure_ascii=False,indent=2)+'\n')
