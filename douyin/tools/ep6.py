"""拍个明白 · 用光06 · 柔光屏远近. Original Cairo series, time-locked MiniMax VO."""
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
    a=K.fade(t,max(0,S(i)-.16),S(i+1)-.42 if i<12 else DUR+1,.23)
    if a<=0:return
    y=296
    for j,(word,sz) in enumerate(lines):
        p=K.prog(t,S(i)-.12+j*.24,.35,K.ease_out_cubic)
        h=txt(c,word,76,y+(1-p)*36,sz,a*p,maxw=805)
        y+=h+3

def sun(c,x,y,r=50,a=1):
    circle(c,x,y,r,ACC,a)
    for k in range(12):
      q=k*math.pi/6
      K.line(c,x+(r+12)*math.cos(q),y+(r+12)*math.sin(q),x+(r+31)*math.cos(q),y+(r+31)*math.sin(q),1,5,ACC,a)
def panel(c,x,y,h=270,a=1):
    rect(c,x-17,y-h/2,34,h,12,(.75,.69,.51),a,ACC,5)
    for yp in range(int(y-h/2+24),int(y+h/2),36):K.line(c,x-9,yp,x+9,yp+11,1,3,INK,a)
def face(c,x,y,s=1,soft=.2,a=1):
    """Same silhouette and illustrative light direction; gradient width represents penumbra."""
    c.save();c.translate(x,y);c.scale(s,s)
    lit=(.93,.83,.63); dark=(.28,.26,.23)
    K.set_col(c,(.20,.20,.21),a);c.move_to(-185,235);c.curve_to(-172,143,-65,132,-40,114);c.line_to(40,114);c.curve_to(65,132,172,143,185,235);c.close_path();c.fill()
    rect(c,-41,84,82,82,16,dark,a)
    c.save();c.move_to(-115,-20);c.curve_to(-119,-117,-55,-158,0,-150);c.curve_to(71,-158,119,-94,115,-16);c.curve_to(108,81,53,132,0,136);c.curve_to(-58,132,-106,82,-115,-20);c.close_path();c.clip()
    g=cairo.LinearGradient(-120,-80,130,80)
    width=.045+.48*soft
    for pos,col in [(0,lit),(.49-width/2,lit),(.49+width/2,dark),(1,dark)]:g.add_color_stop_rgba(pos,*col,a)
    c.set_source(g);c.paint();c.restore()
    K.set_col(c,(.11,.11,.12),a);c.move_to(-114,-30);c.curve_to(-122,-139,-55,-164,10,-152);c.curve_to(90,-153,119,-89,112,-31);c.curve_to(80,-71,54,-72,29,-97);c.curve_to(-25,-61,-65,-62,-114,-30);c.fill()
    for ex in [-47,47]:
      K.line(c,ex-22,-12,ex+18,-15,1,7,dark,a)
      circle(c,ex,4,12,(.90,.87,.78),a);circle(c,ex,4,6,BG,a)
    # nose cast shadow: same nose, gradient with more or less penumbra
    c.save();c.move_to(7,14);c.line_to(67,54);c.line_to(13,55);c.close_path();c.clip()
    ng=cairo.LinearGradient(6,30,70,52)
    edge=.10+.65*soft
    ng.add_color_stop_rgba(0,.09,.08,.07,a*.8*(1-soft*.78));ng.add_color_stop_rgba(max(.01,1-edge),.09,.08,.07,a*.65*(1-soft*.78));ng.add_color_stop_rgba(1,.09,.08,.07,0)
    c.set_source(ng);c.paint();c.restore()
    if soft>.2:
      c.save();c.translate(28,43);c.scale(46,24);rg=cairo.RadialGradient(0,0,0,0,0,1);rg.add_color_stop_rgba(0,.10,.09,.075,a*soft*.48);rg.add_color_stop_rgba(1,.10,.09,.075,0);c.set_source(rg);c.arc(0,0,1,0,2*math.pi);c.fill();c.restore()
    K.line(c,0,16,13,39,1,5,dark,a);K.line(c,13,39,-11,39,1,5,dark,a)
    c.save();K.set_col(c,dark,a);c.set_line_width(5);c.arc(0,54,25,.2*math.pi,.8*math.pi);c.stroke();c.restore()
    c.restore()
def view(c,x,y,w,h,soft=.2,a=1,label=None):
    rect(c,x,y,w,h,20,(.12,.12,.13),a,GRAY,5)
    c.save();c.rectangle(x+5,y+5,w-10,h-10);c.clip()
    face(c,x+w*.5,y+h*.48,min(w/440,h/435)*.99,soft,a)
    c.restore()
    for xx,yy,dx,dy in [(x+15,y+15,1,1),(x+w-15,y+15,-1,1),(x+15,y+h-15,1,-1),(x+w-15,y+h-15,-1,-1)]:
      K.line(c,xx+dx*23,yy,xx,yy,1,5,INK,a);K.line(c,xx,yy,xx,yy+dy*23,1,5,INK,a)
    if label:txt(c,label,x+w/2,y+h+19,39,a,True,maxw=w)
