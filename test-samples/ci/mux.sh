#!/bin/bash
set -euo pipefail
ID=$1; RATIOS=$2
CH="$PWD/chunks"; O="$RUNNER_TEMP/mux"; mkdir -p "$O" result
read DUR ORDER BGMVOL SFXVOL VORATE < <(python -c "import json;b=json.load(open('sample/src/ep/build.json'));print(b['dur'],b['bgm_order'],b.get('bgm_vol',0.21),b.get('sfx_vol',0.11),b.get('vo_rate',1))")
python sample/src/kit/extend_bgm.py .assets/audio/remix.mp3 "$O/bgm.wav" "$ORDER"
R1=${RATIOS%% *}
python sample/src/kit/sfx.py "$CH/cues_${R1}.json" "$DUR" "$O/sfx.wav"
FADE=$(python -c "print(max(0,$DUR-2.8))")
ffmpeg -v error -y -i sample/src/vo/vo.wav -i "$O/bgm.wav" -i "$O/sfx.wav" -filter_complex \
 "[0:a]atempo=$VORATE,aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:$DUR,asplit=2[vo][key];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:$DUR,volume=$BGMVOL[bg];[bg][key]sidechaincompress=threshold=0.012:ratio=12:attack=100:release=400:knee=3[bgd];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:$DUR,volume=$SFXVOL[s];[vo][bgd][s]amix=inputs=3:normalize=0,afade=t=out:st=$FADE:d=2.8,loudnorm=I=-16:TP=-2:LRA=11,alimiter=limit=0.80:level=false,aresample=48000[a]" -map "[a]" -c:a pcm_s16le -t "$DUR" "$O/mix.wav"
for R in $RATIOS; do
   find "$CH" -maxdepth 1 -name "chunk_${R}_*.mp4" |sort |sed "s/^/file '/;s/$/'/" > "$O/l$R.txt"
   F="$O/${ID}_${R}_HQ.mp4"
   ffmpeg -v error -y -f concat -safe 0 -i "$O/l$R.txt" -i "$O/mix.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -t "$DUR" -movflags +faststart "$F"
   python sample/src/kit/split.py "$F" "result" "${ID}_${R}" | tee -a "result/render_report.txt"
   ffprobe -v error -count_packets -select_streams v:0 -show_entries format=duration:stream=width,height,r_frame_rate,nb_read_packets -of json "$F" | tee "result/probe_${R}.json"
   ffmpeg -hide_banner -i "$F" -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary > "result/audio_${R}.txt"
   # Frames from the actual exported video, at entry, title, turning points, screenshot and end.
   python test-samples/ci/review_frames.py "$F" "result/review_${R}.jpg" "$DUR"
   cp "$CH/cues_${R}.json" "result/cues_${R}.json"
done
python test-samples/ci/verify_outputs.py "$ID" "$DUR" "$RATIOS" result
rm -f "$O/bgm.wav" "$O/mix.wav"
