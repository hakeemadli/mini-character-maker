// Pixelcore-style material grid. Resolve coverage, then light each color cluster.
const grids=new Map()
function pixelFrame(c,s,t,part,progress){
 const n=s.pixel,w=c.canvas.width
 if(!grids.has(n)){
 const make=size=>{const el=document.createElement('canvas');el.width=el.height=size;return el.getContext('2d',{willReadFrequently:true})}
 grids.set(n,[make(n*4),make(n)])}
 const [mask,out]=grids.get(n)
 draw(mask,{...s,pixel:0,grid:n,bg:''},Math.floor((t%1)*24+1e-6)/24,part,0,progress)
 const raw=mask.getImageData(0,0,n*4,n*4).data,im=out.createImageData(n,n),pixels=im.data
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let p=4*(y*n+x),i=4*((4*y+2)*4*n+4*x+2)
 let alpha=raw[i+3]
 if(alpha<110){if(y>n*.88&&alpha>=30&&alpha<=35){pixels[p+3]=34}continue}
 // Select a local material from the center four samples, avoiding blended edges.
 let sample=i,best=1e9
 for(let q of [i,i-4,i-n*16,i-n*16-4]){
 if(raw[q+3]<150)continue
 let score=0
 for(let j of [q-4,q+4,q-16*n,q+16*n])score+=Math.abs(raw[j]-raw[q])+Math.abs(raw[j+1]-raw[q+1])+Math.abs(raw[j+2]-raw[q+2])+Math.abs(raw[j+3]-raw[q+3])
 if(score<best){sample=q;best=score}
 }
 for(let k=0;k<3;k++)pixels[p+k]=Math.round(raw[sample+k]/8)*8
 pixels[p+3]=255
 }
 const src=pixels.slice(),radius=n/32
 function diff(p,q){return !src[q+3]||Math.abs(src[p]-src[q])+Math.abs(src[p+1]-src[q+1])+Math.abs(src[p+2]-src[q+2])>70}
 for(let p=0;p<src.length;p+=4){
 if(src[p+3]!=255||src[p]+src[p+1]+src[p+2]<85)continue
 let light=0
 for(let d=1;d<=radius;d++)light+=diff(p,p-4*n*d)+diff(p,p-4*d)-diff(p,p+4*n*d)-diff(p,p+4*d)
 for(let k=0;k<3;k++)pixels[p+k]=light>=radius?src[p+k]*1.04+16:light<=-radius?src[p+k]*.76:src[p+k]
 }
 out.putImageData(im,0,0);c.save();c.clearRect(0,0,w,w)
 if(s.bg&&!part){c.fillStyle=s.bg;c.fillRect(0,0,w,w)}
 c.imageSmoothingEnabled=false;c.drawImage(out.canvas,0,0,w,w);c.restore()
}
