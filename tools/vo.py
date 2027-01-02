#!/usr/bin/env python3
"""话个明白 · 合成旁白（MiniMax 语音合成）

用法：python tools/vo.py <逐字稿.txt> <输出目录>

逐字稿格式：每行一句；空行 = 段落（停顿约 0.8 秒）；以 # 开头的行是注释；
单独一行 `~1.5` 表示在这里额外停 1.5 秒。
多音字可写成 MiniMax 的标注，比如 行(xing2)，字幕里会自动去掉括号。

密钥只从环境变量 MINIMAX_API_KEY 读，脚本不打印、不写进任何文件。
输出：vo.wav（48 kHz 单声道）、vo.json（每句起止秒数和字幕条）、vo.srt、vo.js（给时间线用）；
cache/ 里按句子缓存合成结果，改一句只重新合成这一句。
"""
import hashlib, json, os, re, subprocess, sys, time, urllib.request, urllib.error, wave
import numpy as np

SR = 48000
VOICE = os.environ.get('VO_VOICE', 'Chinese (Mandarin)_Sincere_Adult')
MODEL = os.environ.get('VO_MODEL', 'speech-2.8-hd')
SPEED = float(os.environ.get('VO_SPEED', '1.0') or 1.0)
HOSTS = [h for h in [os.environ.get('MINIMAX_API_HOST'), 'https://api.minimax.cn', 'https://api.minimaxi.com'] if h]
GAP, PARA, TAIL = 0.22, 0.8, 0.3
LEAD = float(os.environ.get('VO_LEAD', '0.4') or 0.4)
SUB_MAX = 16

def synth(text):
    key = os.environ.get('MINIMAX_API_KEY')
    if not key:
        sys.exit('没有 MINIMAX_API_KEY（在仓库 Settings → Secrets and variables → Actions 里加）')
    body = json.dumps({
        'model': MODEL, 'text': text, 'stream': False,
        'voice_setting': {'voice_id': VOICE, 'speed': SPEED, 'vol': 1, 'pitch': 0},
        'audio_setting': {'sample_rate': 32000, 'bitrate': 128000, 'format': 'mp3', 'channel': 1},
        'language_boost': 'Chinese', 'output_format': 'hex',
    }).encode()
    last = None
    for host in HOSTS:
        for attempt in range(4):
            req = urllib.request.Request(host.rstrip('/') + '/v1/t2a_v2', data=body, method='POST',
                                         headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json'})
            try:
                with urllib.request.urlopen(req, timeout=90) as r:
                    d = json.loads(r.read())
            except (urllib.error.URLError, TimeoutError) as e:
                last = f'{host}: {type(e).__name__}'; time.sleep(2 + attempt * 3); continue
            br = d.get('base_resp') or {}
            code = br.get('status_code')
            if code == 0 and (d.get('data') or {}).get('audio'):
                return bytes.fromhex(d['data']['audio']), d.get('extra_info') or {}
            last = f'{host}: status_code={code} {br.get("status_msg", "")}'
            if code in (1002, 1039, 1000, 1001):
                time.sleep(3 + attempt * 5); continue
            if code == 1004:
                break  # 认证失败：换国内另一个地址再试一次
            sys.exit('合成失败：' + last)
    sys.exit('合成失败：' + str(last))

def decode(mp3):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         input=mp3, capture_output=True, check=True).stdout
    return np.frombuffer(pcm, np.float32).copy()

def trim(x, thr_db=-42, pad=0.03):
    if not len(x): return x
    win = int(0.01 * SR); n = len(x) // win
    if n == 0: return x
    rms = np.sqrt((x[: n * win].reshape(n, win) ** 2).mean(1) + 1e-12)
    on = np.where(20 * np.log10(rms) > thr_db)[0]
    if not len(on): return x
    a = max(0, on[0] * win - int(pad * SR)); b = min(len(x), (on[-1] + 1) * win + int(pad * SR))
    return x[a:b]

# {念法|显示}：配音按前面念，字幕按后面显示，比如 {一九九二|1992}年
ALT = re.compile(r'\{([^|{}]*)\|([^{}]*)\}')
def spoken(t): return ALT.sub(r'\1', t)
def shown(t): return ALT.sub(r'\2', t)

PUNCT_SPLIT = re.compile(r'(?<=[，、；：。！？,;:!?…])')
def clean(t):
    t = re.sub(r'\(([a-z]+\d)+\)', '', t)          # 拼音标注
    t = re.sub(r'<#[\d.]+#>', '', t)                # 停顿标记
    return t.strip()

