"use strict";
const $=id=>document.getElementById(id);
const categories=[
 {key:'background',label:'Background',items:['Base Blue','Midnight','Peach','Mint','Lavender','Snow','Winter Forest','Neon City','Galaxy','Golden Hour','Ocean Wave','Sakura','Desert Dunes','Aurora','Digital Grid','Candy Clouds','Tropical Island','Red Moon','Gold Vault','Black & White','Christmas Village','Rainbow','Mount Fuji Sunrise','Kyoto Torii','Bamboo Grove','Matsuri Lanterns','Tokyo Neon','Snowy Japan','Japanese Ocean Waves','Zen Garden']},
 {key:'fur',label:'Character',items:['Your character','Blue Buddy','Upload your own','Blue Ronin','Sakura Rei','Silver Shinobi']},
 {key:'tone',label:'Character Color',items:['Original','Ocean','Royal Purple','Bubblegum','Emerald','Sunset','Ice','Gold','Monochrome','Deep Red','Teal','Electric Lime']},
 {key:'eyes',label:'Eyes',items:['Happy','Shades','Starry','Wink','Sleepy','Pixel','Cyber Visor','Gold Aviators','Heart Glasses','3D Glasses','Round Specs','Rainbow Shades','Moon Eyes','Neon Goggles','Anime Sparkle','Sakura Iris','Manga Focus','Kawaii Smile','Amber Fox Eyes','Tokyo Cyber Eyes']},
 {key:'hat',label:'Hats',items:['No hat','Base Cap','Beanie','Santa','Crown','Headphones','Cowboy','Bucket Hat','Wizard','Pirate','Flower Crown','Astronaut','Viking','Beret','Party Hat','Reindeer','Halo','Chef Hat','Samurai Kabuto','Kitsune Mask','Kasa Straw Hat','Sakura Kanzashi','Hachimaki Headband','Neko Hat']},
 {key:'outfit',label:'Clothing',items:['No outfit','Varsity','Space Suit','Scarf','T-shirt','Tuxedo','Hoodie','Denim Jacket','Cyber Armor','Kimono','Royal Cape','Puffer Jacket','Hawaiian Shirt','Christmas Sweater','Racing Jacket','Sailor','Explorer Vest','Dragon Costume','Suit & Tie','Basketball Jersey','Indigo Yukata','Floral Furisode','Samurai Armor','Ninja Outfit','Festival Happi','Traditional Haori','Japanese Sailor Uniform','Harajuku Jacket']},
 {key:'palette',label:'Outfit Color',items:['Original','Base Blue','Crimson','Violet','Electric Pink','Mint','Gold','Black','White','Orange','Sky Blue','Forest','Neon Lime','Silver','Rose','Royal Navy','Sakura Pink','Matcha Green','Japanese Indigo','Vermilion','Ume Plum']},
 {key:'extra',label:'Accessories',items:['No accessory','Lightning','Heart','Earring','Sparkles','Bandage','Gold Chain','Diamond Pendant','Bow Tie','Flower','Shooting Star','Cyber Chip','Snowflakes','Coffee','Candy Cane','Backpack','Butterfly','Moon Badge','Star Wand','Stud Earrings','Camera','Mini Planet','Gift Box','Rainbow Pin','Sensu Folding Fan','Dango Skewer','Matcha Bowl','Omamori Charm','Daruma Doll','Origami Crane','Chochin Lantern','Wagasa Umbrella','Maneki Neko']}
];