def pair(c,y=745,L=.12,R=.86,labels=("屏幕较远","屏幕较近"),a=1):
    view(c,76,y,385,390,L,a,label=labels[0]);view(c,503,y,385,390,R,a,label=labels[1])
    arrow(c,466,y+195,499,y+195,1,ACC,6,a)
def cone(c,sx,sy,hh,fx,fy,a=1):
    c.save();K.set_col(c,ACC,.12*a);c.move_to(sx,sy-hh/2);c.line_to(sx,sy+hh/2);c.line_to(fx,fy);c.close_path();c.fill();c.restore()
    for dy in [-hh/2,-hh/4,0,hh/4,hh/2]:arrow(c,sx+20,sy+dy,fx-8,fy,1,ACC,4,a*.85)
    ang=math.atan2(hh/2,max(1,fx-sx));c.save();K.set_col(c,ACC,a);c.set_line_width(5);c.arc(fx,fy,64,math.pi-ang,math.pi+ang);c.stroke();c.restore()
def setup(c,xscreen=335,y=900,ray=1,a=1):
    # xscreen changes only panel-subject distance; sun arrows indicate collimated illumination.
    fx=790
    sun(c,126,y,37,a)
    for d in [-92,0,92]:arrow(c,201,y+d,xscreen-26,y+d,1,ACC,5,a*.9)
    panel(c,xscreen,y,290,a)
    if ray:cone(c,xscreen,y,280,fx-57,y,a)
    circle(c,fx,y,59,INK,a);c.save();K.set_col(c,INK,a);c.move_to(fx-58,y-8);c.line_to(fx-82,y+10);c.line_to(fx-52,y+19);c.close_path();c.fill();c.restore()
    rect(c,fx-80,y+79,160,79,15,DEEP,a,INK,5)
def distance_bar(c,xscreen,y=1170,a=1):
    K.line(c,xscreen,y,732,y,1,5,INK,a);K.line(c,xscreen,y-16,xscreen,y+16,1,5,INK,a);K.line(c,732,y-16,732,y+16,1,5,INK,a)
    txt(c,"屏到人物的距离",(xscreen+732)/2,y+25,33,a,True,maxw=420)
def contrast(c,x,y,w=360,soft=.15):
    rect(c,x,y,w,94,12,DEEP,1,GRAY,3);g=cairo.LinearGradient(x+10,y,x+w-10,y);d=.035+.45*soft
    for q,col in [(0,INK),(.5-d/2,INK),(.5+d/2,BG),(1,BG)]:g.add_color_stop_rgb(q,*col)
    c.save();c.rectangle(x+10,y+10,w-20,74);c.set_source(g);c.fill();c.restore()
def pin(c,x,y,a=1):
    circle(c,x,y,27,ACC,a,False,6);K.line(c,x-10,y,x-2,y+9,1,6,ACC,a);K.line(c,x-2,y+9,x+13,y-10,1,6,ACC,a)
