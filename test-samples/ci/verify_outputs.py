import sys,json,math,re
from pathlib import Path
id,dur,ratios,dir=sys.argv[1],float(sys.argv[2]),sys.argv[3].split(),Path(sys.argv[4])
frames=round(dur*30)
for r in ratios:
    p=json.loads((dir/f'probe_{r}.json').read_text()); s=p['streams'][0]
    assert (s['width'],s['height'])==((1920,1080) if r=='169' else (1080,1920))
    assert s['r_frame_rate']=='30/1'
    assert abs(float(p['format']['duration'])-dur)<.15
    assert int(s['nb_read_packets'])==frames
    report=(dir/f'audio_{r}.txt').read_text()
    peak=float(re.findall(r'Peak:\s*([-\d.]+) dBFS',report)[-1])
    assert peak<=-1,peak
    # Split script validates count; apply actual per-file size ceiling independently.
    parts=list(dir.glob(f'{id}_{r}*.mp4'))
    assert parts and all(x.stat().st_size<30*1024**2 for x in parts)
    print(r,'verified',len(parts),'parts',frames,'frames',peak,'dBTP')
