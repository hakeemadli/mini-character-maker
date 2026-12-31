const $=id=>document.getElementById(id),ic=n=>'<i data-lucide="'+n+'"></i>',icons=()=>lucide.createIcons(),hairColors=['#252824','#55382c','#955735','#d99450','#f1ce86','#bebbaf','#d48288','#7376b0'],skins=['#ffdfba','#ffefd9','#f4c69e','#e1a066','#bf7a53','#995739','#703c2b','#503124'],shirts=[green,'#f6c849','#d96151','#5182b2','#9984cc','#f297a6','#f9f4dc','#354043'],bgs=['#e5f2e6','#fff','#fff1c9','#fddede','#d9eafa','#e7def9','#00ff00',''],moves=['Idle','Walk','Run','Wave','Jump','Dance','Talk']
let s={pixel:0,cups:green,hair:0,color:hairColors[0],skin:skins[0],shirt:green,action:0,face:0,outfit:0,head:false,phones:true,frog:false,glasses:0,side:false,travel:false,left:false,bg:bgs[0],shadow:true},past=[],future=[],tab=0,playing=true,t=0,z=1,repeat=true
let l=$('logo').getContext('2d');l.translate(60,65);l.scale(2,2);l.lineWidth=4;l.strokeStyle=ink;l.fillStyle=lime;let shape=new Path2D('M-25 3 Q-26 -5 -20 -10 C-22 -24 -5 -26 -3 -16 H4 C9 -27 23 -22 21 -9 Q36 19 0 18 Q-26 19 -25 3Z');l.fill(shape);l.stroke(shape);l.fillStyle=ink;for(let d of [-12,12]){l.beginPath();l.arc(d,-10,3,0,7);l.fill();l.fillStyle='#f39877';l.beginPath();l.ellipse(d*1.3,4,4,2.5,0,0,7);l.fill();l.fillStyle=ink}l.lineWidth=2.6;l.stroke(new Path2D('M-7 1 Q-4 6 0 2 Q4 6 7 1'))
moves.push('Music','Film')
function change(o){past.push(s);future=[];s={...s,...o};render()}
function palette(key,arr){return '<div class=palette>'+arr.map(x=>'<button title="'+(x||'Transparent')+'" class="dot '+(s[key]==x?'selected ':'')+(x?'':'transparent')+'" style="'+(x?'background:'+x:'')+'" onclick="pick(\''+key+'\',\''+x+'\')"></button>').join('')+'<label class="dot rain"><input aria-label="Custom color" type=color value="'+(s[key]||'#ffffff')+'" onchange="pick(\''+key+'\',this.value)"></label></div>'}
function pick(k,x){change(k=='cups'?{cups:x,phones:true}:{[k]:x});$('modal').close()}
function grid(key,items){return '<div class=grid>'+items.map((x,i)=>'<button title="'+x+'" class="tile '+(s[key]==i?'selected':'')+'" onclick="change({'+key+':'+i+'})"><canvas width=240 height=240></canvas>'+(key=='hair'?'':x)+(s[key]==i?'<span class=mark>'+ic('check')+'</span>':'')+'</button>').join('')+'</div>'}
function mode(i){t=0;change({head:i==1,side:i==2,action:i==2&&!s.side&&!s.action?1:s.action});run(true)}
$('styleChoice').onchange=e=>change({pixel:+e.target.value})
function render(){
$('styleChoice').value=s.pixel
let stage=$('stage'),res=s.pixel||1100
if(stage.width!=res)stage.width=stage.height=res
stage.classList.toggle('pixelated',!!s.pixel)

document.getElementById('scene').classList.toggle('moving',!!(s.side&&s.travel))
$('undo').disabled=!past.length;$('redo').disabled=!future.length
$('scene').style.backgroundColor=s.bg||'white';$('scene').classList.toggle('transparent',!s.bg);let chip=$('back').firstChild;chip.style.background=s.bg;chip.className=s.bg?'':'transparent'
$('modes').innerHTML=['Full body','Headshot','Side scroll'].map((x,i)=>'<button class="'+(i==(s.side?2:+s.head)?'on':'')+'" onclick="mode('+i+')">'+ic(['person-standing','scan-face','footprints'][i])+x+'</button>').join('')
$('direction').hidden=!s.side
$('direction').innerHTML=['Left','Right'].map((x,i)=>'<button class="'+(s.left==!i?'on':'')+'" onclick="change({left:'+!i+'})">'+x+'</button>').join('')+'<select aria-label="Side movement" onchange="change({travel:!!this.selectedIndex})"><option>In place</option><option '+(s.travel?'selected':'')+'>Across frame</option></select>'
$('actions').innerHTML=moves.map((x,i)=>'<button class="tile '+(s.action==i?'selected':'')+'" onclick="t=0;change({action:'+i+'});run(true)"><canvas width=180 height=180></canvas>'+x+'</button>').join('')
document.querySelectorAll('#actions canvas').forEach((el,i)=>draw(el.getContext('2d'),{...s,action:i,travel:false,bg:'',head:false},[0,.125,.085,.12,.25,.18,.06,.22,.46][i]))
document.querySelector('nav').innerHTML=['Hair','Face','Clothes','Extras'].map((x,i)=>'<button class="'+(tab==i?'chosen':'')+'" onclick="tab='+i+';render()">'+ic(['scissors','smile','shirt','headphones'][i])+x+'</button>').join('')
$('panel').innerHTML=[
'<h3>Hairstyle</h3>'+grid('hair',['Fluffy','Side sweep','Spiky','Bob','Crop','Long','Curtains','Bun','Puffs'])+'<h3>Hair color</h3>'+palette('color',hairColors),
'<h3>Emotion</h3>'+grid('face',['Smile','Joy','Surprise','Sad','Angry','Wink'])+'<h3>Skin tone</h3>'+palette('skin',skins),
'<h3>Outfit</h3>'+grid('outfit',['Hoodie','T-shirt','Shirt','Stripes','Overalls','Coder','Varsity','Jersey','Vest','Raincoat','Sailor','Puffer'])+'<h3>Clothing color</h3>'+palette('shirt',shirts)+'<h3>Shirt logo</h3><input hidden id=file type=file accept="image/png,image/jpeg,image/webp"><div class=row><button id=upload class=upload>'+ic('upload')+(s.logoImage?'Replace logo':'Upload logo')+'</button>'+(s.logoImage?'<button title="Remove logo" onclick="change({logoImage:null})">'+ic('trash-2')+'</button>':'')+'</div><p class=guide id=guide>PNG, JPG or WebP up to 5 MB and 4096 px per side. A square 512 × 512 transparent PNG with a simple, bold mark works best.</p>',
'<h3>Headphone color</h3>'+palette('cups',[green,'#252824','#ebe6d8','#f6c849','#d96151','#5182b2','#9984cc','#f297a6'])+'<h3>Spectacles</h3>'+grid('glasses',['None','Round','Square','Gold','Cat-eye','Shades'])+'<h3>Accessories</h3>'+['phones','frog','shadow'].map((x,i)=>'<label class=toggle>'+ic(['headphones','smile','circle-dashed'][i])+['Headphones','Frog buddy','Ground shadow'][i]+'<input type=checkbox '+(s[x]?'checked':'')+' onchange="change({'+x+':this.checked})"></label>').join('')][tab]
document.querySelectorAll('#panel canvas').forEach((el,i)=>draw(el.getContext('2d'),{...s,action:0,travel:false,phones:false,glasses:0,frog:false,head:false,bg:'',[['hair','face','outfit','glasses'][tab]]:i},0,['hair','face','clothes','extras'][tab]))
if(tab==2){
 $('upload').onclick=()=>$('file').click()
 $('file').onchange=uploadLogo
 if(s.logoImage){let preview=document.createElement('img');preview.className='previewLogo';preview.alt='Current logo';preview.src=s.logoImage.src;$('upload').before(preview)}
}
icons()}
async function uploadLogo(e){
 let file=e.target.files[0];if(!file)return
 e.target.value=''
 let guide=$('guide')
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5242880){guide.textContent='Choose a PNG, JPG or WebP file under 5 MB.';return}
 let url=URL.createObjectURL(file)
 try{
 let img=new Image();img.src=url;await img.decode()
 if(Math.max(img.naturalWidth,img.naturalHeight)>4096){guide.textContent='Please resize to 4096 px or less per side.';return}
 let el=document.createElement('canvas'),scale=Math.min(1,512/Math.max(img.width,img.height))
 el.width=Math.max(1,Math.round(img.width*scale));el.height=Math.max(1,Math.round(img.height*scale))
 el.getContext('2d').drawImage(img,0,0,el.width,el.height)
 let logoImage=new Image();logoImage.src=el.toDataURL();await logoImage.decode()
 change({logoImage,head:false})
 }catch{guide.textContent='Could not read that image. Try another PNG, JPG or WebP.'}finally{URL.revokeObjectURL(url)}
}
$('undo').onclick=()=>{future.push(s);s=past.pop();render()};$('redo').onclick=()=>{past.push(s);s=future.pop();render()}
$('edit').onclick=()=>$('name').select()
const rnd=n=>Math.floor(Math.random()*n)
$('random').onclick=()=>change({hair:rnd(9),face:rnd(6),outfit:rnd(12),shirt:shirts[rnd(8)],color:hairColors[rnd(8)],phones:!!rnd(2),frog:!!rnd(2),glasses:rnd(6)})
function run(x){playing=x;$('play').innerHTML=ic(x?'pause':'play');$('play').title=x?'Pause':'Play';icons();$('play').firstChild.style.fill='currentColor'}
$('play').onclick=()=>{if(t>=1)t=0;run(!playing)};$('seek').oninput=e=>{if(playing)run(false);t=e.target.value/1000}
$('loop').onclick=()=>{$('loop').classList.toggle('active',repeat=!repeat)}
for(let d of [-1,1])$(d==1?'plus':'minus').onclick=()=>{z=Math.min(2,Math.max(.5,z+d*.1));$('stage').style.transform='scale('+z+')';$('level').textContent=Math.round(z*100)+'%'}
const duration=()=>2/parseFloat($('speed').value)
let last=0
function tick(now){requestAnimationFrame(tick);if(now-last<32)return;if(playing)t+=Math.min(100,now-last)/1000/duration();last=now;if(t>=1&&playing){if(repeat)t%=1;else{t=1;run(false)}}$('seek').value=t*1000;$('clock').textContent=(t*duration()).toFixed(1)+'s / '+duration().toFixed(1)+'s';draw($('stage').getContext('2d'),{...s,bg:''},t)}
render();run(true);requestAnimationFrame(tick)
// Only the local API server provides preset storage. Static hosting stays session-only.
if (document.querySelector('meta[name=mini-presets]')) {
  const presets = '/api/v1/characters'
  import('./design.js').then(({describe,restore}) => {
    const button = document.createElement('button')
    button.title = 'Character presets'
    button.setAttribute('aria-label', button.title)
    button.innerHTML = ic('folder-open')
    $('undo').before(button)
    icons()
    button.onclick = async () => {
      openBox('Character presets', `<p>Save this design on this computer for local agents. Use a new ID for each version.</p>
        <label>Preset ID <input id="presetId" maxlength="48" placeholder="my-character"></label>
        <button class="primary" id="storeDesign">Save current design</button>
        <h3>Saved designs</h3><select id="designList"></select>
        <button id="loadDesign" class="primary" disabled>Load design</button><p role="status" id="presetStatus"></p>`)
      modal.onchange = null
      const status = $('presetStatus'), list = $('designList'), input = $('presetId')
      input.value = $('name').value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
      async function request(path='', options) {
        const res = await fetch(presets + path, options)
        const body = await res.json()
        if (!res.ok) throw Error(body.error)
        return body
      }
      async function refresh() {
        const {characters} = await request()
        list.replaceChildren(...characters.map(id => new Option(id,id)))
        $('loadDesign').disabled = !characters.length
      }
      $('storeDesign').onclick = async () => {
        try {
          const {id} = await request('', {method:'POST',headers:{'Content-Type':'application/json'},
            body:JSON.stringify({id:input.value,design:describe(s)})})
          await refresh()
          list.value = id
          status.textContent = `Saved. Agent character ID: ${id}`
        } catch (err) { status.textContent = err.message }
      }
      $('loadDesign').onclick = async () => {
        try {
          const {design} = await request('/'+encodeURIComponent(list.value))
          change(await restore(design))
          modal.close()
        } catch (err) { status.textContent = err.message }
      }
      refresh().catch(err => status.textContent = err.message)
    }
  }).catch(console.error)
}
const modal=$('modal')
const linkMcp = document.createElement('button')
linkMcp.id = 'linkMcp'
linkMcp.title = 'Link MCP'
linkMcp.setAttribute('aria-label', 'Link MCP')
linkMcp.setAttribute('aria-haspopup', 'dialog')
linkMcp.innerHTML = ic('link-2') + '<span>Link MCP</span>'
$('exportBtn').before(linkMcp)
icons()
linkMcp.onclick = () => {
  const setup = document.querySelector('meta[name=mini-presets]')?.content
  const config = setup && JSON.parse(decodeURIComponent(setup))
  modal.onchange = null
  openBox('Link MCP', `<div id="mcpSetup">
    <p>Let a trusted AI agent use saved characters and logos to render scenes from your script.</p>
    ${config ? `
      <h3>1. Add Mini Studio to your agent</h3>
      <p>Keep Mini Studio running. Add a local <b>stdio</b> server in your agent’s MCP settings.</p>
      <label for="mcpMode">Project location</label>
      <select id="mcpMode">
        <option value="auto">Auto-detect on this computer</option>
        <option value="relative">Relative to the agent’s working folder</option>
        <option value="custom">Enter my project folder</option>
      </select>
      <div id="mcpCustom" hidden>
        <label for="mcpFolder">Folder containing package.json</label>
        <input id="mcpFolder" type="text" autocomplete="off" spellcheck="false" placeholder="Paste the full folder path">
      </div>
      <p id="mcpHint"></p>
      <p>Merge this entry into your client’s <code>mcpServers</code> settings.</p>
    ` : `
      <h3>1. Start the local server</h3>
      <p>Install Node.js 24, then open a terminal in your copy of Mini Studio. Choose the folder containing <code>package.json</code> and <code>api</code>. Run these commands there:</p>
    `}
    <textarea id="mcpText" readonly spellcheck="false" rows="${config ? 9 : 3}" aria-label="${config ? 'MCP configuration' : 'Setup commands'}"></textarea>
    <button id="copyMcp" class="primary">${ic('copy')}Copy ${config ? 'configuration' : 'commands'}</button>
    <p id="mcpNotice" role="status"></p>
    ${config ? `
      <h3>2. Verify the connection</h3>
      <p>Reload your agent and ask it to call <code>list_characters</code>. You should see <code>default</code> and any saved IDs.</p>
      <h3>3. Try a scene</h3>
      <p>Use the folder button to save your design, then replace <code>default</code> with its ID.</p>
      <p class="example">“Use Mini Studio to render my default character waving happily for two seconds. Return a transparent GIF.”</p>
    ` : `
      <h3>2. Open the local editor</h3>
      <p>Keep the terminal open. Visit <a href="http://127.0.0.1:8787/" target="_blank" rel="noopener noreferrer">Mini Studio on this computer</a> and click <b>Link MCP</b> for your configuration. Unsaved designs stay in this tab.</p>
    `}
  </div>`)
  const text = $('mcpText'), notice = $('mcpNotice')
  if (config) {
    const mode = $('mcpMode'), folder = $('mcpFolder'), hint = $('mcpHint')
    function updateConfig() {
      const custom = mode.value === 'custom'
      $('mcpCustom').hidden = !custom
      notice.textContent = ''
      let settings = config
      if (mode.value === 'auto') {
        hint.textContent = 'Uses the running server’s Node executable and project folder. Reopen this page after moving the project and restarting the server.'
      } else if (mode.value === 'relative') {
        hint.textContent = 'Portable across machines. Start the agent’s MCP process in the folder containing package.json and api. Node must be on PATH.'
        settings = {...config, command:'node', args:['./api/mcp.ts']}
      } else {
        const path = folder.value.trim().replace(/^"(.*)"$/, '$1')
        const windows = /^(?:[A-Za-z]:[\\/]|\\\\[^\\]+\\[^\\]+)/.test(path)
        const valid = windows || path.startsWith('/')
        const separator = windows ? '\\' : '/'
        const root = path.replace(/[\\/]+$/, '')
        hint.textContent = valid
          ? 'Use the path visible to your agent. Node must be on PATH. The script name is added automatically.'
          : 'Enter a full Windows, macOS or Linux folder path. Use the path as your agent sees it.'
        settings = valid ? {...config, command:'node', args:[root + separator + 'api' + separator + 'mcp.ts']} : null
      }
      $('copyMcp').disabled = !settings
      text.value = settings ? JSON.stringify({mcpServers:{'mini-character-maker':settings}}, null, 2) : ''
    }
    mode.onchange = folder.oninput = updateConfig
    updateConfig()
  } else {
    text.value = 'npm ci\nnpx playwright install chromium\nnpm start'
  }
  $('copyMcp').onclick = async () => {
    try {
      await navigator.clipboard.writeText(text.value)
      notice.textContent = 'Copied to clipboard.'
    } catch {
      text.focus()
      text.select()
      notice.textContent = 'Copy the selected text with Ctrl+C or ⌘C.'
    }
  }
}
function openBox(title,html){modal.innerHTML='<div class=row><h2>'+title+'</h2><div class=sp></div><button title=Close onclick="modal.close()">'+ic('x')+'</button></div>'+html;icons();modal.showModal()}
$('back').onclick=()=>openBox('Background','<h3>Color or transparency</h3>'+palette('bg',bgs)+'<p>The preview grid is hidden in exports.</p>')
$('exportBtn').onclick=()=>openBox('Export animation','<h3>Format</h3><select id=fmt><option>Sprite sheet (PNG)</option><option>Animated GIF</option><option>MP4 video</option></select><h3>Frame size</h3><select id=size><option>256</option><option selected>512</option><option>768</option></select><h3>Frames per second</h3><select id=fps><option>8</option><option selected>12</option><option>24</option></select><p id=info></p><button class=primary id=save>Download</button>')||setup()
function setup(){
function info(){let n=Math.round(duration()*+$('fps').value),cols=Math.ceil(Math.sqrt(n)),i=$('fmt').selectedIndex;$('info').textContent=n+' frames · '+duration().toFixed(2)+'s · '+[cols+' columns × '+Math.ceil(n/cols)+' rows, left to right','Looping GIF','H.264 · '+(s.bg?'Solid background':'White background')][i]}
modal.onchange=info;info();$('save').onclick=save}
async function save(){
let btn=$('save'),i=$('fmt').selectedIndex,w=+$('size').value,fps=+$('fps').value,n=Math.round(duration()*fps),cols=Math.ceil(Math.sqrt(n)),cv=document.createElement('canvas'),sheet=document.createElement('canvas'),c=cv.getContext('2d',{willReadFrequently:true}),gif,lib,enc,blob,config=s
cv.width=cv.height=w;btn.disabled=true;modal.querySelectorAll('select').forEach(x=>x.disabled=true)
try{
if(!i){sheet.width=w*cols;sheet.height=w*Math.ceil(n/cols)}
if(i==1){lib=await import('./gif.mjs');gif=lib.GIFEncoder()}
if(i==2){if(!window.HME)await new Promise((ok,no)=>{let script=document.createElement('script');script.onload=ok;script.onerror=no;script.src='mp4.js';document.head.append(script)});enc=await HME.createH264MP4Encoder();Object.assign(enc,{width:w,height:w,frameRate:fps,quantizationParameter:16});enc.initialize()}
for(let j=0;j<n;j++){
if(!modal.open||!btn.isConnected)return
btn.textContent='Rendering '+(j+1)+' / '+n
draw(c,{...config,bg:config.bg||(i==2?'#ffffff':'')},j/n)
if(!i)sheet.getContext('2d').drawImage(cv,j%cols*w,Math.floor(j/cols)*w)
else{let data=c.getImageData(0,0,w,w).data
if(i==2)enc.addFrameRgba(data)
else{let palette=lib.quantize(data,255),ids=lib.applyPalette(data,palette),index=palette.length;palette.push([0,0,0]);for(let p=0;p<ids.length;p++)if(data[p*4+3]<128)ids[p]=index;gif.writeFrame(ids,w,w,{palette,delay:1000/fps,transparent:!config.bg,transparentIndex:index,dispose:2})}}
await new Promise(ok=>setTimeout(ok,1))}
if(!i)blob=await new Promise(ok=>sheet.toBlob(ok))
if(i==1){gif.finish();blob=new Blob([gif.bytes()],{type:'image/gif'})}
if(enc){enc.finalize();blob=new Blob([enc.FS.readFile(enc.outputFilename)],{type:'video/mp4'})}
let link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=($('name').value||'Mini')+'-'+moves[config.action]+(config.side?(config.left?'-left':'-right'):'')+['.png','.gif','.mp4'][i];link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000);modal.close()
}catch(err){console.error(err);btn.textContent='Retry download';btn.disabled=false;modal.querySelectorAll('select').forEach(x=>x.disabled=false);$('info').textContent='Export failed. Try a smaller frame size. '+err.message}finally{enc?.delete()}}