const portraits={}, classic=categories.map(c=>c.items)
const anime={outfit:['Original','Crimson scarf','Indigo haori','Jade armor'],extra:['None','Golden stars','Red petals','Moon charm','Paper fan','Spirit flame']}
function choices(c){return state.fur>=3&&anime[c.key] || classic[categories.indexOf(c)]}
function setPortrait(i){
 state={...defaults,fur:i,background:[22,11,26][i-3]??state.background}
 active=1
 $('preset').value=''
 render()
}
const defaults={background:0,fur:0,tone:0,eyes:0,hat:0,outfit:0,palette:0,extra:0};
let state={...defaults},active=0,renderedCategory=-1, japanOnly=false;
const japanStart={background:22,eyes:14,hat:18,outfit:20,palette:16,extra:24};
const showChoice=(c,i)=>state.fur>=3&&c.key!=="background"?true:!japanOnly||japanStart[c.key]===undefined||i>=japanStart[c.key]||i===state[c.key]||(i===0&&['hat','outfit','palette','extra'].includes(c.key));
let original=null,uploaded=null,adjust={scale:100,x:0,y:0};
let uploadGeneration=0, sliderFrame=0;
// Older Android WebViews lack CanvasRenderingContext2D.roundRect.
function roundedRect(g,x,y,w,h,r){if(typeof g.roundRect==='function'){g.roundRect(x,y,w,h,r);return}r=Math.max(0,Math.min(r,w/2,h/2));g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
try{const saved=JSON.parse(localStorage.getItem('base-pfp-v2'));if(saved){const merged={...defaults,...saved};if(categories.every(c=>Number.isInteger(merged[c.key])&&merged[c.key]>=0&&merged[c.key]<c.items.length))state=merged}}catch{}
const bg=['#0052ff','#172647','#ffba94','#9beed7','#c3b6ff','#e8efff','#173b69','#110c3e','#080b31','#e25a6b','#006eaa','#f2a1ba','#c5773e','#0c2446','#071345','#e9a1f3','#00a8bb','#240c27','#856118','#111827','#456ea8','#f96c87','#ebabc0','#d2938b','#345b4f','#463354','#1c2440','#adcee4','#d8c8aa','#dfd3b9'];
const light=['#4389ff','#54669c','#ffe7bc','#d4ffec','#e8e1ff','#fff','#d5f1ff','#4e1ea0','#7e49c9','#ffd68a','#87eaff','#ffe8f5','#ffe0a4','#3464ad','#0052ff','#a5dbff','#a6f8e3','#aa1a49','#ffdc7e','#d2d6de','#dcf4ff','#f6d65f','#fbe6cf','#f6d9ab','#b6d1ac','#b06b83','#8155a0','#f1f7ff','#f8e7c9','#eef0d9'];
const fur=['#83b9ff','#f8f6ec','#d79459','#606d8b','#ffa8c6','#98dbb8'];
const ear=['#4e86d8','#d5dce6','#a3613c','#37425e','#ce7196','#5ca98b'];
const ink='#152c55';
function drawLegacy(canvas,s){
 const g=canvas.getContext('2d');g.save();g.setTransform(canvas.width/512,0,0,canvas.height/512,0,0);g.clearRect(0,0,512,512);
 function ellipse(x,y,rx,ry,fill,stroke=null,w=5){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}}
 function path(d,fill,stroke=ink,w=5){let p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}if(stroke){g.lineJoin='round';g.lineCap='round';g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}}
 function rect(x,y,w,h,r,fill,stroke=null,sw=4){g.beginPath();roundedRect(g,x,y,w,h,r);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=sw;g.stroke()}}
 function star(x,y,r,fill,stroke=null){let p='';for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,z=i%2?r*.45:r;p+=(i?'L':'M')+(x+z*Math.cos(a))+' '+(y+z*Math.sin(a))+' '}path(p+'Z',fill,stroke,3)}
 const b=bg[s.background],f=fur[s.fur],e=ear[s.fur];
 if(!s.transparent){ let gr=g.createLinearGradient(0,512,512,0);gr.addColorStop(0,b);gr.addColorStop(1,light[s.background]);g.fillStyle=gr;g.fillRect(0,0,512,512);
 g.globalAlpha=.25;ellipse(256,255,206,206,'#fff');ellipse(256,255,173,173,b);g.globalAlpha=1;
 for(const [x,y,r] of [[64,74,9],[446,104,14],[72,301,8],[431,354,11],[365,46,6]])star(x,y,r,'#fff');
 g.globalAlpha=.28;for(let i=0;i<8;i++)rect(16+i*62,485,2,16,1,'#fff');g.globalAlpha=1;
}
 // body and collar
 ellipse(256,475,176,36,'#183e8c33');
 const clothes=['#0753ef','#fff2d3','#edf4ff','#394d79','#0052ff','#1c2848'][s.outfit]||'#0753ef';
 path('M95 512 Q103 405 173 378 Q203 358 256 358 Q309 358 339 378 Q409 405 417 512 Z',clothes);
 if(s.outfit===0){path('M174 382 Q169 407 256 452 Q343 407 338 382 L316 367 L196 367 Z','#103fa1');path('M226 438 L221 492 M286 438 L291 492',null,'#f3f7ff',4);rect(215,479,12,9,4,'#fff');rect(285,479,12,9,4,'#fff');}
 if(s.outfit===1){path('M158 387 L185 512 L154 512 L128 412 Z','#1e52c4');path('M354 387 L327 512 L358 512 L384 412 Z','#1e52c4');rect(246,420,20,92,2,'#2858cc');for(let y=440;y<510;y+=24)ellipse(256,y,4,4,'#fff')}
 if(s.outfit===2){rect(182,416,148,70,14,'#c6d7fa',ink);ellipse(216,441,10,10,'#0052ff');rect(242,432,66,18,5,'#738cb7');rect(240,457,42,9,4,'#0052ff')}
 if(s.outfit===3){path('M164 375 Q256 403 348 375 L340 420 Q255 445 172 420 Z','#ff525e');path('M273 410 L316 416 L326 490 L281 477 Z','#ff525e');path('M287 451 L320 461 M284 462 L322 472',null,'#ffe2e0',3)}
 if(s.outfit===4){path('M197 378 Q256 446 315 378',null,'#d2e4ff',9);rect(225,450,62,15,4,'#fff')}
 if(s.outfit===5){path('M207 373 L256 454 L305 373 Z','#fff');path('M226 412 L256 425 L286 412 L286 441 L256 429 L226 441 Z','#ff5b65');path('M193 388 L256 477 L319 388',null,'#7483a6',5)}
 // floppy ears
 path('M156 139 Q79 96 56 160 Q34 217 83 298 Q103 328 141 274 L179 177 Z',e);
 path('M356 139 Q433 96 456 160 Q478 217 429 298 Q409 328 371 274 L333 177 Z',e);
 path('M132 159 Q87 129 78 167 Q69 210 103 254',null,'#fff6',7);
 path('M380 159 Q425 129 434 167 Q443 210 409 254',null,'#fff6',7);
 // head
 path('M124 188 Q139 111 256 110 Q373 111 388 188 L398 259 Q407 332 351 366 Q318 389 256 390 Q194 389 161 366 Q105 332 114 259 Z',f,ink,6);
 path('M150 190 Q169 146 226 137',null,'#ffffff88',8);
 ellipse(256,317,80,59,'#f9f5ec',ink,4);
 ellipse(165,304,19,10,'#f18caa');ellipse(347,304,19,10,'#f18caa');
 const eyes=s.eyes;
 if(eyes===0||eyes===3){ellipse(195,246,19,27,ink);ellipse(189,238,6,7,'#fff');if(eyes===3)path('M300 249 Q317 235 334 249',null,ink,7);else{ellipse(317,246,19,27,ink);ellipse(311,238,6,7,'#fff')}}
 if(eyes===1){rect(151,221,91,45,12,ink);rect(270,221,91,45,12,ink);path('M242 239 Q256 225 270 239 M163 257 L193 226 M281 257 L311 226',null,'#8bb9ff',5)}
 if(eyes===2){star(195,244,24,'#ffd348',ink);star(317,244,24,'#ffd348',ink)}
 if(eyes===4){path('M175 251 Q195 234 215 251 M297 251 Q317 234 337 251',null,ink,6)}
 if(eyes===5){rect(175,227,41,37,3,ink);rect(297,227,41,37,3,ink);rect(180,232,13,12,1,'#fff');rect(302,232,13,12,1,'#fff')}
 ellipse(256,299,24,17,ink);ellipse(248,294,8,4,'#fff9');
 path('M256 314 L256 328 Q238 345 224 331 M256 328 Q274 345 288 331',null,ink,5);
 if(eyes===0||eyes===2){path('M239 340 Q256 369 273 340 Z','#f48ba4',ink,3)}
 // hats
 const hat=s.hat;
 if(hat===1){path('M126 154 Q136 61 246 60 Q350 56 370 145 L367 162 Q246 139 126 165 Z','#0052ff',ink,6);path('M126 165 Q208 135 367 162 Q403 169 410 188 Q342 208 243 172 Z','#0043be',ink);rect(226,83,58,43,10,'#fff');rect(237,93,36,7,2,'#0052ff');rect(237,108,28,7,2,'#0052ff');}
 if(hat===2){path('M129 157 Q129 63 256 62 Q383 63 383 157 Z','#7447e4');ellipse(256,65,25,25,'#a78aff',ink);rect(123,138,266,45,15,'#a78aff',ink);for(let x=144;x<384;x+=22)path('M'+x+' 149 L'+x+' 171',null,'#7447e4',3)}
 if(hat===3){path('M139 154 Q166 55 260 40 Q340 48 395 120 L351 153 Q278 96 231 146 Z','#f43c4d',ink,6);ellipse(394,120,24,24,'#fff',ink);rect(126,137,253,49,20,'#fff',ink)}
 if(hat===4){path('M146 154 L135 76 L203 122 L256 53 L309 122 L377 76 L366 154 Z','#ffce50');rect(146,142,220,28,8,'#f4a92f',ink);ellipse(256,121,15,19,'#0052ff',ink)}
 if(hat===5){path('M111 219 Q100 84 256 85 Q412 84 401 219',null,ink,20);path('M111 219 Q100 84 256 85 Q412 84 401 219',null,'#0052ff',11);rect(93,205,43,74,16,'#235ff0',ink);rect(376,205,43,74,16,'#235ff0',ink);}
 if(s.extra===1)path('M341 306 L363 273 L355 298 L374 298 L350 331 L356 306 Z','#ffcd49',ink,3);
 if(s.extra===2)path('M343 310 C320 287 347 276 353 293 C359 276 386 287 363 310 L353 319 Z','#ff6086',ink,3);
 if(s.extra===3){ellipse(415,280,12,17,'#fbcf51',ink,3);ellipse(415,278,6,10,e)}
 if(s.extra===4){star(145,320,17,'#fff',ink);star(366,290,13,'#fff',ink)}
 if(s.extra===5){rect(135,281,55,23,8,'#f4d1a0',ink,3);rect(153,284,19,17,4,'#fff4d2')}
 g.restore();
}
function render(save=true){

 const animeMode=state.fur>=3
 categories.forEach(c=>{c.items=choices(c);if(state[c.key]>=c.items.length)state[c.key]=0})
 if(animeMode){state.eyes=state.hat=state.tone=0;if(['eyes','hat','tone'].includes(categories[active].key))active=1}
 document.querySelectorAll('[data-hero]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.hero===state.fur)))
 $('download').disabled=animeMode&&!portraits[state.fur]
 if(state.fur===2&&!uploaded)state.fur=0;$('adjust').hidden=false;if(window.trackAvatar)window.trackAvatar();draw($('avatar'),state);let c=categories[active];$('count').textContent=categories.reduce((n,c)=>n+(animeMode&&['eyes','hat','tone'].includes(c.key)?0:c.items.length),0)+' options';$('categoryTitle').textContent=c.label;$('selected').textContent=c.items[state[c.key]]+' · '+c.items.filter((_,i)=>showChoice(c,i)).length+' options';$('tabs').replaceChildren();categories.forEach((cat,i)=>{if(animeMode&&["eyes","hat","tone"].includes(cat.key))return;let b=document.createElement('button');b.textContent=cat.label;b.className=i===active?'active':'';b.setAttribute('aria-pressed',String(i===active));b.onclick=()=>{active=i;render(false)};$('tabs').append(b)});const scrollTop=renderedCategory===active?$('options').scrollTop:0;renderedCategory=active;$('options').replaceChildren();c.items.forEach((label,i)=>{if(!showChoice(c,i))return;let b=document.createElement('button');b.className='choice'+(i===state[c.key]?' selected':'');b.setAttribute('aria-pressed',String(i===state[c.key]));let cv=document.createElement('canvas');cv.width=128;cv.height=128;cv.setAttribute('aria-hidden','true');draw(cv,{...state,[c.key]:i,...(c.key==='palette'&&state.outfit===0&&state.hat===0?{outfit:animeMode?2:6}:{})});let t=document.createElement('span');t.textContent=label;b.append(cv,t);b.onclick=()=>{if(c.key==='fur'&&i===2&&!uploaded){$('upload').click();return}if(c.key==='fur'&&(i>=3||animeMode))return setPortrait(i);state[c.key]=i;$('preset').value='';if(c.key==='palette'&&i&&state.outfit===0&&state.hat===0)state.outfit=animeMode?2:6;render()};$('options').append(b)});$('options').scrollTop=scrollTop;if(save)try{localStorage.setItem('base-pfp-v2',JSON.stringify(state))}catch{}}
function notify(t){$('status').textContent=t;$('previewStatus').textContent=t}
function filename(){return ($('name').value.trim().replace(/[^a-z0-9_-]+/gi,'-').replace(/^-|-$/g,'')||'base-avatar').toLowerCase()}
function download(url,name){let a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove()}
function pngBlob(){const data=atob($('avatar').toDataURL('image/png').split(',')[1]);const bytes=new Uint8Array(data.length);for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i);return new Blob([bytes],{type:'image/png'})}
function exportBlob(blob,name){const url=URL.createObjectURL(blob);download(url,name);setTimeout(()=>URL.revokeObjectURL(url),60000)}
$('random').onclick=()=>{categories.forEach(c=>state[c.key]=c.key==='fur'?state.fur:(japanOnly&&(!anime[c.key]||state.fur<3)&&japanStart[c.key]!==undefined?japanStart[c.key]+Math.floor(Math.random()*(c.items.length-japanStart[c.key])):Math.floor(Math.random()*c.items.length)));$('preset').value='';render();notify('New look created.')};
$('reset').onclick=()=>{state={...defaults};$('preset').value='';japanOnly=false;$('filterAll').setAttribute('aria-pressed','true');$('filterJapan').setAttribute('aria-pressed','false');adjust={scale:100,x:0,y:0};$('scale').value=100;$('offsetX').value=0;$('offsetY').value=0;$('scaleValue').textContent='100%';render();notify('Avatar reset.')};
$('download').onclick=()=>{try{draw($('avatar'),state);exportBlob(pngBlob(),filename()+'.png');notify('PNG download requested. Check your Downloads folder, or use Share PNG if your browser blocks downloads.')}catch{notify('Could not export the image. Please try again.')}};
$('share').hidden=!navigator.share||!navigator.canShare;$('share').onclick=async()=>{try{draw($('avatar'),state);const file=new File([pngBlob()],filename()+'.png',{type:'image/png'});if(!navigator.canShare({files:[file]})){notify('File sharing is not available in this browser. Use Download PNG instead.');return}await navigator.share({files:[file],title:'My Base PFP'});notify('PNG shared.')}catch(e){if(e.name!=='AbortError')notify('Unable to share the image. Use Download PNG instead.')}};
function createMeta(){if(state.fur>=3&&!portraits[state.fur])throw Error("Portrait loading");return {name:$('name').value.trim()||'Base Avatar',description:'Avatar created with Base PFP Studio. ERC-721 on Base.',image:$('avatar').toDataURL('image/png'),attributes:categories.filter(c=>state.fur<3||!["eyes","hat","tone"].includes(c.key)).map(c=>({trait_type:c.label,value:c.items[state[c.key]]})),network:{name:'Base Mainnet',chainId:8453},accessory_transform:{...adjust}}}
function modal(title,body,action,fn){$('modalTitle').textContent=title;$('modalText').textContent=body;$('modalAction').textContent=action;$('modalAction').onclick=()=>{typeof $('modal').close==='function'?$('modal').close():$('modal').removeAttribute('open');fn?.()};typeof $('modal').showModal==='function'?$('modal').showModal():$('modal').setAttribute('open','')}
$('close').onclick=()=>typeof $('modal').close==='function'?$('modal').close():$('modal').removeAttribute('open');
function buildMintRequest(metadataURI) {
  const bytes = new TextEncoder().encode(metadataURI);
  const word = n => n.toString(16).padStart(64,'0');
  const hex = Array.from(bytes, b => b.toString(16).padStart(2,'0')).join('');
  // ABI mint(string). Append the builder suffix exactly once at send time.
  return {
    data: '0xd85d3d27'+word(32)+word(bytes.length)+hex.padEnd(Math.ceil(hex.length/64)*64,'0'),
    dataSuffix:'0x62635f6f3170786330766d0b0080218021802180218021802180218021'
  };
}
$('test').onclick=()=>modal('Simulate NFT mint','Mint price: 0.0005 ETH plus network gas on Base Mainnet (Chain ID 8453). This simulation is local; no payment, signatures, or real NFTs are involved.','Run simulation',()=>{
  const request = buildMintRequest('ipfs://simulation/metadata.json');
  const code = request.dataSuffix.slice(2,-36).match(/../g).map(h=>String.fromCharCode(parseInt(h,16))).join('');
  modal('Mint simulation complete','Builder Code: '+code+'. This preview stays on your device. No transaction was sent or credited on Base.','Done');
});
const palettes=[null,['#0052ff','#86bbff','#0035ad'],['#e52d45','#ff9b9e','#8e1531'],['#8042dc','#c8adff','#431d88'],['#d916a7','#ffabeb','#8c1172'],['#10a88e','#a6f6df','#087369'],['#e2a91f','#ffdc76','#956311'],['#273149','#73809a','#111827'],['#ecf2ff','#ffffff','#9cadca'],['#f27a23','#ffbf7f','#aa431a'],['#48a9ee','#a8e3ff','#246eb8'],['#24634c','#8bd4a2','#153e30'],['#92e41d','#d6ff93','#437920'],['#91a2bf','#dce7f5','#4f617d'],['#d67895','#ffc2d4','#a53b62'],['#253b73','#8da9eb','#152448'],['#d86d9b', '#f4c3da', '#8d3e66'],['#65875d', '#b4d0a1', '#375847'],['#425c8e', '#a0b5dc', '#25375f'],['#bf4e43', '#eea383', '#743535'],['#87527c', '#cb9bc6', '#55334f']];
const toneColors=[null,[27,147,242],[143,77,238],[246,102,183],[49,194,128],[246,119,67],[119,217,250],[239,186,67],[150,160,175],[220,57,79],[36,190,190],[165,216,57]];
let buddyCache=null;const tintCache=new WeakMap();
function getBuddy(){if(!buddyCache){buddyCache=document.createElement('canvas');buddyCache.width=512;buddyCache.height=512;drawLegacy(buddyCache,{...defaults,fur:0,transparent:true})}return buddyCache}
function tintedCharacter(pic,tone){if(!tone||!toneColors[tone])return pic;let map=tintCache.get(pic);if(!map){map=new Map();tintCache.set(pic,map)}if(map.has(tone))return map.get(tone);const cv=document.createElement('canvas');cv.width=pic.width;cv.height=pic.height;let g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(pic,0,0);let im=g.getImageData(0,0,cv.width,cv.height),d=im.data,t=toneColors[tone];for(let i=0;i<d.length;i+=4){let r=d[i],b=d[i+2],green=d[i+1];if(d[i+3]&&b>r+24&&green>r+12&&b>green-7){let lum=Math.max(r,green,b)/255;let mix=Math.min(1,(b-r)/95);for(let k=0;k<3;k++)d[i+k]=Math.round(d[i+k]*(1-mix)+Math.min(255,t[k]*lum+15)*mix)}}g.putImageData(im,0,0);map.set(tone,cv);return cv}
function paintScene(g,i,e,r,p,star){
 let gr=g.createLinearGradient(0,512,512,0);gr.addColorStop(0,bg[i]);gr.addColorStop(1,light[i]);g.fillStyle=gr;g.fillRect(0,0,512,512);
 const circle=(x,y,rad,c)=>e(x,y,rad,rad,c);
 const rand=n=>{let q=Math.sin(n*127.1+311.7)*43758.5453;return q-Math.floor(q)};
 const snow=()=>{for(let n=0;n<55;n++)circle(rand(n+1)*512,rand(n+66)*512,1+rand(n+90)*3,'#ffffffcb')};
 const tree=(x,y,h,c)=>{r(x-5,y-15,10,30,2,'#79605a');for(let j=0;j<3;j++){let yy=y-h+j*h*.24,ww=h*(.4+j*.13);p('M'+x+' '+yy+' L'+(x-ww/2)+' '+(yy+h*.46)+' L'+(x+ww/2)+' '+(yy+h*.46)+' Z',c,null)}};
 if(i<6||i===19){g.globalAlpha=.23;e(256,252,206,206,'white');e(256,252,173,173,bg[i]);g.globalAlpha=1;[[55,76,12],[451,95,13],[64,326,8],[434,360,11],[365,46,6]].forEach(([x,y,z])=>star(x,y,z,'white'));if(i===5)snow()}
 if(i===6||i===20){circle(384,95,43,'#f9fbff');p('M0 280 Q104 190 205 280 Q350 167 512 264 L512 512 L0 512 Z','#9ebce3',null);p('M0 378 Q130 285 268 367 Q399 300 512 367 L512 512 L0 512 Z','#e9f4ff',null);for(let j=0;j<9;j++)tree(18+j*60,345+(j%3)*26,90+rand(j)*90,j%2?'#305b7d':'#42798c');if(i===20){for(let j=0;j<3;j++){let x=30+j*175;r(x,330,90,65,3,'#ba6551');p('M'+(x-12)+' 335 L'+(x+45)+' 280 L'+(x+102)+' 335 Z','#f9fbff',null);r(x+14,349,20,20,3,'#ffdc78');r(x+55,349,20,20,3,'#ffdc78')}}snow()}
 if(i===7){for(let j=0;j<12;j++){let x=j*43,h=100+rand(j)*220;r(x,512-h,40,h,2,j%2?'#181d46':'#252753');for(let y=520-h;y<500;y+=20){r(x+7,y,5,8,1,j%2?'#4be9ff':'#f25cff');r(x+23,y,5,8,1,'#fa72ed')}}for(let j=0;j<6;j++){p('M0 '+(84+j*42)+' L512 '+(24+j*42),null,'#9e70ff66',3)}p('M0 410 L512 410',null,'#39f3ff',3)}
 if(i===8){for(let j=0;j<75;j++)circle(rand(j)*512,rand(j+100)*512,1+rand(j+200)*2,'#ffffffc9');e(394,93,53,53,'#c286ff');g.save();g.translate(394,93);g.rotate(-.4);g.strokeStyle='#f3d3ff';g.lineWidth=9;g.beginPath();g.ellipse(0,0,82,18,0,0,Math.PI*2);g.stroke();g.restore();p('M0 480 Q200 390 512 450 L512 512 L0 512 Z','#3f326f',null)}
 if(i===9||i===12){circle(380,128,62,i===9?'#fff1aa':'#fff5ce');p('M0 320 L122 160 L235 315 L355 180 L512 330 L512 512 L0 512 Z',i===9?'#904d83':'#d2955a',null);p('M0 373 Q130 280 256 365 Q405 277 512 350 L512 512 L0 512 Z',i===9?'#603d7b':'#b56838',null);p('M0 420 Q200 340 512 433 L512 512 L0 512 Z',i===9?'#392b5d':'#e9b76c',null)}
 if(i===10||i===16){circle(405,91,43,'#fff9d5');for(let j=0;j<5;j++)p('M0 '+(260+j*41)+' Q128 '+(210+j*41)+' 256 '+(260+j*41)+' T512 '+(260+j*41)+' L512 512 L0 512 Z',['#29b5d4','#008cc0','#147bb2','#0876a8','#005987'][j],null);if(i===16){e(256,434,236,70,'#f4d698');p('M59 392 Q80 295 61 243',null,'#75503b',15);for(let j=0;j<5;j++){let x=30+j*24;p('M61 245 Q'+x+' 183 '+(20+j*28)+' 239 Q'+x+' 222 61 245 Z','#216f58',null)}}}
 if(i===11){for(let j=0;j<3;j++){let x=j===0?46:j===1?466:409;p('M'+x+' 512 Q'+(x-50)+' 340 '+(x+2)+' 130',null,'#694d62',12);for(let k=0;k<7;k++)circle(x+(rand(j*7+k)-.5)*125,65+rand(k+j*20)*180,30+rand(k+4)*30,['#e772a5','#ffb2cf','#fad4e7'][k%3])}for(let j=0;j<30;j++)e(rand(j)*512,rand(j+57)*512,5,3,'#fff0f8')}
 if(i===13){for(let j=0;j<6;j++){p('M-30 '+(80+j*22)+' Q180 '+(-30+j*33)+' 340 '+(130+j*10)+' T560 '+(120+j*24),null,['#59ffbd66','#76d6ff77','#a381ff55'][j%3],18)}for(let j=0;j<28;j++)circle(rand(j)*512,rand(j+70)*320,1.5,'white');p('M0 400 L75 237 L165 375 L296 230 L418 377 L512 290 L512 512 L0 512 Z','#102450',null)}
 if(i===14){for(let j=-8;j<16;j++)p('M256 220 L'+(j*64)+' 512',null,'#66b4ff66',2);for(let j=0;j<8;j++)p('M0 '+(235+j*j*5)+' L512 '+(235+j*j*5),null,'#56a9ff66',2);for(let j=0;j<12;j++)r(rand(j)*500,35+rand(j+9)*170,5,8,1,'#8de9ff');p('M0 220 L512 220',null,'#fff7',2)}
 if(i===15){for(let j=0;j<12;j++){let x=rand(j)*512,y=rand(j+25)*430;e(x,y,52,19,'#ffffff88');circle(x-19,y-8,23,'#ffffff88');circle(x+14,y-9,25,'#ffffff88')}for(let j=0;j<10;j++)star(rand(j+50)*512,rand(j+100)*512,9,'#fff2a8')}
 if(i===17){circle(387,97,65,'#ff9b8d');for(let j=0;j<9;j++){let x=rand(j)*512,y=rand(j+44)*260;star(x,y,3,'#ffd9cf')}p('M0 330 L115 228 L215 339 L347 251 L512 332 L512 512 L0 512 Z','#321832',null)}
 if(i===18){for(let j=0;j<8;j++)r(j*73-22,58,56,410,8,j%2?'#a97524':'#d7ab50','#fbe5a8',2);g.globalAlpha=.25;e(256,255,204,204,'#fff6c5');g.globalAlpha=1;for(let j=0;j<16;j++)star(rand(j)*512,rand(j+90)*512,7,'#fff2ad')}
 if(i===21){let rainbow=['#ff567b','#ffa44b','#ffe363','#7adb97','#53bfff','#a987ec'];for(let j=0;j<6;j++){g.beginPath();g.arc(256,310,270-j*25,Math.PI,Math.PI*2);g.strokeStyle=rainbow[j];g.lineWidth=25;g.stroke()}for(let j=0;j<6;j++)e(j*100,470,75,35,'#fff9')}
 if(i>=22)japanScene(g,i,e,r,p,star);
 e(256,449,166,18,'#101a3b33');
}
function modernEyes(i,p,r,e,s){
 const outline='#152033';
 if(i===6){r(139,166,263,74,24,'#17234b',outline,6);r(153,179,235,45,18,'#19e6f4');p('M165 212 L204 180 M215 216 L254 180 M265 216 L304 180',null,'#adffff',5)}
 if(i===7){for(let x of [196,345]){e(x,198,59,39,'#b88841',outline);e(x,195,50,30,'#ffe49a');p('M'+(x-38)+' 208 L'+(x+16)+' 169',null,'#fff5b8',7)}p('M255 190 Q270 175 286 190',null,'#d7ac50',7)}
 if(i===8){for(let x of [196,345])p('M'+x+' 239 C'+(x-89)+' 173 '+(x-36)+' 141 '+x+' 170 C'+(x+36)+' 141 '+(x+89)+' 173 '+x+' 239 Z','#ff6b9b',outline);p('M253 190 Q270 180 287 190',null,outline,5)}
 if(i===9){r(135,161,270,81,10,'#fff',outline);r(148,173,103,55,7,'#ed3859');r(289,173,103,55,7,'#3d92ff')}
 if(i===10){for(let x of [196,345]){e(x,198,52,48,'#b1e7ff4d',outline,7);p('M'+(x-29)+' 181 L'+(x-15)+' 169',null,'white',7)}p('M248 190 Q270 177 293 190',null,outline,6)}
 if(i===11){for(let x of [196,345]){r(x-56,166,112,67,15,'#3d266c',outline);['#ff6a8d','#ffce63','#6ef0a5','#6bbaef','#9a7ded'].forEach((c,k)=>r(x-45+k*18,177,18,45,2,c))}p('M252 195 Q269 181 289 195',null,outline,6)}
 if(i===12){for(let x of [196,345]){e(x,198,43,43,'#191c45',outline);e(x-7,191,23,24,'#ffe6a2');e(x+4,181,23,24,'#191c45');s(x+19,211,7,'white')}}
 if(i===13){r(127,158,137,80,26,'#142b49','#85ffbc',7);r(276,158,137,80,26,'#142b49','#85ffbc',7);r(265,182,12,12,3,'#85ffbc');p('M146 214 L189 169 M295 214 L338 169',null,'#85ffbc',5)}
}
function modernClothes(i,p,r,e,s){
 const k='#172441',body='M112 341 Q256 372 400 341 L389 408 Q256 450 123 408 Z';
 if(i===6){p(body,'#0052ff');p('M160 348 Q255 420 350 348 L321 337 Q256 381 191 337 Z','#003aa0');p('M231 391 L227 420 M281 391 L286 420',null,'white',5);r(218,414,10,8,3,'white');r(282,414,10,8,3,'white')}
 if(i===7){p(body,'#437abe');p('M155 351 L197 395 L181 409 M357 351 L315 395 L331 409',null,'#d6eaff',5);p('M256 372 L256 429',null,k,4);for(let y=382;y<425;y+=15)e(263,y,3,3,'#f0c67b');r(145,385,49,25,5,'#3561a0');r(318,385,49,25,5,'#3561a0')}
 if(i===8){p(body,'#243751');p('M125 352 L187 370 L215 409 L164 422 Z','#446078');p('M387 352 L325 370 L297 409 L348 422 Z','#446078');r(221,373,70,43,10,'#0d1d3a');r(237,384,38,10,3,'#42f0ed');p('M131 391 L195 408 M381 391 L317 408',null,'#42f0ed',5)}
 if(i===9){p(body,'#d94485');p('M157 346 L256 414 L355 346',null,'#fff1dd',14);p('M256 375 L306 420',null,'#522d5f',7);r(130,402,252,23,7,'#deaf52');for(let x of [156,345])s(x,383,13,'#ffefb3')}
 if(i===10){p('M126 340 Q58 355 72 466 L165 430 L256 455 L347 430 L440 466 Q454 355 386 340 Z','#8b2256');p(body,'#4a266f');p('M143 348 Q256 385 369 348',null,'#ffcd65',9);e(256,379,18,16,'#ffca48',k)}
 if(i===11){p(body,'#ef7d48');for(let y=367;y<425;y+=18)p('M130 '+y+' Q256 '+(y+18)+' 382 '+y,null,'#b94131',4);p('M256 372 L256 426',null,'#fff0db',6);r(237,369,38,10,3,'#fff0db')}
 if(i===12){p(body,'#31a88f');for(let x of [152,195,324,361]){s(x,369+(x%3)*15,15,'#ffec9e');e(x+5,404,6,12,'#237d67')}p('M208 351 L256 388 L304 351',null,'white',6);p('M256 389 L256 426',null,k,4)}
 if(i===13){p(body,'#be314c');p('M125 368 Q256 396 387 368 M127 409 Q256 435 385 409',null,'#fff0a4',6);for(let x of [158,214,270,326,366])s(x,394,9,'#fff7df');p('M210 355 Q256 383 302 355',null,'#36a86d',7)}
 if(i===14){p(body,'#e8eefa');p('M120 349 L197 375 L178 418 L121 404 Z','#ee4161');p('M392 349 L315 375 L334 418 L391 404 Z','#0052ff');r(233,379,46,30,4,'#101f3e');r(243,389,27,7,2,'white');p('M256 409 L256 427',null,k,5)}
 if(i===15){p(body,'#f3f7ff');p('M162 344 L256 391 L350 344 L330 369 L256 420 L182 369 Z','#244980');p('M248 392 L230 417 L256 407 L282 417 L264 392 Z','#ee3c59');p('M132 414 Q256 442 380 414',null,'#244980',7)}
 if(i===16){p(body,'#9a805a');r(139,369,93,41,6,'#be9c69');r(280,369,93,41,6,'#be9c69');p('M139 379 L232 379 M280 379 L373 379 M256 368 L256 433',null,k,4);e(256,391,11,11,'#cbd6e5',k)}
 if(i===17){p(body,'#138563');for(let x of [145,175,205,235,265,295,325,355])p('M'+x+' 360 l15 20 l-30 0 Z','#70d29b',null);p('M137 400 Q256 437 375 400',null,'#b5ebbc',8);p('M256 367 L270 385 L256 403 L242 385 Z','#ffc964',k)}
 if(i===18){p(body,'#233656');p('M185 353 L256 423 L327 353 Z','white');p('M249 373 L263 373 L270 399 L256 418 L242 399 Z','#e64d74');p('M185 353 L207 398 M327 353 L305 398',null,'#6982ac',4)}
 if(i===19){p(body,'#753ce7');p('M147 347 L189 365 L159 415 L130 402 Z','#efc943');p('M365 347 L323 365 L353 415 L382 402 Z','#efc943');p('M217 351 Q256 395 295 351',null,'#efc943',8);r(232,390,48,26,5,'#fff');r(245,397,8,12,2,'#753ce7');r(260,397,8,12,2,'#753ce7')}
}
function modernHats(i,p,r,e,s){
 const k='#172441';
 if(i===6){p('M136 136 Q154 70 191 90 Q256 109 321 90 Q358 70 376 136 Z','#a66b3c');p('M80 132 Q147 167 256 149 Q365 167 432 132 Q422 182 256 183 Q90 182 80 132 Z','#d5a364');p('M139 132 L373 132',null,'#513626',10)}
 if(i===7){p('M151 62 Q256 38 361 62 L389 139 L123 139 Z','#46a8bc');p('M103 159 L132 122 L380 122 L409 159 Q256 183 103 159 Z','#8cdae0');r(224,85,64,25,5,'#f1ffff')}
 if(i===8){p('M126 145 L232 31 Q254 9 274 43 L387 145 Z','#59328e');e(255,148,159,26,'#8b61c7',k);s(254,86,25,'#ffde79');s(311,121,9,'#ffe9a4')}
 if(i===9){p('M103 151 Q130 90 181 96 Q256 15 331 96 Q382 90 409 151 Z','#1d2e47');r(128,139,256,28,11,'#d4ad58',k);e(256,106,19,16,'white',k);r(238,126,36,7,2,'white')}
 if(i===10){p('M119 145 Q256 72 393 145',null,'#257c5b',11);for(let x=138;x<388;x+=45){let y=105+Math.abs(x-256)*.20;for(let z=0;z<5;z++)e(x+Math.cos(z*1.257)*14,y+Math.sin(z*1.257)*14,11,11,x%2?'#ff9acc':'#fcde6e',k,2);e(x,y,7,7,'#fff4b2',k,2)}}
 if(i===11){e(256,132,159,119,'#a1c8ec33','#edf6ff',16);e(256,132,153,113,'#ffffff15',k,4);r(91,167,330,22,10,'#a4b9d3',k);r(108,138,30,70,11,'#e6f0fc',k);r(374,138,30,70,11,'#e6f0fc',k);p('M147 105 Q171 58 222 54',null,'#fff',7)}
 if(i===12){p('M120 151 Q136 53 256 54 Q376 53 392 151 Z','#939db8');p('M139 111 Q92 104 68 52 Q151 45 172 106 Z','#f4dfb5');p('M373 111 Q420 104 444 52 Q361 45 340 106 Z','#f4dfb5');r(124,140,264,30,9,'#c3ccd9',k);r(244,69,24,73,7,'#697994')}
 if(i===13){e(250,112,136,65,'#cb4c73',k);r(124,140,264,25,11,'#9e284e',k);p('M250 55 L267 39',null,k,10)}
 if(i===14){p('M164 148 L252 30 L348 148 Z','#fb87bc');for(let j=0;j<3;j++)p('M'+(187+j*14)+' '+(118-j*24)+' L'+(325-j*14)+' '+(139-j*24),null,'#fff6af',10);e(252,30,18,18,'#fff2b4',k);r(158,143,196,16,7,'#8c71e8',k)}
 if(i===15){p('M171 140 L133 57 M133 77 L101 40 M140 85 L173 37 M341 140 L379 57 M379 77 L411 40 M372 85 L339 37',null,'#945b3c',12);p('M118 141 Q256 98 394 141',null,'#cf3348',12);for(let x of [135,196,256,316,377])e(x,124+Math.abs(x-256)*.13,9,9,'#ffdf65',k,3)}
 if(i===16){gHalo(e)}
 if(i===17){e(188,88,62,51,'#fff',k);e(256,63,70,52,'#fff',k);e(324,88,62,51,'#fff',k);r(147,105,218,61,12,'#fff',k);p('M159 143 L353 143',null,'#d7e5ef',4)}
 function gHalo(e){e(256,74,111,24,'#ffe78b',k,4);e(256,74,87,10,'#e1b33b',k,3)}
}
function modernExtras(i,p,r,e,s){
 const k='#172441';
 if(i===6){p('M139 316 Q256 426 373 316',null,k,15);p('M139 316 Q256 426 373 316',null,'#ffcc4e',10);for(let x=177;x<350;x+=35)e(x,358+Math.sin((x-177)/173*Math.PI)*26,8,6,'#ffe993',k,2)}
 if(i===7){p('M155 330 Q256 415 357 330',null,'#bac8da',8);p('M256 365 L281 392 L256 419 L231 392 Z','#85eaff',k,4);p('M231 392 L281 392 M256 365 L256 419',null,'white',3)}
 if(i===8){p('M213 333 L256 353 L299 333 L299 375 L256 355 L213 375 Z','#fc5f87',k);e(256,354,12,12,'#ad315f',k)}
 if(i===9){let x=409,y=291;for(let a=0;a<6;a++)e(x+Math.sin(a*Math.PI/3)*18,y+Math.cos(a*Math.PI/3)*18,11,11,'#ff9ec8',k,2);e(x,y,11,11,'#ffd766',k,2)}
 if(i===10){p('M382 300 L432 255 M390 304 L439 275 M410 313 L449 300',null,'#ffe461',5);s(382,300,18,'#ffdb55',k)}
 if(i===11){r(389,261,45,45,9,'#162b4c','#83f9dc',4);r(401,273,21,21,3,'#83f9dc');for(let q=0;q<4;q++){p('M'+(394+q*10)+' 253 L'+(394+q*10)+' 261 M'+(394+q*10)+' 306 L'+(394+q*10)+' 314',null,'#83f9dc',3)}}
 if(i===12){for(let [x,y,z] of [[110,282,17],[405,286,22],[390,337,12]]){for(let a=0;a<3;a++){let ang=a*Math.PI/3;p('M'+(x-Math.cos(ang)*z)+' '+(y-Math.sin(ang)*z)+' L'+(x+Math.cos(ang)*z)+' '+(y+Math.sin(ang)*z),null,'#e4f8ff',5)}e(x,y,3,3,'#fff')}}
 if(i===13){p('M395 320 L451 320 L443 387 L403 387 Z','#fff4db',k);r(389,312,68,13,4,'#9c5d3b',k);r(402,339,43,24,5,'#b27852');p('M408 300 Q396 282 410 273 M432 300 Q420 282 434 273',null,'#fff9',4)}
 if(i===14){p('M420 400 L420 315 Q420 280 449 280 Q478 280 478 315',null,k,19);p('M420 400 L420 315 Q420 280 449 280 Q478 280 478 315',null,'#fff5e8',13);for(let y=326;y<400;y+=17)p('M414 '+y+' L426 '+(y-9),null,'#e84153',6)}
 if(i===15){p('M120 329 Q62 300 60 384 L95 427 L140 405 Z','#7379cf',k);r(70,350,43,23,7,'#a9a9ee',k);p('M112 329 L130 389',null,'#3f418c',7)}
 if(i===16){p('M407 280 Q354 226 370 286 Q359 323 407 302 Q455 323 444 286 Q460 226 407 280 Z','#a979e9',k,3);p('M407 272 L407 312',null,k,6);e(407,287,6,12,'#ffe28a')}
 if(i===17){e(397,287,27,27,'#1c355a',k);e(394,286,19,19,'#fce19a');e(404,278,19,19,'#1c355a');s(414,300,6,'#fff')}
 if(i===18){p('M395 402 L455 275',null,'#d5ae72',10);s(455,275,31,'#ffe478',k)}
 if(i===19){e(123,274,9,9,'#ffd55b',k);e(418,274,9,9,'#ffd55b',k);e(123,272,3,3,'white');e(418,272,3,3,'white')}
 if(i===20){r(374,333,94,60,9,'#43526d',k);r(396,323,30,15,4,'#7185a6',k);e(421,363,22,22,'#152b52',k);e(421,363,11,11,'#8cdcff');r(382,342,12,9,2,'#fff5b9')}
 if(i===21){e(429,298,31,31,'#846adf',k);p('M388 305 Q427 284 470 291 Q458 316 416 317 Q390 318 388 305 Z',null,'#f0c6ff',6);s(467,262,8,'#fff3b8')}
 if(i===22){r(375,328,83,74,8,'#e64460',k);r(408,326,15,78,3,'#ffe681');r(370,320,93,19,4,'#ffdf6e',k);p('M416 320 Q384 286 400 298 Q413 302 416 320 Q449 286 443 302 Q432 311 416 320 Z','#fff0b3',k,3)}
 if(i===23){for(let j=0;j<5;j++){let x=394+j*8;r(x,279-j*2,8,30+j*4,2,['#ff5d7c','#ffb95f','#fce26e','#6adab7','#73a7ff'][j])}p('M390 314 L438 314',null,k,3)}
}
// Original Japanese-inspired artwork; all layers drawn locally on the avatar canvas.
function japanScene(g,i,e,r,p,s){
 const rand=n=>{let v=Math.sin(n*129.73+17.4)*43758.54;return v-Math.floor(v)};
 const sakura=(x,y,size)=>{for(let q=0;q<5;q++)e(x+Math.cos(q*1.257)*size*.62,y+Math.sin(q*1.257)*size*.62,size*.59,size*.59,'#ffb3d2');e(x,y,size*.26,size*.26,'#f6d37e')};
 const torii=(x,y,z)=>{g.save();g.translate(x,y);g.scale(z,z);r(-51,-77,12,123,2,'#c73939');r(39,-77,12,123,2,'#c73939');r(-57,-90,114,13,3,'#d84b42');p('M-69 -103 Q0 -89 69 -103 L62 -93 Q0 -79 -62 -93 Z','#483740',null);r(-65,-65,130,9,2,'#b12c37');r(-7,-77,14,13,1,'#d6b06c');g.restore()};
 const fuji=(snow='#f9f5ff',body='#7086bc')=>{p('M-60 391 L93 265 L237 76 L355 246 L560 391 Z',body,null);p('M150 183 L237 76 L332 213 L279 191 L263 212 L234 179 L212 209 L193 180 Z',snow,null)};
 const branch=(left)=>{g.save();if(!left){g.translate(512,0);g.scale(-1,1)}p('M-22 330 Q61 227 42 100 Q79 53 182 26 M42 100 Q105 139 155 117',null,'#734451',13);for(let j=0;j<23;j++)sakura(10+rand(j+6)*163,8+rand(j+77)*134,11+rand(j+102)*9);g.restore()};
 if(i===22){e(388,103,62,62,'#f7a6a9');fuji();p('M0 346 Q128 325 256 346 T512 345 L512 512 L0 512 Z','#84b8cc',null);for(let n=0;n<9;n++)p('M'+(15+n*57)+' '+(365+n%3*17)+' l35 0',null,'#d6eef4',3);branch(true);branch(false);for(let j=0;j<24;j++)sakura(rand(j)*512,rand(j+21)*460,3+rand(j+58)*4)}
 if(i===23){e(381,101,60,60,'#ffdb94');p('M0 336 L0 512 L512 512 L512 336 Q260 282 0 336 Z','#738a72',null);p('M155 512 L230 300 L283 300 L389 512 Z','#c9b3a3',null);for(let n=0;n<3;n++){let z=1.35-n*.28;torii(256,164+n*61,z)}for(let x of [20,492]){r(x-8,165,16,233,3,'#6a4f4d');for(let q=0;q<5;q++)e(x+(q%2?10:-13),140+q*28,40,32,'#b46d6b')}}
 if(i===24){for(let n=0;n<12;n++){let x=n*48-12,w=12+rand(n)*15,h=145+rand(n+45)*430,col=n%2?'#507b5c':'#36634f';r(x,512-h,w,h,4,col);for(let y=530-h;y<512;y+=54)r(x-3,y,w+6,5,2,'#a8c6a0');for(let j=0;j<3;j++)p('M'+(x+w/2)+' '+(90+j*69)+' q-52 -24 -64 -3 q37 13 64 3 Z','#8aa775',null)}p('M0 459 Q128 414 246 453 Q389 405 512 454 L512 512 L0 512 Z','#436e54',null)}
 if(i===25){for(let n=0;n<7;n++){let x=n*81-18;let h=76+rand(n)*120;r(x,512-h,74,h,2,'#42304b');p('M'+(x-8)+' '+(516-h)+' l45 -28 l44 28 Z','#683848',null);for(let q=0;q<3;q++)r(x+8+q*20,535-h,12,24,2,'#f5ad66')}p('M0 38 Q250 132 512 38',null,'#eed2b1',4);for(let n=0;n<8;n++){let x=25+n*66,y=51+Math.sin(n/7*Math.PI)*59;r(x-18,y,36,54,12,n%2?'#e25a57':'#ffad65');r(x-13,y-3,26,7,2,'#4c3147');r(x-13,y+48,26,7,2,'#4c3147');p('M'+x+' '+(y+8)+' v32',null,'#ffcf91',3)}}
 if(i===26){for(let n=0;n<10;n++){let x=n*56-12,h=150+rand(n+26)*254;r(x,512-h,52,h,2,n%2?'#25365c':'#1c2647');for(let y=530-h;y<480;y+=26)r(x+8,y,7,12,2,n%3?'#f478b7':'#7fe7f4');r(x+27,560-h,15,64,3,n%2?'#f85898':'#43bce8')}r(17,85,72,37,5,'#f967b8');p('M28 96 h46 M28 107 h32',null,'white',3);r(406,108,95,41,6,'#28d4e5');p('M419 119 h61 M419 131 h43',null,'#19335c',4);p('M0 470 L512 470',null,'#f4a9eb',6)}
 if(i===27){fuji('#fcfeff','#8fa9c6');p('M0 341 Q104 305 222 351 Q370 301 512 340 L512 512 L0 512 Z','#edf6fa',null);torii(431,350,.8);for(let n=0;n<6;n++){let x=16+n*95;p('M'+x+' 315 l-44 90 h88 Z','#536f83',null);p('M'+x+' 303 l-34 63 h68 Z','#fcffff',null)}for(let n=0;n<65;n++)e(rand(n)*512,rand(n+100)*512,2+rand(n+130)*3,2+rand(n+130)*3,'#ffffffd0')}
 if(i===28){e(402,99,53,53,'#f6c88f');fuji('#f7ebd6','#99a7af');for(let n=0;n<4;n++){let y=278+n*58;p('M-40 '+y+' Q110 '+(y-96)+' 205 '+y+' Q285 '+(y+79)+' 389 '+y+' T552 '+y+' L552 512 L-40 512 Z',['#3d8194','#276a85','#235a76','#194e6d'][n],null);p('M-20 '+y+' Q110 '+(y-84)+' 205 '+y+' Q285 '+(y+79)+' 389 '+y+' T552 '+y,null,'#f1e7d5',5)}}
 if(i===29){p('M0 245 Q150 197 512 244 L512 512 L0 512 Z','#e9d9bc',null);for(let j=0;j<11;j++)p('M-15 '+(259+j*26)+' Q256 '+(219+j*25)+' 528 '+(259+j*26),null,'#c3ad8b',2);for(let [x,y,z] of [[66,355,70],[438,405,52],[382,286,41]]){e(x,y,z,14,'#b3b5a4');p('M'+(x-z)+' '+y+' q'+(z*.6)+' -'+(z*.7)+' '+z+' -'+(z*.6)+' q'+(z*.65)+' 7 '+z+' '+(z*.6)+' Z','#738477',null)}p('M47 333 Q64 204 33 155 M54 268 Q119 215 142 169',null,'#8b6c5e',12);e(44,148,55,27,'#648c77');e(116,183,52,25,'#87a38a');e(74,102,44,23,'#527d66')}
}
function japanEyes(i,p,r,e,s){
 const k='#172441';
 for(let x of [196,345]){
  if(i===14||i===15||i===18){let color=i===14?'#9d7ce9':i===15?'#f679ab':'#e8ae4f';e(x,198,47,47,'#fff7ef',k,6);e(x,203,36,38,color,k,3);e(x,204,i===18?10:23,29,k);e(x-12,184,13,13,'white');e(x+13,224,6,6,'white');if(i===15)for(let j=0;j<5;j++)e(x+Math.cos(j*1.257)*26,202+Math.sin(j*1.257)*26,6,6,'#ffe0ee')}
  if(i===16){p('M'+(x-48)+' 180 L'+(x+46)+' 199 Q'+(x+11)+' 250 '+(x-37)+' 218 Z','#f7f3ee',k,7);e(x,207,23,23,'#482c6c',k,3);e(x,208,10,15,k);e(x-7,199,5,5,'white')}
  if(i===17){e(x,198,48,44,'#a7d6ff',null);p('M'+(x-33)+' 210 Q'+x+' 170 '+(x+33)+' 210',null,k,9);for(let j=0;j<3;j++)p('M'+(x+14+j*7)+' 220 l5 6',null,'#f28fb2',4)}
  if(i===19){r(x-53,157,106,82,23,'#27283e','#ff92c7',6);p('M'+(x-35)+' 210 l23 -32 l24 33 l22 -25',null,'#7ef5e0',6)}
 }
 if(i===19)p('M249 190 Q269 181 292 190',null,'#ff92c7',7)
}
function japanClothes(i,p,r,e,s){
 const k='#172441',body='M112 341 Q256 372 400 341 L389 408 Q256 450 123 408 Z';
 const colors=['#466a94','#b83c6a','#364967','#383b50','#e77346','#537d70','#3c609c','#cb7bb2'];
 let base=colors[i-20];p(body,base,k,5);
 if(i===20||i===21||i===24||i===25){p('M124 348 L83 413 L140 451 L196 404 L165 351 Z',base,k,4);p('M388 348 L429 413 L372 451 L316 404 L347 351 Z',base,k,4);p('M154 343 L256 410 L358 343',null,'#f4e1c3',12);r(130,399,252,30,6,i===24?'#923e44':'#d7ad62',k,4);if(i===20){for(let x of [138,179,327,369])p('M'+(x-12)+' 369 q12 -17 24 0 M'+(x-12)+' 383 q12 -17 24 0',null,'#a5c8d7',3)}if(i===21){for(let [x,y] of [[128,386],[160,368],[349,367],[382,389]]){for(let j=0;j<5;j++)e(x+Math.sin(j*1.257)*10,y+Math.cos(j*1.257)*10,8,8,'#f6b7c7');e(x,y,4,4,'#f5d38c')}}if(i===24){for(let x of [154,352]){r(x-9,364,18,22,3,'#faf1df');p('M'+(x-6)+' 371 h12 M'+(x-6)+' 378 h12',null,'#943f4b',2)}}if(i===25){p('M152 347 L180 404 M360 347 L332 404',null,'#a8c8b5',8)}}
 if(i===22){for(let [x,y] of [[129,352],[321,352]])for(let j=0;j<3;j++){r(x,y+j*17,62,21,6,'#d4a05d',k,3);p('M'+(x+8)+' '+(y+7+j*17)+' h46',null,'#f4d9a6',3)}for(let j=0;j<3;j++)r(203,365+j*18,106,20,6,'#8e4850',k,4);e(256,392,14,14,'#f3cd77',k)}
 if(i===23){p('M149 344 Q256 379 363 344 L349 372 Q256 414 163 372 Z','#303649',k);p('M133 403 Q256 438 379 403',null,'#777f9e',10);p('M179 351 L322 427 M333 351 L192 427',null,'#171d31',10);r(240,395,32,26,5,'#b9bcca')}
 if(i===26){p('M160 344 L256 386 L352 344 L333 365 L256 408 L179 365 Z','#f9f0df',k,4);p('M245 386 L221 417 L256 406 L291 417 L267 386 Z','#e97083',k,3);p('M139 414 Q256 444 373 414',null,'#e4effa',5)}
 if(i===27){p('M128 349 L169 361 L159 411 L123 405 Z','#7ecfc3',k,3);p('M384 349 L343 361 L353 411 L389 405 Z','#7ecfc3',k,3);p('M256 372 V430',null,'#fff0de',6);s(199,393,10,'#ffe88c');e(311,395,10,10,'#ecf4fb',k,3)}
}
function japanHats(i,p,r,e,s){
 const k='#172441';
 if(i===18){p('M121 155 Q119 65 256 65 Q393 65 391 155 Z','#39446b',k,5);for(let j=0;j<3;j++){r(106-j*4,132+j*15,300+j*8,18,5,'#a95a52',k,3)}p('M256 98 Q204 57 207 25 Q256 70 305 25 Q308 57 256 98 Z','#e9bc6d',k,5);e(256,110,16,16,'#e9bc6d',k,3)}
 if(i===19){p('M280 125 L271 52 L317 78 L353 74 L396 42 L409 122 Q394 165 348 170 Q299 162 280 125 Z','#fff2da',k,4);p('M288 63 L310 93 L289 108 Z','#dc7179',null);p('M395 55 L369 93 L398 108 Z','#dc7179',null);p('M302 119 Q317 104 332 120 M365 119 Q378 104 390 120',null,'#b54258',5);p('M340 136 l10 7 l10 -7',null,k,4)}
 if(i===20){p('M66 151 L254 40 L445 151 Q255 196 66 151 Z','#c6ac79',k,5);for(let j=0;j<9;j++)p('M254 48 L'+(89+j*42)+' '+(157+Math.sin(j/8*Math.PI)*15),null,'#967748',3);p('M78 153 Q256 191 433 153',null,'#9a693d',7)}
 if(i===21){p('M357 87 L395 161 M371 78 L411 148',null,'#79504e',7);for(let [x,y] of [[353,80],[375,96],[323,111]]){for(let j=0;j<5;j++)e(x+Math.sin(j*1.257)*13,y+Math.cos(j*1.257)*13,12,12,'#f6a6c0',k,2);e(x,y,6,6,'#f9dd81')}for(let x of [361,380,398]){p('M'+x+' 110 l13 61',null,'#b9325e',3);e(x+13,175,6,9,'#efba73',k,2)}}
 if(i===22){p('M112 142 Q256 101 400 142 L390 167 Q256 126 122 167 Z','#f6eee2',k,4);e(256,138,16,16,'#c94e62');p('M391 143 l46 -18 l-12 23 l17 22 l-45 -9 Z','#f6eee2',k,3)}
 if(i===23){p('M119 156 L140 48 L221 105 Q256 88 291 105 L372 48 L393 156 Z','#735f92',k,5);p('M150 68 L162 117 L199 106 Z','#f3abc6',null);p('M362 68 L350 117 L313 106 Z','#f3abc6',null);r(112,143,288,30,12,'#a99bc4',k,4);e(256,158,11,10,'#f4d48a')}
}
function japanExtras(i,p,r,e,s){
 const k='#172441';
 if(i===24){p('M411 387 L351 307 Q405 258 468 299 L411 387 Z','#f4c6b4',k,5);for(let x of [360,379,399,419,441,461])p('M411 387 L'+x+' '+(299+Math.abs(x-410)*.18),null,'#af625c',3);e(411,385,6,6,'#d2a368',k,2)}
 if(i===25){p('M424 411 L406 284',null,'#9b6d49',8);for(let [y,c] of [[302,'#f5a5b6'],[335,'#fff1db'],[369,'#9dcb9a']]){e(408+(y-302)*.15,y,20,19,c,k,3);e(401+(y-302)*.15,y-5,6,6,'#fff7e5')}}
 if(i===26){e(419,332,39,13,'#f0dfc5',k,3);p('M380 333 Q386 385 419 390 Q452 385 458 333 Z','#688c70',k,5);e(419,333,32,8,'#b3d78c');p('M404 315 Q394 302 407 288 M429 315 Q418 300 433 285',null,'#fff3ce',3)}
 if(i===27){r(397,303,48,77,10,'#b85e79',k,4);p('M399 317 L421 305 L443 317',null,'#f1cf77',5);r(405,327,32,40,5,'#e2ad66');for(let j=0;j<5;j++)e(421+Math.cos(j*1.257)*6,346+Math.sin(j*1.257)*6,5,5,'#a94e6a');e(421,346,3,3,'#f4da9c');p('M412 303 Q420 282 432 303',null,'#f0c675',5)}
 if(i===28){e(420,354,41,44,'#d45c5e',k,5);e(420,342,31,23,'#fff0d9',k,3);e(408,342,6,8,k);e(432,342,6,8,'white',k,3);p('M407 353 Q420 360 433 353 M406 382 H434',null,k,4)}
 if(i===29){p('M374 344 L406 320 L412 284 L429 317 L467 309 L436 342 L461 371 L420 353 L393 371 Z','#f7ddd1',k,4);p('M406 320 L420 353 L429 317 M420 353 L436 342',null,'#b97d85',3)}
 if(i===30){p('M420 272 v20',null,k,5);r(388,289,64,81,18,'#e7785f',k,5);for(let n=0;n<4;n++)p('M'+(401+n*13)+' 301 v58',null,'#ffd497',3);r(398,285,44,10,4,'#514052');r(398,363,44,10,4,'#514052');p('M420 373 v16',null,'#e4b369',4)}
 if(i===31){p('M422 381 L422 263',null,'#795a4f',5);p('M355 280 Q421 207 487 280 Q454 302 422 280 Q390 302 355 280 Z','#c95d77',k,4);for(let x of [366,390,422,454,478])p('M422 242 L'+x+' 281',null,'#f4d2b7',3)}
 if(i===32){e(421,365,27,29,'#fff1dc',k,4);p('M397 343 L394 311 L416 326 L437 312 L445 342 Z','#fff1dc',k,3);e(421,340,25,21,'#fff1dc',k,3);e(411,337,3,4,k);e(432,337,3,4,k);e(421,344,4,3,'#d96879');p('M398 356 Q421 366 443 356',null,'#d9586b',5);e(421,366,7,7,'#e6b656',k,2);e(448,349,9,20,'#fff1dc',k,3)}
}