HEAD=[
[("一块柔光屏","M"),("举远还是*靠近*？","L")],
[("太阳和人之间","M"),("放一块*柔光屏*","L")],
[("直射光","M"),("变成*扩散光*","L")],
[("被照亮的屏","M"),("就是*面光源*","L")],
[("控制变量","M"),("全部*锁定*","L")],
[("唯一变化","M"),("屏到脸的*距离*","L")],
[("屏幕举远","M"),("光源视角*小*","L")],
[("屏幕靠近","M"),("光源视角*大*","L")],
[("鼻子挡住光","M"),("别处的光*仍能来*","L")],
[("看明暗交界","M"),("影子*更柔*","L")],
[("别举太高","M"),("也别*漏直射光*","L")],
[("靠近不入画","M"),("再调整*曝光*","L")],
[("柔光的秘诀","M"),("让光*包住人*","L")]
]
def draw(c,t,i):
    if i==0:
      p=K.prog(t,.45,1.6);pair(c,735,.14,.14+.72*p)
      txt(c,"只改变屏的位置",483,1235,46,1,True)
    elif i==1:
      setup(c,440,910,0);txt(c,"太阳 → 半透明屏 → 人",485,1205,44,1,True)
    elif i==2:
      p=progress(t,2,.15,1.5);setup(c,440,900,1)
      txt(c,"透过材料后扩散",485,1232,45,1,True)
    elif i==3:
      setup(c,440,902);rect(c,414,735,51,333,12,ACC,.19,ACC,5)
      txt(c,"被照亮的整个区域",440,1180,39,1,True)
    elif i==4:
      setup(c,370,870,0)
      rect(c,78,1135,810,120,12,DEEP,1,GRAY,3)
      txt(c,"人物 · 光向 · 曝光 · 屏幕大小",483,1163,39,1,True,maxw=790)
      for k,x in enumerate([180,382,584,786]):pin(c,x,1120,min(1,progress(t,4,.12+k*.15,.4)))
    elif i==5:
      p=progress(t,5,.22,1.8);x=285+250*p
      setup(c,x,895);distance_bar(c,x,1165)
      txt(c,"始终挡住直射光",483,1280,36,1,True)
    elif i==6:
      setup(c,295,885);distance_bar(c,295)
      txt(c,"相对视角较小",483,1275,43,1,True)
    elif i==7:
      p=progress(t,7,.13,1.1);x=295+240*p
      setup(c,x,885);distance_bar(c,x)
      txt(c,"相对视角增大",483,1275,43,1,True)
    elif i==8:
      # Side view projection: a fixed screen, nose obstacle and receiving plane; ray bundle and penumbra shown.
      panel(c,160,895,240)
      K.line(c,790,715,790,1110,1,12,INK)
      # Light rays that miss the nose and reach the receiving plane; blocked rays end at obstacle.
      for sy,ey in [(780,760),(780,915),(1010,878),(1010,1080)]:
        arrow(c,180,sy,783,ey,1,ACC,5,.83)
      for sy in [830,960]:K.line(c,180,sy,476,895,1,5,GRAY,.95,dash=[12,10])
      rect(c,476,857,40,76,9,INK,1)
      txt(c,"鼻子",495,965,36,1,True);txt(c,"实线到达 · 虚线被挡住",483,1185,42,1,True)
      txt(c,"仍有其他方向的光",483,1250,39,1,True)
    elif i==9:
      p=progress(t,9,.15,1.25);pair(c,730,.12,.12+.76*p)
      contrast(c,85,1210,365,.12);contrast(c,513,1210,365,.86)
      txt(c,"边缘过渡更宽",483,1322,39,1,True)
    elif i==10:
      setup(c,540,890)
      txt(c,"让柔光屏覆盖脸部",483,1200,44,1,True)
      txt(c,"注意边缘漏光",483,1270,39,1,True)
    elif i==11:
      view(c,240,715,485,490,.86,label="先看阴影边缘")
      txt(c,"根据现场测光调整曝光",483,1290,42,1,True)
    else:
      face(c,500,980,1.65,.86)
      panel(c,176,930,365)
      for dy in [-155,-77,0,77,155]:arrow(c,198,930+dy,328,932+dy*.35,1,ACC,5,.9)
      txt(c,"靠近 · 覆盖 · 再测光",483,1375,48,1,True)
      txt(c,"参考：《拍出绝世光线》第9章 · Profoto",483,1500,30,.7,True)
def frame(t):
    sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H);c=cairo.Context(sf)
    K.draw_bg(c,t)
    circle(c,79,194,9,ACC);txt(c,"拍个明白 · 用光 06",100,163,34,.9)
    i=next((j-1 for j in range(1,13) if t<S(j)),12)
    draw(c,t,i)
    for j in range(13):header(c,t,j,HEAD[j])
    for j,s in enumerate(V["sentences"]):
      for sub in s["subs"]:
        a=T0+sub["s"]/RATE;b=T0+sub["e"]/RATE
        if a<=t<b and j<12:txt(c,sub["t"],483,1400,48,1,True)
    fade=K.clamp((t-(DUR-0.8))/.75)
    if fade:K.set_col(c,BG,fade);c.paint()
    return np.frombuffer(sf.get_data(),np.uint8).reshape(H,W,4)[...,[2,1,0]].copy()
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
        circle(c,74,oy+72,9,ACC);txt(c,"拍个明白 · 用光 06",94,oy+45,30)
        hh=txt(c,"柔光屏*别举远*",56,oy+135,160,maxw=950)
        txt(c,"靠近一点，影子更柔",64,oy+155+hh,72,maxw=950)
        view(c,68,oy+668,440,466,.12);view(c,572,oy+668,440,466,.86)
        arrow(c,510,oy+900,565,oy+900,1,ACC,8)
        txt(c,"远屏                       近屏",540,oy+1193,55,1,True,maxw=920)
      else:
        circle(c,70,80,10,ACC);txt(c,"拍个明白 · 用光 06",95,48,30)
        hh=txt(c,"柔光屏*别举远*",65,230,116,maxw=710)
        txt(c,"靠近一点，影子更柔",70,250+hh,62,maxw=720)
        view(c,800,228,530,562,.86)
        txt(c,"近屏 · 柔影",1065,820,67,1,True)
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
