#!/bin/bash
# bash build.sh <episode_dir> <视频名> [duration_s=184]
# Renders 16:9 and 9:16 at ${FPS:-90} fps, blends to 30 fps (motion blur), synthesises SFX from the timeline's cues,
# mixes with the BGM, encodes, splits each version into parts < 30 MiB.
# RATIOS="169" renders only the 16:9 version (default "169 916").
# SKIP_RENDER=1 reuses the rendered halves in <ep>/out (e.g. after changing only sound or encode settings).
set -e
KIT=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$1" && pwd); NAME=$2; DUR=${3:-184}; FPS=${FPS:-90}; BLUR=$((FPS / 30))
BGM=${BGM:-$KIT/../audio/remix.mp3}; OUT=$EP/out; mkdir -p "$OUT"; RATIOS=${RATIOS:-169 916}
N=$(python3 -c "import math;print(math.ceil($DUR*$FPS))"); HALF=$((N / 2))
FADE=$(python3 -c "print(max(0,$DUR-1.0))")
for R in $RATIOS; do
  [ "$SKIP_RENDER" = 1 ] && continue
  node "$KIT/render.js" "$EP" "$OUT/r${R}_a.mp4" 0 $HALF $FPS $R > "$OUT/log_${R}_a" 2>&1 &
  node "$KIT/render.js" "$EP" "$OUT/r${R}_b.mp4" $HALF $N $FPS $R > "$OUT/log_${R}_b" 2>&1
  wait
  tail -n1 "$OUT/log_${R}_a" "$OUT/log_${R}_b"
done
python3 -c "import json;d=json.load(open('$OUT/r169_a.mp4.cues.json'));print('pacing warnings:',d['warnings'] or 'none')"
python3 "$KIT/sfx.py" "$OUT/r169_a.mp4.cues.json" $DUR "$OUT/sfx.wav"
for R in $RATIOS; do
  printf "file '%s'\nfile '%s'\n" "$OUT/r${R}_a.mp4" "$OUT/r${R}_b.mp4" > "$OUT/list_$R.txt"
  TAG=$([ $R = 169 ] && echo 横版 || echo 竖版)
  ffmpeg -v error -y -f concat -safe 0 -i "$OUT/list_$R.txt" -i "$BGM" -i "$OUT/sfx.wav" -filter_complex \
    "[0:v]tmix=frames=$BLUR,fps=30[v];[1:a]atrim=0:$DUR,afade=t=out:st=$FADE:d=1.0[m];[2:a]volume=${SFXVOL:-0.55}[s];[m][s]amix=inputs=2:normalize=0,afade=t=out:st=$FADE:d=1.0,alimiter=limit=${LIMIT:-0.63}:level=false[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf ${CRF:-5} -pix_fmt yuv420p -profile:v high -tune animation -g 60 -keyint_min 60 -sc_threshold 0 \
    -c:a aac -b:a 320k -ar 48000 -t $DUR -movflags +faststart "$OUT/${NAME}_${TAG}_HQ.mp4"
  python3 "$KIT/split.py" "$OUT/${NAME}_${TAG}_HQ.mp4" "$OUT/parts_$R" "${NAME}_${TAG}_原画质"
done
