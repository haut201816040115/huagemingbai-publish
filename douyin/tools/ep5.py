"""拍个明白 · 用光05 · 先找光，再调ISO. Original Cairo series, time-locked MiniMax VO."""
import os, sys, json, math, wave
import numpy as np
import cairo
from PIL import Image
from pathlib import Path
import common as K
W,H,FPS,SUB=1080,1920,30,3
HERE=Path(__file__).resolve().parent
VO=Path(os.environ.get("VO_DIR",str(HERE.parent.parent/"src/vo")))
V=json.load(open(VO/"vo.json",encoding="utf8"))
assert len(V["sentences"])==13, len(V["sentences"])
RATE=float(os.getenv("VO_RATE","0.94"))
T0=.45
S=lambda i:T0+V["sentences"][i]["s"]/RATE
E=lambda i:T0+V["sentences"][i]["e"]/RATE
DUR=math.ceil((T0+V["dur"]/RATE+4.0)*FPS)/FPS
INK,ACC,BG,SUBC,DEEP=K.C_INK,K.C_ACC,K.C_BG,K.C_SUB,K.C_DEEPER
GRAY=(.32,.32,.31)
def mix(a,b,p):return tuple(x+(y-x)*p for x,y in zip(a,b))
def txt(c,t,x,y,size=44,alpha=1,center=False,maxw=850):
    pm,(w,h)=K.text_sprite((t,),size,maxw=maxw,bold=(isinstance(size,int) and size<58))
    K.paint_sprite(c,pm,x-w/2 if center else x,y,alpha)
    return h
def rect(c,x,y,w,h,r=18,col=DEEP,a=1,line=None,lw=5):
    c.save();c.new_sub_path()
    c.arc(x+w-r,y+r,r,-math.pi/2,0);c.arc(x+w-r,y+h-r,r,0,math.pi/2);c.arc(x+r,y+h-r,r,math.pi/2,math.pi);c.arc(x+r,y+r,r,math.pi,math.pi*1.5);c.close_path()
    K.set_col(c,col,a)
    if line:c.fill_preserve();K.set_col(c,line,a);c.set_line_width(lw);c.stroke()
    else:c.fill()
    c.restore()
def arrow(c,x,y,xx,yy,p=1,col=ACC,w=8,a=1):
    K.line(c,x,y,xx,yy,p,w,col,a)
    if p>.95:
      d=math.atan2(yy-y,xx-x)
      for s in [-1,1]:K.line(c,xx,yy,xx-27*math.cos(d+s*.55),yy-27*math.sin(d+s*.55),1,w,col,a)
def circle(c,x,y,r,col,a=1,fill=True,w=5):K.circle(c,x,y,r,col,a,fill,w)
def progress(t,i,delay=.25,d=1.25):return K.prog(t,S(i)+delay,d)
def opacity(t,i,j):return K.fade(t,max(0,S(i)-.12),E(j)+.08,.25)
def header(c,t,i,lines):
    a=K.fade(t,max(0,S(i)-.16),S(i+1)-.13 if i<12 else DUR+1,.23)
    if a<=0:return
    y=296
    for j,(word,sz) in enumerate(lines):
        p=K.prog(t,S(i)-.12+j*.24,.35,K.ease_out_cubic)
        h=txt(c,word,76,y+(1-p)*36,sz,a*p,maxw=805)
        y+=h+3
def lamp(c,x,y,a=1):
    rect(c,x-74,y-126,148,252,12,(.22,.18,.09),a,ACC,7)
    for yy in (-42,42):K.line(c,x-65,y+yy,x+65,y+yy,1,5,ACC,a)
    K.line(c,x,y-118,x,y+118,1,6,ACC,a)