def sub_chunks(text):
    """一句拆成不超过 16 字的字幕条：先按标点断，再按长度断；去掉逗号句号，问号保留。"""
    parts = [p for p in PUNCT_SPLIT.split(clean(text)) if p.strip()]
    out = []
    for p in parts:
        p = p.strip()
        keepq = p.endswith(('？', '?'))
        p = re.sub(r'[，、；：。！,;:!…“”"‘’「」]', ' ', p).strip()
        p = re.sub(r'\s+', ' ', p)
        while len(p) > SUB_MAX:
            cut = p.rfind(' ', 0, SUB_MAX + 1)
            cut = cut if cut > 4 else SUB_MAX
            out.append(p[:cut].strip()); p = p[cut:].strip()
        if p: out.append(p)
    # 合并太短的相邻条（各不超过 16 字）
    merged = []
    for c in out:
        if merged and len(merged[-1]) + 1 + len(c) <= SUB_MAX and len(c) <= 5 and not merged[-1].endswith(('？', '?')):
            merged[-1] = merged[-1] + ' ' + c
        else:
            merged.append(c)
    return merged

def srt_time(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{sec:02d},{ms:03d}'

def main():
    src, out = sys.argv[1], sys.argv[2]
    os.makedirs(os.path.join(out, 'cache'), exist_ok=True)
    items = []  # (kind, value)
    for raw in open(src, encoding='utf-8').read().splitlines():
        line = raw.strip()
        if line.startswith('#'): continue
        if not line: items.append(('para', PARA)); continue
        m = re.fullmatch(r'~\s*([\d.]+)', line)
        if m: items.append(('pause', float(m.group(1)))); continue
        items.append(('say', line))  # 念的和显示的分开取，见 spoken() / shown()
    audio = [np.zeros(int(LEAD * SR), np.float32)]; t = LEAD; sents = []; used = set(); chars = 0; pending = 0.0
    for kind, v in items:
        if kind != 'say':
            pending = max(pending, v) if kind == 'para' else pending + v; continue
        if sents:
            gap = max(GAP, pending)
            audio.append(np.zeros(int(gap * SR), np.float32)); t += gap
        pending = 0.0
        sv, v = spoken(v), shown(v)
        h = hashlib.sha1(f'{MODEL}|{VOICE}|{SPEED}|{sv}'.encode()).hexdigest()[:16]
        cp = os.path.join(out, 'cache', h + '.mp3'); used.add(h + '.mp3')
        if not os.path.exists(cp):
            mp3, info = synth(sv); open(cp, 'wb').write(mp3)
            print(f'合成 {len(sents) + 1:3d}: {clean(v)}  ({info.get("audio_length", "?")} ms)')
        x = trim(decode(open(cp, 'rb').read()))
        d = len(x) / SR; s0 = t; audio.append(x); t += d
        txt = clean(v); chars += len(re.sub(r'[\s，、；：。！？,;:!?…“”"]', '', txt))
        chunks = sub_chunks(v); w = [max(1, len(c.replace(' ', ''))) for c in chunks]; tot = sum(w); cs = []; a = s0
        for c, wi in zip(chunks, w):
            b = a + d * wi / tot; cs.append({'t': c, 's': round(a, 3), 'e': round(b, 3)}); a = b
        sents.append({'i': len(sents), 'text': txt, 's': round(s0, 3), 'e': round(t, 3), 'subs': cs})
    audio.append(np.zeros(int(TAIL * SR), np.float32)); t += TAIL
    y = np.concatenate(audio); peak = np.abs(y).max() or 1
    y = y / peak * 0.89  # 约 -1 dBFS 峰值，响度在混音时统一
    with wave.open(os.path.join(out, 'vo.wav'), 'wb') as wv:
        wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((y * 32767).astype(np.int16).tobytes())
    speech = sum(s['e'] - s['s'] for s in sents)
    meta = {'voice': VOICE, 'model': MODEL, 'speed': SPEED, 'lead': LEAD, 'dur': round(t, 3), 'chars': chars,
            'chars_per_min': round(chars / (t / 60), 1), 'sentences': sents}
    json.dump(meta, open(os.path.join(out, 'vo.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    open(os.path.join(out, 'vo.js'), 'w', encoding='utf-8').write('window.VO = ' + json.dumps(meta, ensure_ascii=False) + ';\n')
    n = 0; srt = []
    for s in sents:
        for c in s['subs']:
            n += 1; srt.append(f"{n}\n{srt_time(c['s'])} --> {srt_time(c['e'])}\n{c['t']}\n")
    open(os.path.join(out, 'vo.srt'), 'w', encoding='utf-8').write('\n'.join(srt))
    for f in os.listdir(os.path.join(out, 'cache')):
        if f not in used: os.remove(os.path.join(out, 'cache', f))
    fast = [c for s in sents for c in s['subs'] if len(c['t'].replace(' ', '')) / max(0.01, c['e'] - c['s']) > 9]
    print(f'旁白 {t:.1f} 秒，{len(sents)} 句，{chars} 字，每分钟 {chars / (t / 60):.0f} 字（纯说话 {speech:.1f} 秒）')
    if fast: print(f'字幕偏快（每秒超过 9 字）{len(fast)} 条，例如：' + '、'.join(c["t"] for c in fast[:3]))

if __name__ == '__main__':
    main()
