/* All brush marks are geometry: no raster assets, filters or network dependencies. */
const SVG_NS='http://www.w3.org/2000/svg';
const BRUSH_PROFILES={
 HEIST:{rough:.26,pressure:.19,grain:.10,taper:.20,cap:'ragged',strand:0},
 GRINDHOUSE:{rough:.20,pressure:.15,grain:.37,taper:.08,cap:'flat',strand:.08},
 BLOCKBUSTER:{rough:.30,pressure:.08,grain:.14,taper:.03,cap:'flat',strand:.05},
 BIOPIC:{rough:.018,pressure:.25,grain:0,taper:.65,cap:'round',strand:0},
 HARDBOILED:{rough:.13,pressure:.12,grain:.76,taper:.14,cap:'ragged',strand:0},
 NEW_WAVE:{rough:.16,pressure:.13,grain:.10,taper:.34,cap:'bristle',strand:.70},
 EPIC:{rough:.23,pressure:.30,grain:.26,taper:.42,cap:'ragged',strand:.18},
 SCREWBALL:{rough:.055,pressure:.12,grain:0,taper:.03,cap:'round',strand:0,hollow:.56},
 NOIR:{rough:.20,pressure:.12,grain:.44,taper:.12,cap:'flat',strand:.46},
 PROPAGANDA:{rough:.035,pressure:.06,grain:.03,taper:.01,cap:'flat',strand:0},
 MELODRAMA:{rough:.025,pressure:.045,grain:0,taper:.04,cap:'round',strand:0},
 VERITE:{rough:.145,pressure:.20,grain:.95,taper:.4,cap:'ragged',strand:.37}
};
let probeRoot;
function probePath(d){
 if(!probeRoot){probeRoot=document.createElementNS(SVG_NS,'svg');probeRoot.setAttribute('class','svg-measurer');probeRoot.setAttribute('aria-hidden','true');probeRoot.setAttribute('width','1');probeRoot.setAttribute('height','1');document.body.append(probeRoot);}
 const path=document.createElementNS(SVG_NS,'path');path.setAttribute('d',d);probeRoot.append(path);return path;
}
const pDist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const mix=(a,b,t)=>a+(b-a)*t;
const coord=v=>Math.round(v*1000)/1000;
const TAU=Math.PI*2;
function point(x,y){return {x,y}}
function unit(x,y){const l=Math.hypot(x,y)||1;return point(x/l,y/l)}
function signedArea(pts){let a=0;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];a+=p.x*q.y-q.x*p.y}return a/2}
function orient(pts,positive){return (signedArea(pts)>=0)===positive?pts:[...pts].reverse()}
function polygon(pts){return pts.length?'M'+pts.map(p=>coord(p.x)+' '+coord(p.y)).join('L')+'Z':''}
function interpolateSample(samples,t){const j=t*(samples.length-1),k=Math.min(samples.length-2,Math.floor(j)),a=samples[k],b=samples[k+1],f=j-k;
 const u=unit(mix(a.tx,b.tx,f),mix(a.ty,b.ty,f));return {x:mix(a.x,b.x,f),y:mix(a.y,b.y,f),tx:u.x,ty:u.y,nx:-u.y,ny:u.x,r:mix(a.r,b.r,f)}
}
function makeTexture(raw){
 const cfg=validate(raw);if(cfg.mode==='line')return makeLine(cfg);
 const profile=BRUSH_PROFILES[cfg.brush],rand=seeded(((cfg.seed||11717)^Math.imul(BRUSHES.indexOf(cfg.brush)+3,0x9E3779B1))>>>0);
 const parts=shapePath(cfg).trim().split(/(?=M\s)/).map(s=>s.trim()).filter(Boolean),paths=parts.map(probePath);
 try{
 const bb=paths.map(p=>p.getBBox()),x0=Math.min(...bb.map(b=>b.x)),y0=Math.min(...bb.map(b=>b.y)),x1=Math.max(...bb.map(b=>b.x+b.width)),y1=Math.max(...bb.map(b=>b.y+b.height));
 const w=Math.max(.001,x1-x0),h=Math.max(.001,y1-y0);let sx=cfg.size/Math.max(w,h),sy=sx;
 if(cfg.aspect==='wide'){sx=cfg.size/w;sy=cfg.size*.42/h}
 if(cfg.aspect==='tall'){sx=cfg.size*.42/w;sy=cfg.size/h}
 if(cfg.aspect==='square'){sx=cfg.size/w;sy=cfg.size/h}
 const theta=-cfg.rotation*Math.PI/180,cs=Math.cos(theta),sn=Math.sin(theta);
 const map=p=>{let x=(p.x-(x0+x1)/2)*sx,y=(p.y-(y0+y1)/2)*sy;return {x:x*cs-y*sn,y:x*sn+y*cs}};
 const elements=[],all=[];const add=(outer,holes=[],opacity=1)=>{if(outer.length<3)return;all.push(...outer);elements.push({outer,holes,opacity});};
 for(let pi=0;pi<paths.length;pi++){
 const path=paths[pi],length=path.getTotalLength(),closed=/[zZ]$/.test(parts[pi]);
 if(!(length>0))continue;
 const lenGuess=length*Math.sqrt((sx*sx+sy*sy)/2),step=Math.max(.8,Math.min(4.5,cfg.weight*.16)),count=Math.max(16,Math.min(900,Math.ceil(lenGuess/step)));
 const coords=Array.from({length:count+1},(_,i)=>map(path.getPointAtLength(length*i/count)));
 const realLength=coords.reduce((v,p,i)=>i?v+pDist(p,coords[i-1]):0,0);
 const f1=rand()*TAU,f2=rand()*TAU,rough=(.65+cfg.intensity*.0064)*profile.rough;
 let speed=0;
 const samples=coords.map((p,i)=>{
 const prev=coords[i===0?(closed?count-1:0):i-1],next=coords[i===count?(closed?1:count):i+1];
 const dir=unit(next.x-prev.x,next.y-prev.y);
 if(i)speed+=pDist(p,coords[i-1]);const t=realLength?speed/realLength:0;
 const pressure=1+profile.pressure*(.65*Math.sin(t*TAU*1.5+f1)+.35*Math.cos(t*TAU*3.1+f2));
 const taper=closed?1:1-profile.taper*Math.max(0,1-Math.min(t,1-t)/.16);
 const r=cfg.weight*.5*pressure*taper;
 const noise=rough*(.4*Math.sin(speed/Math.max(1,cfg.weight*.105)+f2)+.6*(rand()*2-1));
 const other=rough*(.42*Math.cos(speed/Math.max(1,cfg.weight*.10)+f1)+.58*(rand()*2-1));
 return {...p,tx:dir.x,ty:dir.y,nx:-dir.y,ny:dir.x,r,ra:r*Math.max(.35,1+noise),rb:r*Math.max(.35,1+other)}
 });
 if(closed){samples[count]={...samples[0]};}
 const offset=(p,k)=>point(p.x+p.nx*k,p.y+p.ny*k);
 const left=samples.map(p=>offset(p,p.ra)),right=samples.map(p=>offset(p,-p.rb));
 function cap(p,end){
   if(profile.cap==='flat')return [];
   const a=[];const factor=profile.cap==='round'?1:profile.cap==='bristle'?.52:.83;
   for(let j=1;j<12;j++){const ang=Math.PI*j/12,irreg=profile.cap==='round'?1:1+rough*(rand()-.5)*1.6;
   const tangent=Math.sin(ang)*p.r*factor*irreg*(end?1:-1),norm=Math.cos(ang)*p.r*irreg*(end?1:-1);
   a.push(point(p.x+p.tx*tangent+p.nx*norm,p.y+p.ty*tangent+p.ny*norm));}return a;
 }
 const body=closed?[...left.slice(0,-1),left[0],...right.slice(0,-1).reverse(),right[count-1]]:[...left,...cap(samples[count],true),...right.slice().reverse(),...cap(samples[0],false)];
 const holes=[];
 if(profile.hollow){
 // The interior is an outlined ribbon, with gently rounded closed ends.
 const centerline=samples.slice(closed?0:Math.min(count-1,Math.max(1,Math.round(count*cfg.weight/Math.max(realLength,1)*.34))),closed?count:Math.max(2,count-Math.round(count*cfg.weight/Math.max(realLength,1)*.34))+1);
 if(centerline.length>4){holes.push([...centerline.map(p=>offset(p,p.r*profile.hollow)),...centerline.slice().reverse().map(p=>offset(p,-p.r*profile.hollow))]);}
 }
 const grains=Math.min(340,Math.round(profile.grain*realLength*cfg.weight/Math.max(7,cfg.weight*.42)));
 for(let j=0;j<grains;j++){
 const t=.015+rand()*.97,p=interpolateSample(samples,t),across=(rand()*2-1)*p.r*.73;
 const cx=p.x+p.nx*across,cy=p.y+p.ny*across;
 const along=Math.max(.22,cfg.weight*(.025+rand()*.075))*(profile.strand>.25?1.7:1),ac=Math.max(.13,cfg.weight*(.012+rand()*.032));
 const poly=[];for(let k=0;k<6;k++){const a=TAU*k/6,r=.65+rand()*.65;poly.push(point(cx+(Math.cos(a)*p.tx*along+Math.sin(a)*p.nx*ac)*r,cy+(Math.cos(a)*p.ty*along+Math.sin(a)*p.ny*ac)*r))}
 holes.push(poly);
 }
 const streaks=Math.min(100,Math.round(profile.strand*realLength/Math.max(1.7,cfg.weight*.28)));
 for(let j=0;j<streaks;j++){
 const a=.02+rand()*.9,b=Math.min(.99,a+(.013+rand()*.11)*Math.min(1,cfg.weight*12/Math.max(1,realLength))),side=(rand()-.5)*1.36,width=.012+rand()*.028;
 const n=Math.max(4,Math.min(24,Math.round((b-a)*count))),ss=Array.from({length:n},(_,i)=>interpolateSample(samples,mix(a,b,i/(n-1))));
 holes.push([...ss.map(p=>offset(p,p.r*(side+width))),...ss.slice().reverse().map(p=>offset(p,p.r*(side-width)))]);
 }
 add(body,holes);
 // A few detached, vector-only bristles at the edges of dry brushes.
 const flecks=Math.min(120,Math.round((profile.rough*profile.grain+profile.strand*.13)*realLength/Math.max(1.5,cfg.weight*.38)));
 for(let j=0;j<flecks;j++){
 const p=interpolateSample(samples,.04+rand()*.92),side=rand()<.5?-1:1,r=.88+rand()*.27,cx=p.x+p.nx*p.r*r*side,cy=p.y+p.ny*p.r*r*side,a=cfg.weight*(.025+rand()*.105),b=cfg.weight*(.009+rand()*.035);
 const poly=[];for(let k=0;k<5;k++){const ang=TAU*k/5;poly.push(point(cx+Math.cos(ang)*p.tx*a+Math.sin(ang)*p.nx*b,cy+Math.cos(ang)*p.ty*a+Math.sin(ang)*p.ny*b));}add(poly);
 }
 }
 if(!elements.length)throw Error('Не удалось построить контур.');
 let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(const p of all){minX=Math.min(minX,p.x);minY=Math.min(minY,p.y);maxX=Math.max(maxX,p.x);maxY=Math.max(maxY,p.y)}
 const pad=1,ww=Math.max(1,Math.ceil(maxX-minX+pad*2)),hh=Math.max(1,Math.ceil(maxY-minY+pad*2)),dx=pad-minX,dy=pad-minY;
 const shift=pts=>pts.map(p=>point(p.x+dx,p.y+dy)),name=PRESETS.find(p=>p.id===cfg.preset).label;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+ww+'" height="'+hh+'" viewBox="0 0 '+ww+' '+hh+'"><title>'+name+' · '+cfg.brush+'</title><g fill="#'+cfg.color+'" fill-rule="nonzero">'+elements.map(e=>'<path d="'+polygon(shift(orient(e.outer,true)))+e.holes.map(h=>polygon(shift(orient(h,false)))).join('')+'"/>').join('')+'</g></svg>';
 return {svg,width:ww,height:hh,config:cfg};
 }finally{paths.forEach(p=>p.remove())}
}
// Preserve the original Bézier geometry and bake transforms into the coordinates.
function makeLine(cfg){
 const parts=shapePath(cfg).trim().split(/(?=M\s)/).map(s=>s.trim()).filter(Boolean);
 const paths=parts.map(probePath), transformed=[];
 const bounds=nodes=>{const b=nodes.map(p=>p.getBBox());return {x0:Math.min(...b.map(r=>r.x)),y0:Math.min(...b.map(r=>r.y)),x1:Math.max(...b.map(r=>r.x+r.width)),y1:Math.max(...b.map(r=>r.y+r.height))}};
 const mapPath=(d,fn)=>d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g,(_,x,y)=>fn(+x,+y).map(coord).join(' '));
 try{
 const {x0,y0,x1,y1}=bounds(paths),w=Math.max(.001,x1-x0),h=Math.max(.001,y1-y0);
 let sx=cfg.size/Math.max(w,h),sy=sx;
 if(cfg.aspect==='wide'){sx=cfg.size/w;sy=cfg.size*.42/h}
 if(cfg.aspect==='tall'){sx=cfg.size*.42/w;sy=cfg.size/h}
 if(cfg.aspect==='square'){sx=cfg.size/w;sy=cfg.size/h}
 const t=-cfg.rotation*Math.PI/180,cs=Math.cos(t),sn=Math.sin(t);
 const data=parts.map(d=>mapPath(d,(px,py)=>{const x=(px-(x0+x1)/2)*sx,y=(py-(y0+y1)/2)*sy;return [x*cs-y*sn,x*sn+y*cs]}));
 for(const d of data)transformed.push(probePath(d));
 const b=bounds(transformed),pad=cfg.weight/2+1,ww=Math.max(1,Math.ceil(b.x1-b.x0+pad*2)),hh=Math.max(1,Math.ceil(b.y1-b.y0+pad*2));
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+ww+'" height="'+hh+'" viewBox="0 0 '+ww+' '+hh+'">'+data.map(d=>'<path d="'+mapPath(d,(x,y)=>[x-b.x0+pad,y-b.y0+pad])+'" fill="none" stroke="#'+cfg.color+'" stroke-width="'+cfg.weight+'" stroke-linecap="round" stroke-linejoin="round"/>').join('')+'</svg>';
 return {svg,width:ww,height:hh,config:cfg};
 }finally{paths.concat(transformed).forEach(p=>p.remove())}
}
function svgData(svg){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