def human(c,x,y,s=1,yaw=0,level=.6,gain=1,a=1,side=-1):
    """Portrait proxy with rounded silhouette, anatomically readable features; visual brightness illustrative."""
    c.save();c.translate(x,y);c.scale(s,s)
    # shoulder/neck silhouette. same geometry, exposure gain applied to recorded luminance only.
    def exp(col):return tuple(min(1,z*gain) for z in col)
    skinDark=exp(mix((.12,.12,.13),(.37,.34,.27),level))
    skinLight=exp(mix((.36,.33,.28),(1,.88,.63),level))
    K.set_col(c,exp((.24,.24,.24)),a);c.move_to(-184,235);c.curve_to(-172,143,-65,132,-40,114);c.line_to(40,114);c.curve_to(65,132,172,143,184,235);c.close_path();c.fill()
    rect(c,-41,84,82,82,16,skinDark,a)
    # shaped face gradient. Direction relative to face shown by shifting terminator.
    shift=75*yaw
    c.save()
    c.move_to(-115,-20);c.curve_to(-119,-117,-55,-158,0,-150);c.curve_to(71,-158,119,-94,115,-16);c.curve_to(108,81,53,132,0,136);c.curve_to(-58,132,-106,82,-115,-20);c.close_path()
    c.clip()
    gx=side*(155-90*level)
    gg=cairo.LinearGradient(gx,-100,-gx,50)
    for q,col in ((0,skinLight),(.40,skinLight),(.63,skinDark),(1,skinDark)):
      gg.add_color_stop_rgba(q,*col,a)
    c.set_source(gg);c.paint()
    c.restore()
    # hair, eyebrows, nose and eyes. yaw shifts features as a group.
    K.set_col(c,exp((.12,.12,.13)),a)
    c.move_to(-114,-30);c.curve_to(-122,-139,-55,-164,10,-152);c.curve_to(90,-153,119,-89,112,-31);c.curve_to(80,-71,54,-72,29,-97);c.curve_to(-25,-61,-65,-62,-114,-30);c.fill()
    for dx in [-47,47]:
      ex=dx+shift*.66
      K.line(c,ex-25,-12,ex+19,-15,1,9,skinDark,a)
      circle(c,ex,4,13,exp((.90,.87,.78)),a)
      circle(c,ex+4*yaw,4,6,BG,a)
      if level<.45:circle(c,ex,4,17,skinDark,a*.35)
    K.line(c,shift*.78,14,shift*.78+15*yaw,40,1,5,skinDark,a)
    K.line(c,shift*.78+15*yaw,40,shift*.78-11,40,1,5,skinDark,a)
    c.save();K.set_col(c,skinDark,a);c.set_line_width(5);c.arc(shift*.70,53,28,.2*math.pi,.8*math.pi);c.stroke();c.restore()
    c.restore()
def view(c,x,y,w,h,yaw,level,gain=1,a=1,label=None):
    rect(c,x,y,w,h,20,(.12,.12,.13),a,GRAY,5)
    c.save();c.rectangle(x+5,y+5,w-10,h-10);c.clip()
    human(c,x+w*.5,y+h*.48,min(w/440,h/435)*.99,yaw,level,gain,a)
    c.restore()
    # camera viewfinder corners
    for xx,yy,dx,dy in [(x+15,y+15,1,1),(x+w-15,y+15,-1,1),(x+15,y+h-15,1,-1),(x+w-15,y+h-15,-1,-1)]:
      K.line(c,xx+dx*26,yy,xx,yy,1,5,INK,a);K.line(c,xx,yy,xx,yy+dy*26,1,5,INK,a)
    if label:txt(c,label,x+w/2,y+h+17,39,a,True,maxw=w)
def params(c,y=1190,iso=400,a=1):
    rect(c,80,y,806,94,15,DEEP,a,GRAY,3)
    txt(c,f"f/4   1/500   *ISO {iso}*   WB固定",483,y+13,39,a,True,maxw=775)
