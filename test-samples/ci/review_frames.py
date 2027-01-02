import sys,subprocess,io
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
f,out,dur=sys.argv[1],Path(sys.argv[2]),float(sys.argv[3])
# Contact sheet with actual decoded frames. Include 0.5s before title, 6s, 10s, every major fraction, and ending.
times=sorted(set([0.5,min(3,dur*.08),min(8,dur*.15),dur*.22,dur*.38,dur*.55,dur*.72,dur*.86,dur-1]))
imgs=[]
for t in times:
    b=subprocess.check_output(['ffmpeg','-v','error','-ss',str(round(t,3)),'-i',f,'-frames:v','1','-f','image2pipe','-c:v','png','-'])
    im=Image.open(io.BytesIO(b)).convert('RGB')
    im.thumbnail((520,520))
    imgs.append((t,im))
w,h=max(im.width for _,im in imgs)+24,max(im.height for _,im in imgs)+42
cols=3
sheet=Image.new('RGB',(cols*w,((len(imgs)+cols-1)//cols)*h),'#202124')
dr=ImageDraw.Draw(sheet)
for i,(t,im) in enumerate(imgs):
    x=(i%cols)*w;y=(i//cols)*h
    sheet.paste(im,(x+(w-im.width)//2,y+4))
    dr.text((x+10,y+h-27),f'{t:.2f}s',fill='white')
sheet.save(out,quality=92)
