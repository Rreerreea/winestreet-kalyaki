const PRESETS=[
 {id:'swash',label:'Росчерк',path:'M 4 82 C 20 75 26 54 42 34 C 54 20 64 24 57 54 C 50 89 68 84 78 63 L 73 91 L 97 37'},
 {id:'wave',label:'Волна',path:'M 4 67 C 14 17 25 18 36 52 C 48 90 58 90 69 50 C 79 13 89 16 98 46'},
 {id:'spiral',label:'Спираль',path:'M 53 52 C 56 38 42 35 35 47 C 23 66 46 82 67 69 C 91 51 70 17 44 19 C 12 20 5 63 25 84 C 53 111 94 83 96 47'},
 {id:'spark',label:'Звезда',path:'M 48 4 L 60 35 L 94 29 L 69 53 L 82 89 L 49 69 L 21 94 L 29 56 L 3 34 L 37 35 Z'},
 {id:'burst',label:'Разлёт',path:'M 49 91 C 48 68 54 42 70 7 M 48 92 C 65 71 78 57 97 48 M 49 90 C 34 67 22 50 5 43 M 48 90 C 33 81 19 77 7 80'},
 {id:'sun',label:'Солнце',path:'M 66 67 C 47 82 22 63 27 43 C 30 23 52 18 67 30 C 84 44 79 58 66 67 Z M 50 3 L 52 17 M 81 12 L 73 24 M 97 43 L 83 46 M 86 76 L 76 65 M 53 95 L 55 78 M 14 80 L 26 67 M 2 45 L 18 45 M 14 10 L 29 26'},
 {id:'house',label:'Домик',path:'M 8 93 L 10 44 L 51 8 L 91 43 L 94 94 L 8 93 M 42 92 L 41 70 L 57 70 L 58 92'},
 {id:'bottle',label:'Бутылка',path:'M 41 6 L 59 6 L 59 28 C 59 33 72 38 73 51 L 76 93 L 23 93 L 25 51 C 26 38 41 32 41 28 Z M 26 60 L 74 60 M 27 76 L 73 76'},
 {id:'heart',label:'Сердце',path:'M 49 89 C 24 68 1 47 10 26 C 19 7 41 12 51 30 C 63 10 87 8 93 29 C 102 50 75 72 49 89 Z'},
 {id:'bolt',label:'Молния',path:'M 53 3 L 13 56 L 46 51 L 33 97 L 90 39 L 57 44 Z'},
 {id:'arc',label:'Дуга',path:'M 4 65 C 18 17 44 15 62 25 C 85 38 91 61 96 81 M 9 82 C 31 63 57 60 85 67'},
 {id:'arrow',label:'Стрелка',path:'M 5 76 C 24 30 60 48 88 36 M 60 12 L 94 35 L 74 65'},
 {id:'ribbon',label:'Лента',path:'M 6 80 C 38 13 82 10 81 41 C 80 74 31 82 33 48 C 35 18 63 30 92 85'},
 {id:'asterisk',label:'Искра',path:'M 50 4 L 51 96 M 6 19 L 93 82 M 94 18 L 7 84'},
 {id:'grape',label:'Виноград',path:'M 49 18 C 38 8 32 18 35 28 C 38 35 55 34 59 25 C 62 18 56 9 49 18 M 28 37 C 15 24 9 40 16 50 C 24 59 39 54 40 45 C 40 38 34 33 28 37 M 66 38 C 57 26 43 35 46 47 C 48 59 68 60 74 48 C 76 43 73 36 66 38 M 46 62 C 34 52 26 62 28 73 C 32 84 49 86 55 76 C 59 68 52 60 46 62 M 50 15 C 50 5 67 1 80 7'},
 {id:'glass',label:'Бокал',path:'M 25 6 L 77 6 C 81 34 69 52 51 55 C 34 53 23 34 25 6 Z M 51 55 L 51 88 M 29 91 L 73 91 M 29 28 C 42 23 63 36 75 29'},
 {id:'crown',label:'Корона',path:'M 6 20 L 29 47 L 49 12 L 71 47 L 94 19 L 86 76 L 15 77 Z M 16 89 L 86 89'},
 {id:'check',label:'Галочка',path:'M 10 49 C 23 57 31 69 41 80 C 56 54 73 29 94 10'},
 {id:'flower',label:'Цветок',path:'M 50 48 C 20 32 25 6 46 14 C 56 17 60 29 56 40 C 77 12 94 37 79 52 C 72 60 61 56 56 53 C 86 71 67 94 52 77 C 45 69 50 61 48 55 C 33 86 12 75 19 56 C 25 43 38 45 50 48 Z M 46 51 L 52 52'},
 {id:'wild',label:'Каляка',path:'M 5 74 C 21 18 34 9 43 48 C 57 98 18 98 28 51 C 40 14 75 19 82 53 C 90 92 61 92 64 55 C 67 29 85 21 96 39'}
];
const BRUSHES=['HEIST','GRINDHOUSE','BLOCKBUSTER','BIOPIC','HARDBOILED','NEW_WAVE','EPIC','SCREWBALL','NOIR','PROPAGANDA','MELODRAMA','VERITE'];
const BRUSH_LABELS={HEIST:'Heist · рваный',GRINDHOUSE:'Grindhouse · густой',BLOCKBUSTER:'Blockbuster · сухой край',BIOPIC:'Biopic · плавный',HARDBOILED:'Hardboiled · зернистый',NEW_WAVE:'New Wave · щетина',EPIC:'Epic · текстурный',SCREWBALL:'Screwball · контурный',NOIR:'Noir · потёртый',PROPAGANDA:'Propaganda · плакатный',MELODRAMA:'Melodrama · маркер',VERITE:'Verité · карандаш'};
const PALETTES=[
 {id:'violet',label:'Бежевый / фиолетовый',colors:['F4E7D2','E9D1B4','DACAF2','AD8DF0','6541BA','8555D2','FFF0CF']},
 {id:'reference',label:'Цвета референса',colors:['F47CB7','FCBB84','FBDAD5','FFE6A5','E6529E','EC70B2','2A2425']}
];
function seeded(n){let t=(n>>>0)||1;return()=>{t=(Math.imul(t,1664525)+1013904223)>>>0;return t/4294967296}}
function clamp(n,lo,hi,fallback){n=Number(n);return Number.isFinite(n)?Math.min(hi,Math.max(lo,n)):fallback}
const GESTURES=new Set(['swash','wave','spiral','burst','arc','arrow','ribbon','asterisk','wild','check']);
function validate(input){
 const i=input||{};
 const preset=PRESETS.some(p=>p.id===i.preset)?i.preset:'swash';
 const brush=BRUSHES.includes(i.brush)?i.brush:'HEIST';
 const color=/^[0-9a-f]{6}$/i.test(String(i.color))?String(i.color).toUpperCase():'6541BA';
 const placement=['canvas','behind','above'].includes(i.placement)?i.placement:(i.place===true?'behind':'canvas');
 const aspect=['original','wide','tall','square'].includes(i.aspect)?i.aspect:'original';
 return {preset,brush,color,mode:i.mode==='line'?'line':'texture',size:Math.round(clamp(i.size,64,1600,260)),weight:Math.round(clamp(i.weight,3,140,22)),seed:Math.round(clamp(i.seed,0,2147483647,0)),placement,aspect,rotation:Math.round(clamp(i.rotation,-180,180,0)),flip:i.flip===true,intensity:Math.round(clamp(i.intensity,0,100,55)),anchor:['center','top-left','top-right','bottom-left','bottom-right'].includes(i.anchor)?i.anchor:'center'};
}
function num(v){return (+v).toFixed(2)}
function randomGesture(cfg,rand){
 // Four distinct drawing grammars. Curves remain short, editable Figma vectors.
 const family=Math.floor(rand()*5),strength=.55+cfg.intensity/100*.7;
 if(family===0){
   const count=5+Math.floor(rand()*5),pts=[];
   for(let j=0;j<count;j++)pts.push([4+j*92/(count-1),50+(rand()-.5)*86*strength]);
   let d='M '+pts[0].map(num).join(' ');
   for(let j=1;j<count;j++){const a=pts[j-1],b=pts[j],dx=(b[0]-a[0])*.65,bend=(rand()-.5)*55*strength;
    d+=' C '+[a[0]+dx,a[1]+bend,b[0]-dx,b[1]-bend,b[0],b[1]].map(num).join(' ');
   } return d;
 }
 if(family===1){
  const x=12+rand()*10,y=68+rand()*18,q=22+rand()*20;
  return 'M '+[x,y].map(num).join(' ')+' C '+[15,q,35,0,43,28].map(num).join(' ')+' C '+[57,70,17,96,28,54].map(num).join(' ')+' C '+[40,9,81,9,80,44].map(num).join(' ')+' C '+[82,77,56,95,63,59].map(num).join(' ')+' C '+[73,30,94,25,98,39].map(num).join(' ');
 }
 if(family===2){
  const count=4+Math.floor(rand()*4),cx=48+(rand()-.5)*18,cy=60+(rand()-.5)*18;let d='';
  const a0=rand()*Math.PI*2;
  for(let j=0;j<count;j++){const a=a0+j*2*Math.PI/count+(rand()-.5)*.35,r=25+rand()*24;
   const X=cx+Math.cos(a)*r,Y=cy+Math.sin(a)*r;
   d+=' M '+[cx+(rand()-.5)*8,cy+(rand()-.5)*8].map(num).join(' ')+' Q '+[(cx+X)/2+(rand()-.5)*18,(cy+Y)/2+(rand()-.5)*18,X,Y].map(num).join(' ');
  }return d.trim();
 }
 if(family===3){
  const count=7+Math.floor(rand()*5);const p=[];
  for(let j=0;j<count;j++){const a=j*Math.PI*2/count,r=j%2?20+rand()*12:38+rand()*12;p.push([50+Math.cos(a)*r,50+Math.sin(a)*r]);}
  return 'M '+p.map((v,i)=>(i?'L ':'')+v.map(num).join(' ')).join(' ')+' Z';
 }
 const a=4+rand()*8,b=90-rand()*9,c=rand()*22;
 return 'M '+[a,72].map(num).join(' ')+' C '+[25,23+c,33,8,50,14].map(num).join(' ')+' C '+[67,7,82,28,91,61].map(num).join(' ')+' M '+[a+10,88].map(num).join(' ')+' C '+[33,56,48,59,b,75].map(num).join(' ');
}
function shapePath(cfg){
 const preset=PRESETS.find(p=>p.id===cfg.preset)||PRESETS[0];
 const rand=seeded(cfg.seed||1);
 let path=cfg.preset==='wild'&&cfg.seed?randomGesture(cfg,rand):preset.path;
 if(!cfg.seed&&!cfg.flip)return path;
 const angle=cfg.seed?(rand()-.5)*.36*(cfg.intensity/55):0,c=Math.cos(angle),s=Math.sin(angle),skew=cfg.seed?(rand()-.5)*.24*(cfg.intensity/55):0;
 const jitter=cfg.seed?(cfg.preset==='house'||cfg.preset==='bottle'?2.8:5.8)*cfg.intensity/55:0;
 return path.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g,(_,sx,sy)=>{
   let x=(+sx-50)*(cfg.flip?-1:1),y=+sy-50;const jx=(rand()-.5)*jitter,jy=(rand()-.5)*jitter;
   return [50+x*c-y*s+y*skew+jx,50+x*s+y*c+jy].map(num).join(' ');
 });
}
function colorRGB(hex){return {r:parseInt(hex.slice(0,2),16)/255,g:parseInt(hex.slice(2,4),16)/255,b:parseInt(hex.slice(4,6),16)/255}}