def top(c,x,y,yaw,a=1):
    # top-down: window left, camera below, orientation arrow rotates in plane
    lamp(c,x-310,y,a)
    for dy in (-70,0,70):arrow(c,x-225,y+dy,x-78,y+dy*.45,1,ACC,5,a*.8)
    circle(c,x,y,87,INK,a)
    angle=math.pi*.5+yaw*math.pi*.60
    nx,ny=x+89*math.cos(angle),y+89*math.sin(angle)
    c.save();K.set_col(c,INK,a);c.move_to(nx,ny);c.line_to(x+120*math.cos(angle),y+120*math.sin(angle));c.line_to(x+86*math.cos(angle+.22),y+86*math.sin(angle+.22));c.close_path();c.fill();c.restore()
    # lit side (window at left) fixed by incoming light
    c.save();c.arc(x,y,86,0,2*math.pi);c.clip();K.set_col(c,ACC,a*.45);c.rectangle(x-90,y-90,91,180);c.fill();c.restore()
    arrow(c,x,y,x+133*math.cos(angle),y+133*math.sin(angle),1,GRAY,6,a)
    rect(c,x-47,y+197,94,56,8,INK,a)
    rect(c,x-25,y+174,50,32,8,INK,a)
    circle(c,x,y+223,14,BG,a)
def both(c,y=740,L=(-.65,.25,1),R=(.65,.83,1),labels=("背向窗","转向窗"),a=1):
    view(c,77,y,385,393,*L,a,label=labels[0]);view(c,503,y,385,393,*R,a,label=labels[1])
    arrow(c,467,y+190,498,y+190,1,ACC,6,a)
HEAD=[
[( "同一个地方","M"),("只*转个脸*？","L")],
[("脸暗了","M"),("加*ISO*？","L")],
[("亮度变了","M"),("光向*没变*","L")],
[("控制变量","M"),("*四项锁定*","L")],
[("光源不动","M"),("人脸*转向*","L")],
[("眼窝和脸颊","M"),("*光影变了*","L")],
[("参数完全一样","M"),("脸却*不一样*","L")],
[("现在只改","M"),("*ISO*","XL")],
[("整体提亮","M"),("阴影*还在*","L")],
[("先看现场","M"),("*最亮的方向*","L")],
[("让脸转一点","M"),("看*眼窝鼻影*","L")],
[("再调整","M"),("相机*曝光*","L")],
[("先*找光*","L"),("再调参数","L")]
]
def draw(c,t,i):
    if i==0:
      both(c,733,a=1);params(c,1210)
    elif i==1 or i==2:
      g=1+.8*progress(t,1,.3,.85) if i==1 else 1.8
      view(c,202,695,560,500,-.65,.25,g,label="背向窗 · ISO提高")
      params(c,1250,800 if g>1.4 else 400)
      if i==2:txt(c,"阴影轮廓仍在",483,1325,42,1,True)
    elif i==3:
      view(c,270,745,430,392,-.65,.25,label="相机不动")
      params(c,1220)
      for x in [180,350,540,720]:
        rect(c,x,1158,44,33,7,ACC,.95);circle(c,x+22,1155,14,ACC,1,False,6)
    elif i==4:
      p=progress(t,4,.4,2);yaw=-.65+1.3*p
      top(c,510,920,yaw);txt(c,"窗户不动 · 相机不动",480,1222,40,1,True)
    elif i==5:
      p=progress(t,5,.3,1.3)
      view(c,210,713,550,527,-.65+1.3*p,.25+.58*p)
      for yy in [947,998]:
        arrow(c,110,yy,224,yy,1,ACC,7,.85)
      txt(c,"比较眼窝与鼻影",483,1260,42,1,True)
    elif i==6:
      both(c,739);params(c,1210)
    elif i==7 or i==8:
      p=progress(t,7,.3,1.2) if i==7 else 1
      both(c,739,L=(-.65,.25,1),R=(-.65,.25,1+.8*p),labels=("ISO 400","ISO 800"))
      txt(c,"同一个光照方向",483,1240,44,1,True)
    elif i==9:
      top(c,510,905,-.65)
      txt(c,"先找到主要亮面",483,1217,44,1,True)
    elif i==10:
      p=progress(t,10,.3,1.4)
      view(c,200,724,560,500,-.65+1.3*p,.25+.58*p)
      for yy in [970,1040]:arrow(c,103,yy,215,yy,1,ACC,7,.85)
      txt(c,"看眼窝与鼻影",483,1247,42,1,True)
    elif i==11:
      view(c,270,730,430,410,.65,.83,label="光向合适，再调曝光")
      params(c,1230,400)
    else:
      human(c,540,1000,1.55,.65,.83)
      lamp(c,215,898)
      for yy in [860,910,960]:arrow(c,312,yy,394,yy+20,1,ACC,7)
      txt(c,"先决定光怎么落在脸上",483,1322,42,1,True)
      txt(c,"参考：《拍出绝世光线》第7章 · 尼康曝光说明",483,1500,30,.7,True)