const presets={winter:{background:20,hat:3,outfit:13,extra:22,eyes:0,palette:0,tone:0},cyber:{background:7,eyes:6,hat:5,outfit:8,extra:11,palette:3,tone:2},royal:{background:18,eyes:7,hat:4,outfit:10,extra:6,palette:6,tone:7},space:{background:8,hat:11,outfit:2,eyes:13,extra:21,palette:0,tone:0},street:{background:14,hat:1,outfit:6,eyes:1,extra:20,palette:1,tone:0},summer:{background:16,hat:7,outfit:12,eyes:8,extra:13,palette:4,tone:5},sakura:{background:11,hat:10,outfit:9,eyes:8,extra:16,palette:14,tone:3},fuji:{background:22,eyes:15,hat:21,outfit:21,palette:0,extra:24,tone:0},samurai:{background:23,eyes:16,hat:18,outfit:22,palette:0,extra:27,tone:0},matsuri:{background:25,eyes:17,hat:22,outfit:24,palette:0,extra:25,tone:0},tokyo:{background:26,eyes:19,hat:23,outfit:27,palette:0,extra:30,tone:0},zen:{background:29,eyes:14,hat:20,outfit:25,palette:0,extra:26,tone:0},kitsune:{background:24,eyes:18,hat:19,outfit:20,palette:0,extra:29,tone:0}};
function setJapanFilter(value){japanOnly=value;$('filterAll').setAttribute('aria-pressed',String(!value));$('filterJapan').setAttribute('aria-pressed',String(value));renderedCategory=-1;render(false)}
$('filterAll').onclick=()=>setJapanFilter(false);$('filterJapan').onclick=()=>setJapanFilter(true);
$('preset').onchange=()=>{if(presets[$('preset').value]){state={...state,...(state.fur>=3?{fur:0}:{}),...presets[$('preset').value]};render();notify('Preset applied. Make it your own!')}};


