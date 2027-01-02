# python3 split.py <HQ.mp4> <out_dir> <prefix> [min_parts=1]  — cut at keyframes into balanced parts (< 30 MiB each), verify rejoin
# The part count is max(min_parts, ceil(size / 27 MiB)); a file that already fits is copied as 第1段.
import csv, subprocess, sys, os, math, shutil
src, od, pre = sys.argv[1:4]; N = int(sys.argv[4]) if len(sys.argv) > 4 else 1
os.makedirs(od, exist_ok=True)
if max(N, math.ceil(os.path.getsize(src) / (27 * 2**20))) == 1:
    shutil.copy(src, f'{od}/{pre}_第1段.mp4'); print(f'parts: 1 | {os.path.getsize(src) / 2**20:.1f} MiB (no split needed)'); sys.exit()
rows = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'packet=pts_time,size,flags', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.split()
pk = sorted((float(a), int(b), 'K' in c) for a, b, c in (r.split(',')[:3] for r in rows) if a not in ('', 'N/A'))
total = sum(s for _, s, _ in pk); acc = 0; cum = []
for t, s, _ in pk: acc += s; cum.append((t, acc))
def before(T): return max([c for t, c in cum if t < T] or [0])
size = os.path.getsize(src); N = max(N, math.ceil(size / (27 * 2**20)))
kfs = [t for t, _, k in pk if k and t > 0.5]
cuts = [min(kfs, key=lambda T: abs(before(T) - total * i / N)) for i in range(1, N)]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-map', '0', '-c', 'copy', '-f', 'segment', '-segment_times', ','.join(f'{c - 0.01:.3f}' for c in cuts),
                '-segment_start_number', '1', '-reset_timestamps', '1', '-segment_format_options', 'movflags=+faststart', f'{od}/{pre}_第%d段.mp4'], check=True)
lst = f'{od}/.rejoin.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(od)}/{pre}_第{i}段.mp4'\n" for i in range(1, N + 1)))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', f'{od}/.rejoin.mp4'], check=True)
cnt = lambda f: subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip()
print('parts:', N, '| frames src', cnt(src), 'rejoined', cnt(f'{od}/.rejoin.mp4'))
for i in range(1, N + 1): print(f'  {pre}_第{i}段.mp4  {os.path.getsize(f"{od}/{pre}_第{i}段.mp4") / 2**20:.1f} MiB')
os.remove(f'{od}/.rejoin.mp4'); os.remove(lst)