def frame(t):
    surf=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H);c=cairo.Context(surf)
    K.draw_bg(c,t)
    circle(c,79,194,9,ACC);txt(c,"拍个明白 · 用光 05",100,163,34,.9)
    i=next((j-1 for j in range(1,13) if t<S(j)),12)
    draw(c,t,i)
    for j in range(13):header(c,t,j,HEAD[j])
    for j,s in enumerate(V["sentences"]):
      for sub in s["subs"]:
        a=T0+sub["s"]/RATE;b=T0+sub["e"]/RATE
        if a<=t<b and j<12:txt(c,sub["t"],483,1400,48,1,True)
    fade=K.clamp((t-(DUR-0.8))/.75)
    if fade:K.set_col(c,BG,fade);c.paint()
    return np.frombuffer(surf.get_data(),np.uint8).reshape(H,W,4)[...,[2,1,0]].copy()
def render_frame(i):
    v=frame(i/FPS).astype(np.uint16)
    for s in range(1,SUB):v+=frame(i/FPS+s/(SUB*FPS))
    return ((v+1)//SUB).astype(np.uint8)
def covers(out):
    out=Path(out);out.mkdir(exist_ok=True,parents=True)
    for w,h,tag in [(1080,1440,"3x4"),(1080,1920,"9x16"),(1440,1080,"4x3")]:
      sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,w,h);c=cairo.Context(sf);K.set_col(c,BG);c.paint()
      if w<h:
        oy=(h-1440)/2
        circle(c,74,oy+72,9,ACC);txt(c,"拍个明白 · 用光 05",94,oy+45,30)
        hh=txt(c,"脸*太暗*？",56,oy+135,220,maxw=950)
        txt(c,"先别急着加ISO",64,oy+155+hh,84,maxw=950)
        view(c,68,oy+668,440,466,-.65,.25);view(c,572,oy+668,440,466,.65,.83)
        arrow(c,510,oy+900,565,oy+900,1,ACC,8)
        txt(c,"同一组参数",540,oy+1193,62,1,True)
      else:
        circle(c,70,80,10,ACC);txt(c,"拍个明白 · 用光 05",95,48,30)
        hh=txt(c,"脸*太暗*？",65,230,180,maxw=710)
        txt(c,"先别急着加ISO",70,250+hh,68,maxw=720)
        view(c,800,228,530,562,.65,.83)
        txt(c,"先找光",1065,820,72,1,True)
      sf.write_to_png(str(out/f"cover_{tag}.png"))
def sfx(path):
    sr=48000; o=np.zeros(int(DUR*sr)+1,np.float32)
    for j in range(13):
      tt=np.arange(int(sr*.16))/sr
      sig=(np.sin(2*math.pi*(780*tt-950*tt*tt))*.20)*np.exp(-tt*27)
      at=int(S(j)*sr);o[at:at+len(tt)]+=sig
    with wave.open(path,"wb") as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype("<i2").tobytes())
if __name__=="__main__":
    m=sys.argv[1]
    if m=="times":print(json.dumps({"dur":DUR,"frames":round(DUR*FPS),"times":[round((S(i)+E(i))/2,2) for i in range(13)]},ensure_ascii=False))
    elif m=="snap":
      out=Path(sys.argv[2]);out.mkdir(exist_ok=True,parents=True)
      for v in sys.argv[3:]:Image.fromarray(frame(float(v))).save(out/f"t{v}.png")
      covers(out)
    elif m=="sfx":sfx(sys.argv[2])
    elif m=="chunk":
      import subprocess
      a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r","30","-i","-","-c:v","libx264","-preset","fast","-crf","10","-pix_fmt","yuv420p","-g","60","-sc_threshold","0",sys.argv[4]],stdin=subprocess.PIPE)
      for i in range(a,b):p.stdin.write(render_frame(i).tobytes())
      p.stdin.close();assert p.wait()==0