document.querySelectorAll('[data-hero]').forEach(b=>{
 const id=+b.dataset.hero,img=b.querySelector('img')
 b.onclick=()=>setPortrait(id)
 function ready(){if(img.naturalWidth){portraits[id]=img;render(false)}}
 img.onload=ready
 if(img.complete)ready()
})
render(false);
const initialImage=new Image();initialImage.onload=()=>{original=prepareCharacter(initialImage);render(false)};initialImage.onerror=()=>notify('Character image failed to load.');initialImage.src='character.webp';
$('upload').onchange=()=>{const file=$('upload').files[0];$('upload').value='';if(!file)return;const generation=++uploadGeneration;if(file.size>15*1024*1024){notify('Choose an image under 15 MB.');return}if(file.type&&!['image/png','image/jpeg','image/webp'].includes(file.type)){notify('Choose a PNG, JPG or WEBP image.');return}const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>{try{if(generation!==uploadGeneration)return;uploaded=prepareCharacter(img);state.fur=2;$('preset').value='';render();notify('Your new character is ready to edit.')}catch{notify('Unable to process this image. Try a smaller one.')}finally{URL.revokeObjectURL(url)}};img.onerror=()=>{URL.revokeObjectURL(url);if(generation===uploadGeneration)notify('Unable to open this image file.')};img.src=url};
for(const [id,key] of [['scale','scale'],['offsetX','x'],['offsetY','y']]){$(id).oninput=()=>{adjust[key]=Number($(id).value);$('scaleValue').textContent=adjust.scale+'%';if(!sliderFrame)sliderFrame=requestAnimationFrame(()=>{sliderFrame=0;draw($('avatar'),state)})};$(id).onchange=()=>{if(sliderFrame){cancelAnimationFrame(sliderFrame);sliderFrame=0}render(false)}}
function prepareCharacter(img){
 const c=document.createElement('canvas');let ratio=Math.min(1,900/Math.max(img.naturalWidth,img.naturalHeight));c.width=Math.max(1,Math.round(img.naturalWidth*ratio));c.height=Math.max(1,Math.round(img.naturalHeight*ratio));const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,c.width,c.height);
 const im=x.getImageData(0,0,c.width,c.height),d=im.data,w=c.width,h=c.height,n=w*h,seen=new Uint8Array(n),q=new Int32Array(n);let head=0,tail=0;
 const push=i=>{if(i<0||i>=n||seen[i])return;seen[i]=1;let k=i*4;if(d[k+3]<10||(Math.min(d[k],d[k+1],d[k+2])>225&&Math.max(d[k],d[k+1],d[k+2])-Math.min(d[k],d[k+1],d[k+2])<18))q[tail++]=i};
 for(let a=0;a<w;a++){push(a);push((h-1)*w+a)}for(let a=0;a<h;a++){push(a*w);push(a*w+w-1)}
 while(head<tail){let i=q[head++];d[i*4+3]=0;if(i%w>0)push(i-1);if(i%w<w-1)push(i+1);push(i-w);push(i+w)}
 x.putImageData(im,0,0);return c
}
function draw(canvas,s){
 let pic=s.fur===2?uploaded:original;
 if(s.fur===1||!pic)pic=getBuddy();
 pic=tintedCharacter(pic,s.tone);
 const g=canvas.getContext('2d');g.save();g.setTransform(canvas.width/512,0,0,canvas.height/512,0,0);
 const b=bg[s.background],l=light[s.background],ink='#111824'; let dye=false;const colors=palettes[s.palette]||null;function colorize(c){if(!dye||!colors||!c||!/^#[0-9a-f]{6}$/i.test(c))return c;let rgb=c.slice(1).match(/../g).map(v=>parseInt(v,16)),min=Math.min(...rgb),max=Math.max(...rgb);if(max-min<35||max<80||min>220)return c;return max>200&&min>105?colors[1]:max<165?colors[2]:colors[0]}
 function path(d,fill,stroke=ink,w=5){let p=new Path2D(d);if(fill){g.fillStyle=colorize(fill);g.fill(p)}if(stroke){g.strokeStyle=colorize(stroke);g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke(p)}}
 function rect(x,y,w,h,r,fill,stroke=null,sw=5){g.beginPath();roundedRect(g,x,y,w,h,r);g.fillStyle=colorize(fill);g.fill();if(stroke){g.strokeStyle=colorize(stroke);g.lineWidth=sw;g.stroke()}}
 function ellipse(x,y,rx,ry,fill,stroke=null,w=5){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=colorize(fill);g.fill();if(stroke){g.strokeStyle=colorize(stroke);g.lineWidth=w;g.stroke()}}
 function star(x,y,r,fill,stroke=null){let d='';for(let i=0;i<10;i++){let ang=i*Math.PI/5-Math.PI/2,z=i%2?r*.43:r;d+=(i?'L':'M')+(x+Math.cos(ang)*z)+' '+(y+Math.sin(ang)*z)+' '}path(d+'Z',fill,stroke,3)}
 paintScene(g,s.background,ellipse,rect,path,star);
 if(s.fur>=3){
 const hero=portraits[s.fur]
 if(hero)g.drawImage(hero,0,0,512,512)
 const base=colors||['#000000','#c32d40','#233f81','#117868']
 const fabric=colors?colors[0]:base[s.outfit]
 if(s.outfit>0&&s.outfit<=3){
 g.save();g.translate(256+adjust.x,420+adjust.y);g.scale(adjust.scale/100,adjust.scale/100);g.translate(-256,-420)
 if(s.outfit===1){
 path('M100 398 Q203 443 400 365 L425 435 Q302 513 119 463Z',fabric)
 path('M117 428 Q215 469 384 404 M176 450 Q275 471 410 419',null,'#ffffff66',4)
 }else{
 path('M10 528 Q42 437 173 405 L251 486 L343 391 Q484 431 509 528Z',fabric)
 path('M163 411 L189 396 L258 466 L336 382 L362 395 L253 518Z','#101a30')
 path('M178 404 L255 487 L347 389',null,'#f8d081',5)
 if(s.outfit===3)for(let x of [48,360])for(let y of [450,478,506])rect(x,y,112,26,7,fabric,'#e8ba71',4)
 else for(let x of [106,402])star(x,477,18,'#ffe5ad')
 }
 g.restore()
 }
 g.save();g.translate(256+adjust.x,256+adjust.y);g.scale(adjust.scale/100,adjust.scale/100);g.translate(-256,-256)
 if(s.extra===1)for(const [x,y] of [[64,150],[40,188],[440,315],[468,275]])star(x,y,15,'#ffda65')
 if(s.extra===2)for(let i=0;i<14;i++){g.save();g.translate(i%2?470-i*4:25+i*5,30+i*32);g.rotate(i);ellipse(0,0,6,13,'#ff6576','#a12945',1);g.restore()}
 if(s.extra===3){path('M446 0V162',null,'#eebb54',4);ellipse(446,182,25,25,'#ffe29a');ellipse(456,173,19,19,'#192843');star(446,229,12,'#ffc85b')}
 if(s.extra===4)japanExtras(24,path,rect,ellipse,star)
 if(s.extra===5){path('M66 367 Q2 362 42 288 L49 310 Q83 271 64 240 Q150 347 66 367Z','#21dafe');path('M68 358 Q40 350 75 303 Q95 345 68 358Z','#fff',null)}
 g.restore();g.restore();return
 }
 const size=470,sc=Math.min(size/pic.width,size/pic.height),dw=pic.width*sc,dh=pic.height*sc;g.drawImage(pic,(512-dw)/2,(512-dh)/2+22,dw,dh);
 // accessories scale and position are adjustable together
 const a=adjust.scale/100;g.translate(256+adjust.x,256+adjust.y);g.scale(a,a);g.translate(-256,-256);
 switch(s.eyes){case 1:rect(137,168,119,75,20,'#141c2c',ink);rect(286,168,119,75,20,'#141c2c',ink);path('M256 190 Q271 180 286 190 M151 226 L195 177 M300 226 L344 177',null,'#77b5ff',6);break;case 2:star(196,198,35,'#ffce49',ink);star(345,198,35,'#ffce49',ink);break;case 3:ellipse(345,198,42,42,'#5ab7ef',ink);path('M317 201 Q345 179 373 201',null,ink,8);break;case 4:for(const x of [196,345]){ellipse(x,198,42,42,'#5ab7ef',ink);path('M'+(x-25)+' 202 Q'+x+' 185 '+(x+25)+' 202',null,ink,7)}break;case 5:for(const x of [196,345]){rect(x-43,155,86,86,4,'#111824',ink);rect(x-33,165,21,21,1,'white')}break}
 if(s.eyes>=14)japanEyes(s.eyes,path,rect,ellipse,star);else if(s.eyes>=6)modernEyes(s.eyes,path,rect,ellipse,star);
 dye=true;switch(s.outfit){case 1:path('M113 336 Q256 375 407 336 L389 410 Q256 450 128 406 Z','#144cba');path('M205 355 L256 384 L307 355',null,'white',8);break;case 2:rect(169,350,174,62,12,'#f3f6ff',ink);rect(192,367,81,22,5,'#0052ff');ellipse(310,379,11,11,'#f2b83e');break;case 3:path('M103 329 Q256 377 409 329 L401 363 Q256 407 111 365 Z','#ef3a48');path('M280 368 L322 361 L335 428 L294 436 Z','#ef3a48');path('M290 410 L326 402 M292 420 L329 412',null,'#ffb1b1',4);break;case 4:path('M112 340 Q256 391 400 340 L384 411 Q256 450 128 411 Z','#0052ff');rect(230,388,52,12,3,'white');break;case 5:path('M114 342 Q256 382 398 342 L388 408 Q256 448 124 408 Z','#203254');path('M213 358 L256 408 L299 358 Z','white');path('M231 368 L256 378 L281 368 L281 390 L256 381 L231 390 Z','#e74054');break}
 if(s.outfit>=20)japanClothes(s.outfit,path,rect,ellipse,star);else if(s.outfit>=6)modernClothes(s.outfit,path,rect,ellipse,star);
 switch(s.hat){case 1:path('M117 140 Q126 56 240 51 Q355 46 376 136 L376 145 Q243 129 117 153 Z','#0052ff',ink,6);path('M117 153 Q224 123 376 145 Q412 154 419 172 Q344 194 243 154 Z','#0043be');rect(221,78,60,38,7,'white');rect(232,87,38,7,2,'#0052ff');rect(232,101,28,7,2,'#0052ff');break;case 2:path('M120 145 Q120 54 256 54 Q392 54 392 145 Z','#7847df');ellipse(256,56,24,24,'#b99cff',ink);rect(115,132,282,39,14,'#b99cff',ink);break;case 3:path('M125 139 Q155 48 260 25 Q353 34 405 102 L365 140 Q280 87 231 140 Z','#f43c4d',ink,6);ellipse(404,102,23,23,'white',ink);rect(112,127,270,48,19,'white',ink);break;case 4:path('M144 137 L126 62 L204 111 L256 42 L308 111 L386 62 L368 137 Z','#ffce55');rect(144,126,224,28,8,'#f4a72c',ink);ellipse(256,107,13,18,'#0052ff',ink);break;case 5:path('M114 213 Q93 81 256 81 Q419 81 398 213',null,ink,19);path('M114 213 Q93 81 256 81 Q419 81 398 213',null,'#0052ff',10);rect(97,186,42,77,16,'#0052ff',ink);rect(373,186,42,77,16,'#0052ff',ink);break}
 if(s.hat>=18)japanHats(s.hat,path,rect,ellipse,star);else if(s.hat>=6)modernHats(s.hat,path,rect,ellipse,star);
 dye=false;switch(s.extra){case 1:path('M394 266 L421 228 L411 259 L436 259 L403 301 L412 270 Z','#ffd44c',ink,3);break;case 2:path('M389 294 C363 271 391 258 399 275 C407 258 435 271 409 294 L399 306 Z','#ff6086',ink,3);break;case 3:ellipse(421,285,9,15,'#ffcf52',ink,4);break;case 4:star(108,263,17,'#fff',ink);star(419,294,15,'#fff',ink);break;case 5:rect(112,269,55,23,8,'#f4d1a0',ink,3);rect(130,273,19,15,4,'#fff4d2');break}
 if(s.extra>=24)japanExtras(s.extra,path,rect,ellipse,star);else if(s.extra>=6)modernExtras(s.extra,path,rect,ellipse,star);
 g.restore()
}

// Single-file ZIP (stored) for Android browsers that display JSON as text.
function archiveJSON(name, text) {
 const enc=new TextEncoder(),n=enc.encode(name),data=enc.encode(text)
 let crc=0xffffffff
 for(const b of data){crc^=b;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 crc=(~crc)>>>0
 const le=(v,size=2)=>Array.from({length:size},(_,k)=>(v>>>(k*8))&255)
 const common=[...le(20),...le(0),...le(0),...le(0),...le(33),...le(crc,4),...le(data.length,4),...le(data.length,4),...le(n.length),0,0]
 const local=new Uint8Array([80,75,3,4,...common,...n])
 const dir=new Uint8Array([80,75,1,2,20,0,...common,...new Uint8Array(14),...n])
 const end=new Uint8Array([80,75,5,6,0,0,0,0,1,0,1,0,...le(dir.length,4),...le(local.length+data.length,4),0,0])
 return new Blob([local,data,dir,end],{type:'application/zip'})
}
async function saveAvatarJSON(mode){
 const hint=$('exportHint'),name=filename()+'.json'
 try{
  draw($('avatar'),state)
  const text=JSON.stringify(createMeta(),null,2)
  $('cid').value='';$('cid').dispatchEvent(new Event('input'))
  const raw=$('rawData')
  raw.hidden=true
  if(mode==='copy'){
   try{await navigator.clipboard.writeText(text);hint.textContent='Copied. Paste into a plain text editor and save as '+name+'.'}
   catch{raw.value=text;raw.hidden=false;raw.focus();raw.select();hint.textContent='Select all and copy the text above. Save as '+name+'.'}
   return
  }
  if(mode==='shareZip'){
   const zip=filename()+'.zip',file=new File([archiveJSON(name,text)],zip,{type:'application/zip'})
   if(!navigator.canShare?.({files:[file]})){hint.textContent='ZIP sharing unavailable. Use Copy avatar JSON.';return}
   await navigator.share({files:[file],title:zip})
   hint.textContent='Check the chosen destination for '+zip+'. Extract it before uploading the JSON.'
   return
  }
  if(mode==='share'){
   const file=new File([text],name,{type:'application/json'})
   if(navigator.canShare?.({files:[file]})!==true)throw Error()
   await navigator.share({files:[file],title:name})
   hint.textContent='Check the chosen destination for '+name+'.'
  }else if(mode==='zip'){
   const zip=filename()+'.zip'
   exportBlob(archiveJSON(name,text),zip)
   hint.textContent='Download requested. If '+zip+' is missing, try Share ZIP or Copy avatar JSON. Upload only the extracted JSON.'
  }else{
   exportBlob(new Blob([text],{type:'application/octet-stream'}),name)
   hint.textContent='Check Downloads for '+name+'. If missing, use Download ZIP for Android or try Chrome.'
  }
 }catch(e){hint.textContent=e.name==='AbortError'?'Sharing cancelled.':'Try Copy avatar JSON or open this site in Chrome.'}
}
$('metadata').onclick=()=>saveAvatarJSON('file')
$('zipJson').onclick=()=>saveAvatarJSON('zip')
$('shareJson').hidden=!(navigator.share&&navigator.canShare)
$('shareJson').onclick=()=>saveAvatarJSON('share')

$('shareZip').hidden=!(navigator.share&&navigator.canShare)
$('shareZip').onclick=()=>saveAvatarJSON('shareZip')
$('copyData').onclick=()=>saveAvatarJSON('copy')

;(()=>{
 let steps=[],pos=-1,lastUpload=uploaded
 window.trackAvatar=()=>{
  if(lastUpload!==uploaded){steps=[];pos=-1;lastUpload=uploaded}
  const snap=JSON.stringify({state,adjust})
  if(steps[pos]!==snap){
   steps.splice(pos+1);steps.push(snap)
   if(steps.length>40)steps.shift()
   pos=steps.length-1
  }
  $('undo').disabled=pos<=0;$('redo').disabled=pos>=steps.length-1
 }
 function move(delta){
  const next=JSON.parse(steps[pos+=delta])
  state=next.state;adjust=next.adjust
  $('preset').value=''
  $('scale').value=adjust.scale;$('scaleValue').textContent=adjust.scale+'%'
  $('offsetX').value=adjust.x;$('offsetY').value=adjust.y
  render(false)
 }
 $('undo').onclick=()=>move(-1);$('redo').onclick=()=>move(1)
 window.trackAvatar()
})()
