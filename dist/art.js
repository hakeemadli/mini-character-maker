const ink='#161f1b',green='#36835a',lime='#a7dc71',milk='#fff9e9'
const hairs=[
'M-78 14 Q-100 4 -90 -22 C-105 -44 -87 -68 -69 -68 Q-74 -94 -38 -94 C-16 -117 7 -106 16 -99 C51 -120 73 -99 72 -81 C107 -72 99 -43 94 -39 Q107 -14 78 11 L65 -22 Q47 -21 39 -41 Q15 -16 -11 -27 Q-34 -8 -55 -23 L-68 12Z',
'M-79 15 Q-116 -69 -40 -94 Q25 -122 75 -76 Q106 -49 79 15 L63 -23 Q34 -23 21 -52 Q-4 -19 -63 -15 L-71 12Z',
'M-81 11 L-99 -18 L-85 -21 L-106 -53 L-78 -50 L-87 -85 L-51 -77 L-42 -108 L-12 -89 L16 -111 L26 -93 L68 -109 L64 -82 L99 -82 L87 -51 L109 -39 L84 13 L67 -21 L45 -43 L23 -26 L14 -44 L-22 -16 L-28 -36 L-65 -17 L-73 12Z',
'M-80 34 Q-124 -100 0 -101 Q121 -100 82 36 L65 28 L60 -29 L20 -29 L12 -48 L8 -29 L-60 -29 L-65 29Z',
'M-79 12 Q-110 -90 -12 -91 Q80 -97 88 -30 L80 11 L67 -23 Q12 -65 -64 -25 L-72 11Z',
'M-84 45 Q-115 -109 -12 -99 Q89 -115 91 -22 L93 48 L71 44 Q81 -23 14 -59 Q6 -29 -62 -20 L-68 51Z',
'M-77 9 Q-113 -55 -72 -82 Q-36 -124 0 -90 Q39 -117 75 -81 Q109 -47 79 11 L66 -19 Q19 -17 0 -67 Q-20 -14 -66 -19 L-70 11Z',
'M-81 17 Q-112 -25 -83 -53 Q-73 -90 -34 -80 Q-1 -108 31 -83 Q82 -96 86 -50 Q109 -12 78 17 L65 -23 Q30 -28 11 -49 Q-13 -19 -65 -19Z',
'M-78 11 Q-115 -47 -69 -71 Q-50 -104 2 -87 Q49 -98 71 -70 Q111 -54 78 13 L64 -24 Q32 -44 2 -52 Q-22 -24 -63 -21Z']
function draw(c,s,t=0,part=''){
let w=c.canvas.width,k=s.skin,h=s.color,g=s.shirt,a=s.action,f=s.face,r=t*6.283185,b=Math.sin(r),m=a==1||a==2,v=m?Math.sin(r*(a==2?3:2)):b,j=a==4?Math.max(0,b):0,y=-Math.abs(v)*(m?10:0)-j*42+(m?0:b*3),head=s.head
c.save();c.clearRect(0,0,w,w);c.scale(w/400,w/400);c.lineJoin=c.lineCap='round'
function paint(p,col,l=5,line=ink){if(col){c.fillStyle=col;c.fill(p)}if(l){c.strokeStyle=line;c.lineWidth=l;c.stroke(p)}}
function P(d,...x){paint(new Path2D('M'+d),...x)}
function E(x,y,u,z,...args){let p=new Path2D;p.ellipse(x,y,u,z,0,0,7);paint(p,...args)}
function local(x,y,rot,fn){c.save();c.translate(x,y);c.rotate(rot);fn();c.restore()}
function frog(x,y,z){local(x,y,0,()=>{c.scale(z,z);P('-25 2 Q-25 -6 -19 -9 C-20 -22 -4 -23 -3 -14 L4 -14 C7 -24 21 -21 20 -9 Q36 14 1 14 Q-26 15 -25 2Z',lime,3.5);for(let d of [-12,12])E(d,-10,2.6,3,ink,0);P('-5 2 Q0 7 6 2',null,2.5)})}
if(!part&&s.bg){c.fillStyle=s.bg;c.fillRect(0,0,400,400)}
c.translate(200,0)
if(part=='hair'){c.scale(1.68,1.68);c.translate(0,18)}
else if(part=='face'||part=='extras'){c.scale(1.42,1.42);c.translate(0,24)}
else if(part=='clothes'){c.scale(2.16,2.16);c.translate(0,-169)}
else if(head){c.scale(1.51,1.51);c.translate(0,4)}
if(!part&&a==4){c.translate(0,39);c.scale(.90,.90)}
if(!part&&!head&&s.shadow)E(0,364,85-j*21,9,'#19392922',0)
if(!part||part=='clothes'){
for(let d of [-1,1])local(d*23,285+y,-d*(.06-d*v*(a==2?1:.65)*m+j*.48),()=>{
P('-19 0 L19 0 L17 57 L-17 57Z','#293b37');P('-14 45 L14 45 L14 58 L-14 58Z',milk,4)
c.scale(d,1);P('-17 55 Q-6 59 11 53 Q28 56 29 69 Q32 77 22 77 L-14 77 Q-22 76 -17 55Z',milk);P('-17 68 L28 68 M12 56 L9 61 M20 58 L17 62',null,3)})
c.translate(0,y)
for(let d of [-1,1])local(d*39,225,-d*(.37+(a==3&&d==1?1.48+.35*Math.sin(2*r):a==5?1+b*.8:m?d*v*.83:j*1.72)),()=>{
if(a==3&&d==1)c.scale(1,1.19);E(0,54,13,15,k);P('-11 57 Q-16 45 -7 46',k,3)
let end=s.outfit==1?26:48
P('-14 -4 Q1 -24 15 -4 L16 '+end+' h-32Z',g);P('-15 '+(end-8)+' h30',null,3)})
if(s.outfit==0)P('-48 226 Q-70 187 -23 196 L24 196 Q67 192 47 226Z',g)
P('-43 224 Q-36 200 0 207 Q35 201 43 224 L50 285 Q49 297 0 297 Q-51 297 -49 285Z',g)
P('-45 280 Q0 287 47 280',null,3)
if(s.outfit==0){P('-28 208 Q0 245 28 208',k,4);P('-18 224 v16 M18 224 v16',null,4,milk);frog(0,256,.66)}
if(s.outfit==1)P('-24 211 Q0 246 24 211',k)
if(s.outfit==2){P('0 220 V294 M-31 211 L-20 239 L0 221 L21 239 L33 211',milk,4);E(10,249,3,3,milk,0)}
if(s.outfit==3)for(let yy of [234,255,276])P('-42 '+yy+' h84',null,9,milk)
if(s.outfit==4){P('-25 212 L-25 243 H26 V212 M-44 243 H46',null,9,ink);frog(0,263,.5)}
if(s.outfit==5){P('-31 250 L-16 241 M-31 250 L-16 259 M8 236 L-7 265 M18 241 L33 250 L18 259',null,5,milk)}
c.translate(0,-y)}
if(part!='clothes')local(a==5?12*b:0,143+y+(a==6?6*Math.sin(2*r):0),a==5?.2*b:a==3?-.09+.05*b:.035*v,()=>{
let hp=s.phones,style=s.hair
if(style==7)E(0,-91,39,30,h)
if(style==8)for(let d of [-1,1])E(79*d,-68,34,34,h)
if(part!='hair'){
for(let d of [-1,1])E(d*81,14,18,20,k)
P('-82 -23 C-90 48 -56 69 0 69 C61 69 91 37 81 -25 Q73 -86 0 -82 Q-78 -84 -82 -23Z',k,6)
for(let d of [-1,1]){
let x=34*d
E(49*d,28,12,6,'#fa897b88',0)
if(f==1||t>.78&&t<.84||f==5&&d==1)P((x-9)+' 12 q9 '+(f==1?-16:3)+' 18 0',null,5)
else E(x,10,5.4, f==2?11:8.5,ink,0)
if(f==3||f==4)P((x-9)+' '+(-9+(f==4?d:-d)*5)+' l18 '+(f==4?-10*d:10*d),null,4)
}
if(s.glasses){for(let x of [-34,34])E(x,10,26,22,'#ffffff18',4);P('-8 7 Q0 3 8 7 M60 4 L80 -2 M-60 4 L-80 -2',null,4)}
if(a==6||f==2)E(0,33,8,a==6?3+9*Math.abs(Math.sin(4*r)):10,'#a84940',4)
else if(f==1){P('-15 27 Q0 30 15 27 Q13 46 0 46 Q-14 46 -15 27Z','#ee8272',4)}
else P('-11 31 q11 '+(f==3||f==4?-11:13)+' 22 0',null,5)
}
P(hairs[style].slice(1),h,6)
P('-58 -61 Q-51 -70 -41 -69 M-30 -73 l3 -1',null,6,'#ffffff24')
if(hp&&part!='hair'){
P('-94 6 C-112 -133 110 -133 94 5',null,17);P('-94 6 C-112 -133 110 -133 94 5',null,7,'#539465')
for(let d of [-1,1])local(d*90,6,d*.08,()=>{E(0,0,22,33,'#254637',5);E(6*d,-1,15,27,green,4);P((6*d)+' -16 v8',null,4,'#92c38c')})}
if(s.frog&&part!='hair')frog(0,-107,1.13)
})
c.restore()}
