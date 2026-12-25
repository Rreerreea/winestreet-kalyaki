'use strict';
const $=id=>document.getElementById(id);
const PRESETS_UI=PRESETS.map(p=>({...p,group:GESTURES.has(p.id)?'gestures':'symbols'}));
const defaultConfig=()=>validate({preset:'swash',brush:'HEIST',color:'6541BA',size:260,weight:22,seed:0,aspect:'original',rotation:0,flip:false,intensity:55});
const STORAGE='winestreet-kalyaki-web-2.1';
let cfg=defaultConfig(),group='gestures',palette='violet',background=null,art=null,gallery=[],selected=0,statusTimer,frameRequest=0,lastPaintKey='';
const limits={size:[64,260,1600],weight:[3,22,140]};
const gestureOrder=['swash','wave','spiral','burst','arc','arrow','ribbon','asterisk','check','wild'];
function toSlider(id,value){const [lo,mid,hi]=limits[id];return Math.round(value<=mid?320*(value-lo)/(mid-lo):320+680*(value-mid)/(hi-mid))}
function fromSlider(id){const [lo,mid,hi]=limits[id],t=Number($(id).value);return Math.round(t<=320?lo+(mid-lo)*t/320:mid+(hi-mid)*(t-320)/680)}
function readPrefs(){
 try{const p=JSON.parse(localStorage.getItem(STORAGE));if(p?.config){cfg=validate(p.config);palette=PALETTES.some(x=>x.id===p.palette)?p.palette:'violet';group=['symbols','gestures'].includes(p.group)?p.group:PRESETS_UI.find(x=>x.id===cfg.preset).group;background=Number.isInteger(p.background)?Math.max(0,Math.min(3,p.background)):null;}}catch{}
}
function savePrefs(){try{localStorage.setItem(STORAGE,JSON.stringify({config:cfg,palette,group,background}));}catch{}}
function status(s,error=false){clearTimeout(statusTimer);$('status').textContent=s;$('status').classList.toggle('error',error);if(s&&!error)statusTimer=setTimeout(()=>{$('status').textContent=''},4000)}
function bgOptions(){return palette==='violet'?['#F4E7D2','#AD8DF0','#FFFFFF','#211A26']:['#FBDAD5','#F47CB7','#FFFFFF','#211A26']}
function bgIndex(){if(background!==null)return background;const c=[0,2,4].map(i=>parseInt(cfg.color.slice(i,i+2),16)/255);return (.2126*c[0]+.7152*c[1]+.0722*c[2])>.72?3:0}
function updateBg(){const i=bgIndex();$('preview').style.background=bgOptions()[i];$('preview').classList.toggle('dark',i===3)}
function setColor(h){h=h.replace(/^#/,'').toUpperCase();if(!/^[A-F0-9]{6}$/.test(h))return;cfg.color=h;background=null;renderColors();updateBg();renderSoon()}
function renderColors(){
 $('palette').value=palette;const box=$('swatches');box.replaceChildren();
 for(const h of PALETTES.find(p=>p.id===palette).colors){const b=document.createElement('button');b.type='button';b.className='swatch'+(h===cfg.color?' active':'');b.style.setProperty('--swatch','#'+h);b.setAttribute('aria-label','Цвет #'+h);b.setAttribute('aria-pressed',String(h===cfg.color));b.title='#'+h;b.onclick=()=>setColor(h);box.append(b)}
 $('custom').value='#'+cfg.color;$('hex').value='#'+cfg.color;$('hex').removeAttribute('aria-invalid')
}
function drawTiles(){
 const box=$('presets');box.replaceChildren();let list=PRESETS_UI.filter(p=>p.group===group);
 if(group==='gestures')list.sort((a,b)=>gestureOrder.indexOf(a.id)-gestureOrder.indexOf(b.id));
 for(const p of list){const b=document.createElement('button');b.type='button';b.className='tile';b.dataset.id=p.id;b.setAttribute('aria-label',p.label);b.setAttribute('aria-pressed',String(p.id===cfg.preset));
 const s=document.createElementNS(SVG_NS,'svg');s.setAttribute('viewBox','-7 -7 114 114');s.setAttribute('aria-hidden','true');const path=document.createElementNS(SVG_NS,'path');path.setAttribute('d',p.path);s.append(path);const span=document.createElement('span');span.textContent=p.label;b.append(s,span);b.onclick=()=>{cfg.preset=p.id;cfg.seed=0;drawTiles();renderSoon()};box.append(b)}
 document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===group)))
}
function updateLabels(){
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===cfg.mode)));$('brush').disabled=cfg.mode==='line';
 for(const id of ['size','weight'])$(id+'V').textContent=cfg[id]+' px';
 $('rotationV').textContent=cfg.rotation+'°';$('intensityV').textContent=cfg.intensity+'%';
 for(const id of ['size','weight','rotation','intensity']){const a=$(id);a.style.setProperty('--fill',((+a.value- +a.min)/(+a.max- +a.min)*100)+'%')}
 $('flip').classList.toggle('active',cfg.flip);$('flip').setAttribute('aria-pressed',String(cfg.flip));
 document.querySelectorAll('[data-degree]').forEach(b=>b.classList.toggle('active',+b.dataset.degree===cfg.rotation))
}
function syncConfig(){
 $('brush').value=cfg.brush;$('aspect').value=cfg.aspect;$('size').value=toSlider('size',cfg.size);$('weight').value=toSlider('weight',cfg.weight);$('rotation').value=cfg.rotation;$('intensity').value=cfg.intensity;
 updateLabels();drawTiles();renderColors();updateBg();
}
function clearGallery(){gallery=[];selected=0;$('gallery').replaceChildren();$('gallery').hidden=true;$('enlarge').hidden=true;$('preview').classList.remove('gallery-mode');$('preview-count').textContent='01 / 01';$('stage-label').textContent='Прозрачный SVG'}
function showArt(v){art=v;const img=new Image();img.src=svgData(v.svg);img.alt='Предпросмотр: '+PRESETS.find(p=>p.id===cfg.preset).label;$('art').replaceChildren(img);$('download').disabled=false;$('copy').disabled=false}
function renderSoon(){
 clearGallery();updateLabels();savePrefs();lastPaintKey='';
 $('download').disabled=true;$('copy').disabled=true;
 cancelAnimationFrame(frameRequest);frameRequest=requestAnimationFrame(()=>{try{const v=makeTexture(cfg);lastPaintKey=JSON.stringify(cfg);showArt(v)}catch(e){status(e.message,true)}});
}
function randomCfg(base){const list=PRESETS_UI.filter(p=>p.group===group);const preset=group==='gestures'&&Math.random()<.48?'wild':list[Math.floor(Math.random()*list.length)].id;return validate({...base,preset,seed:1+Math.floor(Math.random()*2147483646)})}
function pickGallery(i){
 selected=i;const r=gallery[i];cfg=validate(r.config);group=PRESETS_UI.find(p=>p.id===cfg.preset).group;syncConfig();showArt(r);
 $('preview-count').textContent=String(i+1).padStart(2,'0')+' / 03';$('gallery').querySelectorAll('button').forEach((b,j)=>{b.classList.toggle('selected',j===i);b.setAttribute('aria-pressed',String(j===i))});
 lastPaintKey=JSON.stringify(cfg);savePrefs();
}
function showVariants(){
 cancelAnimationFrame(frameRequest);clearGallery();
 try{gallery=Array.from({length:3},()=>makeTexture(randomCfg(cfg)));$('gallery').hidden=false;$('enlarge').hidden=false;$('preview').classList.add('gallery-mode');$('stage-label').textContent='Выберите вариант';
 gallery.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='gallery-tile';b.setAttribute('aria-label','Вариант '+(i+1));const img=new Image();img.src=svgData(v.svg);img.alt='';const span=document.createElement('span');span.textContent='№ '+(i+1);b.append(img,span);b.onclick=()=>pickGallery(i);$('gallery').append(b)});pickGallery(0);}catch(e){status(e.message,true);renderSoon()}
}
function currentArt(){if(!art||lastPaintKey!==JSON.stringify(cfg)){cancelAnimationFrame(frameRequest);art=makeTexture(cfg);lastPaintKey=JSON.stringify(cfg);showArt(art)}return art}
function filename(v){return 'winestreet-'+v.config.preset+'-'+(v.config.mode==='line'?'line':v.config.brush.toLowerCase().replace(/_/g,'-'))+'-'+v.config.color.toLowerCase()+(v.config.seed?'-'+v.config.seed:'')+'.svg'}
function downloadSvg(){try{const v=currentArt(),blob=new Blob([v.svg],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename(v);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);status('SVG скачан: '+v.width+' × '+v.height+' px')}catch(e){status(e.message,true)}}
async function copySvg(){try{const s=currentArt().svg;if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(s);else{const t=document.createElement('textarea');t.value=s;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('Буфер обмена недоступен. Используйте скачивание.')}status('Код SVG скопирован')}catch(e){status(e.message,true)}}
$('brush').replaceChildren(...BRUSHES.map(b=>new Option(BRUSH_LABELS[b],b)));
$('palette').replaceChildren(...PALETTES.map(p=>new Option(p.label,p.id)));
document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{group=b.dataset.group;drawTiles();savePrefs()});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{cfg.mode=b.dataset.mode;renderSoon()});
document.querySelectorAll('[data-degree]').forEach(b=>b.onclick=()=>{cfg.rotation=+b.dataset.degree;$('rotation').value=cfg.rotation;renderSoon()});
$('brush').onchange=()=>{cfg.brush=$('brush').value;renderSoon()};
$('aspect').onchange=()=>{cfg.aspect=$('aspect').value;renderSoon()};
for(const id of ['size','weight'])$(id).oninput=()=>{cfg[id]=fromSlider(id);renderSoon()};
for(const id of ['rotation','intensity'])$(id).oninput=()=>{cfg[id]=+$(id).value;renderSoon()};
$('palette').onchange=()=>{palette=$('palette').value;setColor(palette==='violet'?'6541BA':'E6529E')};
$('custom').oninput=()=>setColor($('custom').value);
$('hex').oninput=()=>{const h=$('hex').value.replace(/^#/,'');$('hex').setAttribute('aria-invalid',String(!/^[0-9a-f]{6}$/i.test(h)));if(/^[0-9a-f]{6}$/i.test(h))setColor(h)};
$('hex').onblur=()=>{$('hex').value='#'+cfg.color;$('hex').removeAttribute('aria-invalid')};
$('hex').onkeydown=e=>{if(e.key==='Enter')$('hex').blur()};
$('flip').onclick=()=>{cfg.flip=!cfg.flip;renderSoon()};
$('bg').onclick=()=>{background=(bgIndex()+1)%4;updateBg();savePrefs()};
$('random').onclick=()=>{cfg=randomCfg(cfg);group=PRESETS_UI.find(p=>p.id===cfg.preset).group;syncConfig();renderSoon()};
$('variants').onclick=showVariants;
$('enlarge').onclick=()=>{clearGallery();showArt(art)};
$('reset').onclick=()=>{cfg=defaultConfig();group='gestures';palette='violet';background=null;syncConfig();renderSoon();status('Настройки сброшены')};
$('download').onclick=downloadSvg;$('copy').onclick=copySvg;
document.addEventListener('keydown',e=>{if(e.target.closest('input,select,button,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key.toLowerCase()==='r'){e.preventDefault();$('random').click()}else if(e.key==='Enter'){e.preventDefault();downloadSvg()}});
readPrefs();syncConfig();renderSoon();
