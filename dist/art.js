const profiles=[
'-83 34 Q-106 14 -94 -15 Q-110 -43 -86 -53 Q-85 -85 -53 -86 Q-30 -111 -3 -99 C22 -114 49 -109 59 -87 Q88 -88 91 -64 Q115 -37 84 -17 Q68 -14 59 -36 Q38 -14 18 -25 Q4 -9 -12 -13 L-36 20 Q-61 49 -83 34Z',
'-78 36 C-145 -98 36 -151 88 -60 Q105 -44 87 -17 Q66 -19 61 -48 Q36 -18 -5 -15 Q-25 47 -78 36Z',
'-81 36 L-106 2 L-94 -7 L-120 -44 L-92 -43 L-108 -78 L-65 -71 L-65 -101 L-27 -85 L-4 -115 L9 -92 L59 -110 L52 -86 L100 -89 L85 -57 L111 -43 L84 -19 L63 -41 L33 -19 L24 -37 L-12 -13 L-40 32Z',
'-94 52 Q-112 -110 3 -100 Q81 -102 89 -29 H59 L53 -43 L49 -29 H11 L4 52Z',
'-76 32 C-137 -105 65 -135 87 -42 L83 -25 Q36 -46 -6 -24 L-38 24Z',
'-105 93 Q-89 41 -96 -13 Q-97 -109 5 -100 Q92 -96 90 -22 Q70 -29 54 -55 Q38 -26 11 -23 Q-9 12 -4 85 Q-53 102 -105 93Z',
'-83 33 Q-126 -87 -29 -100 Q12 -106 38 -87 Q91 -98 93 -29 Q59 -15 42 -60 Q30 -22 -9 -17 L-30 20 Q-66 48 -83 33Z',
'-78 32 C-126 -6 -88 -96 -22 -92 Q78 -107 85 -30 Q51 -26 27 -57 Q10 -33 -14 -21 L-35 24Z',
'-74 36 Q-108 1 -87 -56 Q-66 -100 -4 -93 Q75 -97 91 -25 L60 -33 Q38 -48 26 -64 Q7 -24 -13 -17 L-37 28Z']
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
function draw(c,s,t=0,part='',offset=0,progress){
if(t===1)t=0
if(s.pixel)return pixelFrame(c,s,t,part,progress)
let cups=s.cups||green
let w=c.canvas.width,k=s.skin,h=s.color,g=s.shirt,a=s.action,f=s.face,r=t*6.283185,b=Math.sin(r),m=a==1||a==2,v=m?Math.sin(r*(a==2?3:2)):b,j=a==4?Math.max(0,b):0,y=-Math.abs(v)*(m?10:0)-j*42+(m?0:b*3),head=s.head
const music=a===7, film=a===8, beat=Math.sin(2*r), reaction=Math.max(0,-Math.cos(r))**4
if(music)y=4*beat
if(film)y=-4*reaction
c.save();if(!offset)c.clearRect(0,0,w,w);c.scale(w/400,w/400);c.lineJoin=c.lineCap='round'
function paint(p,col,l=5,line=ink){if(col){c.fillStyle=col;c.fill(p)}if(l){c.strokeStyle=line;c.lineWidth=l;c.stroke(p)}}
function P(d,...x){paint(new Path2D('M'+d),...x)}
function E(x,y,u,z,...args){let p=new Path2D;p.ellipse(x,y,u,z,0,0,7);paint(p,...args)}
function local(x,y,rot,fn){c.save();c.translate(x,y);c.rotate(rot);fn();c.restore()}
function frog(x,y,z){local(x,y,0,()=>{c.scale(z,z);P('-25 2 Q-25 -6 -19 -9 C-20 -22 -4 -23 -3 -14 L4 -14 C7 -24 21 -21 20 -9 Q36 14 1 14 Q-26 15 -25 2Z',lime,3.5);for(let d of [-12,12])E(d,-10,2.6,3,ink,0);P('-5 2 Q0 7 6 2',null,2.5)})}
if(!offset&&!part&&s.bg){c.fillStyle=s.bg;c.fillRect(0,0,400,400)}
let o=s.outfit,sleeve=[6,8].includes(o)?milk:o==11?'#30453f':g
progress??=t
let side=s.side,travel=side&&!part&&s.travel,dx=travel?400*progress:0
c.translate(200,0)
if(side){c.scale(s.left?-1:1,1);c.translate(dx+offset,0)}
// Trim the near sleeve at the armhole instead of drawing a round stroke cap over the chest.
function armhole(short,stroke=false){
 const w=short?15:13.75
 const edge=`M${-w} 2 Q0 -7 ${w} 2`
 if(!stroke)c.clip(new Path2D(edge+` L120 2 V130 H-120 V2Z`))
 else paint(new Path2D(edge),null,3.5)
}
// Connect each sleeve's outer edge to the neckline along the garment's silhouette.
function shoulder(d,angle,short){
 if(side||sleeve!==g)return
 const width=short?15:13.75
 const x=40+width*Math.cos(angle), top=229-width*Math.sin(angle)
 local(0,0,0,()=>{
   c.scale(d,1)
   const innerX=x-4*Math.cos(angle)+5*Math.sin(angle)
   const innerY=top+4*Math.sin(angle)+5*Math.cos(angle)
   P(`23 209 L${x} ${top} L${innerX} ${innerY} L43 236 H30Z`,g,0)
   P(`23 209 L${x} ${top}`,null,4.5)
 })
}
// Rotate both bones about their joints. The palm follows the forearm with a slight lag.
function waveArm(){
 const phase=2*r+.14*Math.sin(r)
 const shoulderX=side?16:40, shoulderY=229
 const reach=side?53:47
 const lift=(side?.38:.32)+.055*Math.sin(phase-.85)
 const ex=shoulderX+reach*Math.cos(lift), ey=shoulderY+reach*Math.sin(lift)
 const swing=(side?.91:.72)+.20*Math.sin(phase)
 const wx=ex+38*Math.sin(swing), wy=ey-38*Math.cos(swing)
 const palm=(side?.23:.12)+.37*Math.sin(phase-.36)
 const short=o===1||o===7
 const end=short?10:17
 const armPath=shoulderX+' '+shoulderY+' L'+ex+' '+ey+' L'+(wx-end*Math.sin(swing))+' '+(wy+end*Math.cos(swing))
 c.save()
 if(side){
   c.translate(shoulderX,shoulderY);c.rotate(lift-Math.PI/2)
   armhole(short)
   c.rotate(Math.PI/2-lift);c.translate(-shoulderX,-shoulderY)
 }
 c.lineCap='butt'
 P(armPath,null,31)
 P(armPath,null,22,short?k:sleeve)
 local(shoulderX,shoulderY,lift,()=>{
  if(short)P('-3 -15 H28 V15 H-3',g,4)
   if([3,6,7,10].includes(o))P('11 -10 V10 M18 -10 V10',null,4,o===6?g:milk)
   if(o===9)P('18 -10 V10',null,7,'#ffdc65')
 })
 c.restore()
 if(side)local(shoulderX,shoulderY,lift-Math.PI/2,()=>armhole(short,true))
 // The cuff ends below the rotating palm; only the narrow wrist passes through it.
 local(wx,wy,swing,()=>{
   if(short)P('-6 -2 L-13.25 11 M13.25 11 L6 -2',null,4.5)
   if(short)P('-6 -2 L-11 12 H11 L6 -2Z',k,0)
   else{
     P('-7 -2 V18 H7 V-2',k,4)
     P('-13 15 H13 V22 H-13Z',o===6?g:sleeve,4)
   }
 })
 local(wx,wy,palm,()=>{
   c.scale(side?.65:.78,.76)
    P('-9 4 Q-13 1 -19 -10 C-24 -18 -18 -22 -12 -15 L-11 -14 L-12 -27 C-12 -33 -6 -33 -5 -27 L-4 -21 L-4 -31 C-4 -37 3 -37 3 -31 L4 -21 L5 -28 C6 -34 12 -32 12 -27 L11 -18 Q14 -25 17 -21 Q20 -17 15 -6 Q13 0 9 4',k,4)
 })
 shoulder(1,Math.PI/2-lift,short)
}
function arm(d){
if(a==3&&d==1)return waveArm()
// In a resting profile the far arm is behind the torso, including its hand.
if(side&&d<0&&(a==0||a==6||music))return
let swing=side?-d*v*(a==2?1.15:.85):d*v*.52
 let upper=a==5?1.05+d*b*.66:side?(m?swing-.42:-.24)+j:.58+(m?swing:0)+j*1.25
 if(music)upper+=(side?.22:.16)*b
 if(film)upper=side?.12:.42
 // Keep the resting hand outside the hem, including the wider coats in profile.
 if(a==3)upper=side?-1.18:.78
 let bend=film?(side?1.34:-1.54):side?(a==2?1.32:.65):a==5?.86:-.27
 const anchorX=side?(a==3?-19:d*-10):d*40
 local(anchorX,229,-(side?1:d)*upper,()=>{
 if(!side)c.scale(d,1)

 let ex=32*Math.sin(bend),ey=32+32*Math.cos(bend), short=o==1||o==7
 // Only the forearm can expose skin, even when the back arm swings past the torso.
 const path=(short?'0 18':'0 0')+' L0 20 Q0 32 '+(ex*.36)+' '+(32+(ey-32)*.36)+' L'+ex+' '+ey
 c.save()
 if(side&&d==1)armhole(short)
 if(short||(!side&&sleeve===g))c.lineCap='butt'
 P(path,null,32);P(path,null,23,short?k:sleeve)
 if(short)P('-15 -3 V24 H15 V-3',g,4)
 if(o==6||o==7||o==10||o==3)P('-11 12 H11 M-11 19 H11',null,4,o==6?g:milk)
 if(o==9)P('-11 18 H11',null,7,'#ffdc65')
 c.restore()
 if(side&&d==1)armhole(short,true)
 if(!film)local(ex,ey,-bend,()=>{
 {E(0,5,13,14,k,4);P('-11 10 Q-16 1 -7 1',k,3)}
 if(!short)P('-14 -12 H14 V-3 H-14Z',o==6?g:sleeve,4)
 })
 })
 shoulder(d,upper,o==1||o==7)
}
function lens(x){
let n=+s.glasses,line=n==3?'#ae7025':n==4?'#973948':ink,tint=n==5?'#26393b':'#ffffff27',lw=n==3?3:5
local(x,9,0,()=>{
 if(side)c.scale(.74,1)
 if(n==1||n==3)E(0,0,25,23,tint,lw,line)
 else if(n==4)P('-29 -19 Q-5 -13 29 -19 L23 6 Q20 22 0 20 Q-23 21 -25 4Z',tint,lw,line)
 else P('-25 -9 Q-25 -17 -17 -17 H18 Q26 -17 26 -9 L23 9 Q22 18 13 18 H-13 Q-23 18 -24 9Z',tint,lw,line)
 P('-15 -5 l5 -5',null,3,'#ffffff90')
})
if(side)P('40 7 L-23 -1 M78 7 L86 10',null,lw,line)
else P('-8 7 Q0 3 8 7 M60 4 L80 -2 M-60 4 L-80 -2',null,lw,line)
}
if(part=='hair'){c.scale(1.68,1.68);c.translate(0,18)}
else if(part=='face'||part=='extras'){c.scale(1.42,1.42);c.translate(0,24)}
else if(part=='clothes'){c.scale(2.58,2.58);c.translate(0,-174)}
else if(head){const scale=film?1.28:music?1.31:a==3?1.38:1.51;c.scale(scale,scale);c.translate(0,4)}
if(!part&&a==4){c.translate(0,39);c.scale(.90,.90)}
if(!part&&!head&&s.shadow)E(0,364,85-j*21,9,'#19392922',0)
if(!part||part=='clothes'){
c.translate(0,y)
for(let d of [-1,1]){
let stride=side?(m?d*v*(a==2?56:39):d*12):d*(6+j*27)+(m?v*13:0)
let lift=m?Math.max(0,d*Math.cos(r*(a==2?3:2)))*(a==2?32:19):0
if(music&&d==1)lift=9*Math.max(0,-beat)
let x=side?d*3:d*20,foot=x+stride,fy=350-lift-(m?y:0)-Math.abs(stride)*(side&&m?.22:0)
let leg=x+' 280 L'+(x+stride*.47+(side?lift*.8:0))+' '+(314-lift*.35)+' L'+foot+' '+(fy-10)
P(leg,null,37);P(leg,null,28,side&&d<0?'#1f2b28':'#30453f')
local(foot,fy,side?-stride*.006:0,()=>{
 if(!side)c.scale(d,1)
 P('-14 -16 H14 V0 H-14Z',milk,4)
 P('-17 -7 Q-6 -3 11 -9 Q30 -6 31 7 Q32 15 22 15 H-14 Q-22 14 -17 -7Z',milk)
 if(side)P('-10 -2 H0 L6 2',null,4,g)
 P('-17 6 H30 M12 -6 L9 -1 M20 -4 L17 0',null,3)
})}
const coat=o==9, puff=o==11, wide=coat||puff
if(side){
 if(o==0||coat)P('-29 241 Q-63 234 -59 204 Q-56 188 -14 199 L6 215Z',g)
 if(o==0||coat)P('-49 211 Q-43 226 -27 225',null,3)
}else if(o==0||coat)P('-43 223 Q-66 187 -23 196 L24 196 Q66 187 43 223Z',g)
arm(-1);if(!side)arm(1)
c.save()
let outline=side?(coat?'-35 227 Q-28 199 18 207 Q35 215 37 246 L46 307 Q9 315 -51 308Z':puff?'-40 225 Q-26 201 23 209 Q48 219 44 247 Q53 263 45 274 Q52 300 32 300 H-35 Q-55 296 -45 274 Q-56 261 -45 247Z':'-33 222 Q-24 203 16 207 Q35 211 38 241 L41 284 Q43 295 32 296 Q-12 300 -39 292 Q-43 283 -33 222Z'):(coat?'-43 224 Q0 181 43 224 L59 306 Q0 318 -59 306Z':puff?'-46 222 Q0 190 46 222 L54 245 Q64 259 54 273 Q66 302 42 302 H-42 Q-66 302 -54 273 Q-64 259 -54 245Z':'-43 224 Q-36 200 0 207 Q35 201 43 224 L50 285 Q49 297 0 297 Q-51 297 -49 285Z')
P(outline,g)
if(!side&&sleeve===g)for(let d of [-1,1])local(40*d,229,0,()=>{
 c.scale(d,1)
 P('-13 -14 Q0 -13 8 -8 L10 7 L-9 7Z',g,0)
})
c.save();c.clip(new Path2D('M'+outline))
if(!wide)P(side?'-44 276 Q-12 286 44 282':'-49 280 Q0 287 49 280',null,3)
if(o==3||puff)for(let yy of (puff?[243,270,294]:[234,255,276]))P('-56 '+(yy-5)+' q'+(side?36:56)+' 12 112 0',null,puff?4:9,puff?ink:milk)
if(o==4){P(side?'-43 248 L2 246 L6 205 H19 L15 245 L44 241 V302 H-45Z':'-52 243 H-31 V205 H-19 V243 H19 V205 H31 V243 H52 V303 H-52Z','#30453f',4);for(let x of side?[10]:[-25,25])E(x,242,3,3,'#ffc959',0)}
if(o==6||o==7)P(side?'-46 284 Q-20 293 48 288':'-50 287 Q0 295 50 287',null,5,milk)
if(o==7)P(side?'-34 214 L-22 298':'-40 218 L-36 300 M40 218 L36 300',null,8,milk)
if(o==10)P(side?'-41 200 L-38 240 L-4 242 L2 205Z':'-48 204 L0 251 L48 204',milk,4)
if(coat)P(side?'-33 267 L-2 269 L-4 293 L-36 290Z M-33 274 L-3 276':'-46 267 H-22 V291 H-46Z M22 267 H46 V291 H22Z M-46 275 H-22 M22 275 H46',g,3)
if(side)c.transform(.405,-.085,.08,1,4.5,0)
if(o==0||o==1||o==3||o==5||o==7)P('-27 206 Q0 246 27 206',side?g:k,4,o==7?milk:ink)
if(o==0)P('-18 224 v16 M18 224 v16',null,4,milk)
if([2,6,9,11].includes(o)){
 P(s.logoImage?'0 220 V235 M0 278 V311':'0 220 V311',null,side?6:4)
 if(!s.logoImage&&!puff)for(let yy of [243,262,281])E(-9,yy,3.5,3.5,coat?'#ffcf57':milk,0)
}
if(o==2||coat)P('-37 204 L-20 239 L0 221 L21 239 L37 204',coat?g:milk,4)
if(o==6||puff)P('-36 207 Q0 251 36 207',null,8,o==6?milk:ink)
if(o==7&&!s.logoImage)local(0,0,0,()=>{if(side&&s.left)c.scale(-1,1);P('-21 241 H-3 L-16 271 M8 241 H23 V270 H8Z',null,5,milk)})
if(o==8){P('-35 204 L0 250 L35 204Z',milk,4);P('-9 214 L0 241 L9 214Z','#c7473e',2);P('-39 219 L0 262 L39 219',null,4,milk)}
if(o==10){P('-40 208 L0 246 L40 208 L27 205 L0 230 L-27 205Z',milk,3);P('-5 239 L-16 266 L0 257 L15 266 L6 239Z','#d74c42',3)}
if(s.logoImage){
 let img=s.logoImage,ratio=Math.min(46/img.width,(o==8||o==10?23:34)/img.height)
 let W=img.width*ratio,H=img.height*ratio
 local(0,o==8||o==10?273:o==4?264:257,0,()=>{if(side&&s.left)c.scale(-1,1);c.drawImage(img,-W/2,-H/2,W,H)})
}else if(o==0)frog(0,256,.66)
else if(o==4)frog(0,265,.54)
else if(o==5)P('-31 250 L-16 241 M-31 250 L-16 259 M8 236 L-7 265 M18 241 L33 250 L18 259',null,5,milk)
else if(o==6)P('-21 244 L-17 253 L-7 254 L-15 260 L-13 270 L-21 265 L-30 270 L-28 260 L-36 254 L-25 253Z','#ffcf57',2)
c.restore()
c.restore();if(side)arm(1);c.translate(0,-y)}
if(part!='clothes')local(a==5?12*b:music?8*b:0,143+y+(a==6?6*beat:music?4*beat:film?-5*reaction:0),a==5?.2*b:music?.13*b:film?-.08*reaction:a==3?-.09+.05*b:.035*v,()=>{
let hp=s.phones||music,style=s.hair
if(style==7)E(side?-62:0,side?-78:-91,39,30,h)
if(style==8)for(let d of side?[-1]:[-1,1])E(79*d,-68,34,34,h)
if(part!='hair'){
if(!side)for(let d of [-1,1])E(d*81,14,18,20,k)
P('-82 -23 C-90 48 -56 69 0 69 C61 69 91 37 81 -25 Q73 -86 0 -82 Q-78 -84 -82 -23Z',k,6)
if(side)P('79 3 Q100 11 79 18',k,5)
for(let d of side?[1]:[-1,1]){
let x=side?58:34*d
E(49*d,28,12,6,'#fa897b88',0)
if(music&&f===0)P((x-10)+' 9 q10 10 20 0',null,5)
else if(f==1||t>.78&&t<.84||f==5&&d==1)P((x-9)+' 12 q9 '+(f==1?-16:3)+' 18 0',null,5)
else if(film&&f===0)E(x,9,6+reaction,9+3*reaction,ink,0)
else E(x,10,s.grid==64?6.4:5.4, f==2?11:8.5,ink,0)
if(f==3||f==4)P((x-9)+' '+(-9+(f==4?d:-d)*5)+' l18 '+(f==4?-10*d:10*d),null,4)
}
if(s.glasses)for(let x of side?[58]:[-34,34])lens(x)
c.save();if(side){c.translate(63,0);c.scale(.72,1)}
if(film&&f===0)P(`-13 29 Q0 34 13 29 Q0 ${48+19*reaction} -13 29Z`,'#ee8272',4)
else if(a==6||f==2)E(0,33,8,a==6?3+9*Math.abs(Math.sin(4*r)):10,'#a84940',4)
else if(f==1){P('-15 27 Q0 30 15 27 Q13 46 0 46 Q-14 46 -15 27Z','#ee8272',4)}
else if(s.grid==64)P(f==3||f==4?'-12 37 L-6 31 H6 L12 37':'-12 30 L-6 36 H6 L12 30',null,7)
else P('-11 31 q11 '+(f==3||f==4?-11:13)+' 22 0',null,5)
c.restore()
}
P(side?profiles[style]:hairs[style].slice(1),h,6)
if(side&&!hp&&part!='hair'){E(-22,10,15,18,k,4);P('-28 12 Q-27 2 -19 8',null,3)}
P('-58 -61 Q-51 -70 -41 -69 M-30 -73 l3 -1',null,6,'#ffffff24')
if(hp&&part!='hair'){
if(side){P('-24 6 Q-36 -67 14 -98',null,18);P('-24 6 Q-36 -67 14 -98',null,7,cups);E(-25,6,33,36,cups);E(-28,6,25,28,cups);P('-41 -5 q4 -7 11 -8',null,4,'#ffffff80')}else{
P('-94 6 C-112 -133 110 -133 94 5',null,17);
P('-94 6 C-112 -133 110 -133 94 5',null,7,cups)
for(let d of [-1,1])local(d*90,6,d*.08,()=>{E(0,0,22,33,cups,5);E(6*d,-1,15,27,cups,4);P((6*d)+' -16 v8',null,4,'#ffffff80')})}
}
if(s.frog&&part!='hair'){
 if(side)local(4,-109,0,()=>{P('-26 8 Q-30 -10 0 -13 Q5 -26 18 -16 Q24 -12 21 -6 Q40 5 19 11 H-19Z',lime,4);E(12,-10,3,4,ink,0);P('16 2 Q23 5 28 0',null,3);E(-15,5,12,7,lime,3)})
 else frog(0,-107,1.13)
}
})
if(music&&!part){
 for(const d of [-1,1]){
   const phase=(t+(d>0?.5:0))%1
   local(d*(127+5*Math.sin(r)),159-92*phase,.18*d,()=>{
     const size=Math.min(1,phase*6,(1-phase)*6)
     c.scale(size,size)
     P('-2 6 V-19 L13 -16 V-8 L3 -10 V6Z',d>0?'#ffbf47':cups,3)
     E(-6,7,9,7,d>0?'#ffbf47':cups,3)
   })
 }
}
if(film&&!part){
 const bucketX=side?55:0
 local(bucketX,260+y-6*reaction,.04*b,()=>{
   function kernel(x,y){
     local(x,y,0,()=>P('-8 0 Q-12 -7 -4 -7 Q0 -15 6 -7 Q15 -5 9 3 Q6 10 0 6 Q-9 9 -8 0Z','#ffdf85',2.5))
   }
   P('-37 -21 H37 L29 33 H-29Z',milk,5)
   for(const x of [-22,0,22])P(`${x} -19 L${x*.8} 30`,null,11,'#df4852')
   for(const x of [-23,-7,10,23])kernel(x,-26+4*Math.cos(x))
   for(const x of [-28,-12,4,19,29])kernel(x,-19)
   P('-38 -19 H38 V-10 H-38Z',milk,4)
   E(0,10,12,12,'#ffcf55',3)
   for(const d of [-1,1])E(d*35,5,12,14,k,4)
   if(t>.26&&t<.54){
     const rise=Math.min(1,(t-.26)/.24)
     const size=Math.min(1,(.54-t)*14)
     local((side?12:2)*rise+8*b,-24-48*rise,2*r,()=>{
       c.scale(size,size)
       kernel(0,0)
     })
   }
 })
}
c.restore();if(travel&&!offset&&progress>.14)draw(c,s,t,part,-400,progress)}
