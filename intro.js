/* The opening screen. It draws its own scene, then hands over to the city through window.town.
   me.png is a strip of nine 430x670 frames: holding the laptop, typing, blinking, then the free arm rising and waving. */
{
const $=i=>document.getElementById(i),{S,seed,woods,art,clamp,big,bigTreeArt,GL,PINK,GREEN,INK,hash}=town.kit;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,box=$('intro'),hi=$('hi'),cv=$('stage'),c=cv.getContext('2d'),fx=$('fx'),f2=fx.getContext('2d'),hv=$('her'),hx=hv.getContext('2d');
const rest=['top','tags','talk'].map($),FW=430,FH=670,FEET=655,MIDX=256,TOP=8,PETAL=['#f09ab8','#fbc0d2','#d9729a','#ffe3ea','#74b955'];
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
let W,H,Z,K,px,cx,feet,hz,tall,edge0,deck,lights=[],sky,scene,front,side,rail,on=true,t0=0,leaving=0,raf=0;

/* ---------- the view: sky, skyline, lake and bridge ---------- */
const paintSky=()=>S(W,H,(r,x)=>{
  const ramp=['#5fa4d8','#7db8e2','#a0cdea','#c4dfee','#e6e6e6','#fbdccb','#fcc6b4','#f9b1a8'].map(rgb),im=x.createImageData(W,H),sx=W*(side?.84:.82),sy=hz*.62;
  for(let y=0;y<H;y++)for(let i=0;i<W;i++){let v=clamp(y/hz,0,1)*(ramp.length-1);const q=Math.hypot(i-sx,y-sy);
    const k=Math.min(ramp.length-1,Math.floor(v+(BAYER[(y&3)*4+(i&3)]+.5)/16)),p=q<20?[255,247,220]:q<34&&BAYER[(y&3)*4+(i&3)]<(34-q)*1.1?[255,236,205]:ramp[k],o=(y*W+i)*4;im.data[o]=p[0];im.data[o+1]=p[1];im.data[o+2]=p[2];im.data[o+3]=255}
  x.putImageData(im,0,0)},null);
// every tower gets its own height, top and glass. Windows that blink are remembered in "lights".
const SKINS=[['#e9edf2','#c6cfdb','blue'],['#53618a','#414d72','navy'],['#f3e4d6','#d8c3b0','teal'],['#7c8fae','#65779a','blue'],['#dfe6ee','#b9c5d4','rose'],['#3f4a70','#323b5c','teal'],['#efd9d3','#d2b6b0','rose'],['#cfdbe6','#aebfd0','navy']];
const TOWERS=[.44,.9,.3,.66,1,.52,.22,.8,.38,.95,.58,.27,.74,.48,.86,.34];
const paintScene=()=>S(W,H,(r,x)=>{
  const R=seed(31);lights=[];
  for(let i=-6;i<W;){const w=10+R()*16|0,h=hz*(.16+R()*.42)|0;r(i,hz-h,w,h,'#b9cfe2');r(i+w-3,hz-h,3,h,'#aac2d8');if(R()>.6)r(i+(w>>1),hz-h-9,1,9,'#aac2d8');for(let y=hz-h+4;y<hz-4;y+=4)for(let k=2;k<w-4;k+=3)if(R()>.5)r(i+k,y,1,2,'#d3e3ef');i+=w+(R()*3|0)}
  const glass=(i,y,w,h,[a,b,g],lit=1)=>{const c=GL[g];r(i,y,w,h,a);r(i+w-3,y,3,h,b);for(let q=y+3;q<y+h-3;q+=4)for(let m=2;m<w-4;m+=3){const u=(m+(q-y)*.6)%44;r(i+m,q,2,3,u<8?c[2]:R()>.7?c[1]:c[0]);const z=R();if(lit&&z>.86)lights.push([i+m,q,2,3,1.2+R()*5,R()*9])}};
  for(let i=-14,n=0;i<W+10;n++){const h=Math.round((hz-12)*TOWERS[n%16]*(.94+R()*.06)),w=(h>hz*.6?24:32)+R()*18|0,k=SKINS[(n*3+(n>>3))%8],[a,b]=k,y=hz-h,m=i+(w>>1),type=n%8;
    if(type===1){glass(i,y+h*.42|0,w,h-(h*.42|0),k);glass(i+4,y+h*.18|0,w-8,h*.24+1|0,k);glass(i+8,y,w-16,h*.18+1|0,k);r(m,y-16,1,16,b)}
    else if(type===3){for(let j=0;j<14;j++)r(i,y+j,Math.round(w*(j+1)/14),1,j%4===3?b:a);glass(i,y+14,w,h-14,k)}
    else if(type===4){for(let j=0;j<h;j++){const u=Math.round(w/2*Math.min(1,.28+.72*Math.pow(j/h,.55)));r(m-u,y+j,u*2,1,a);r(m+u-3,y+j,3,1,b)}const c=GL[k[2]];for(let q=y+8;q<hz-3;q+=4){const u=Math.round(w/2*Math.min(1,.28+.72*Math.pow((q-y)/h,.55)));for(let e=-u+2;e<u-4;e+=3){r(m+e,q,2,3,(e+q)%31<6?c[2]:R()>.7?c[1]:c[0]);if(R()>.88)lights.push([m+e,q,2,3,1.2+R()*5,R()*9])}}r(m-1,y-22,2,22,b)}
    else if(type===6){for(let j=0;j<8;j++){const u=Math.round(w/2*Math.sqrt(1-((8-j)/8.5)**2));r(m-u,y-8+j,u*2,1,a)}glass(i,y,w,h,k)}
    else if(type===7){const v=w/2-3|0;glass(i,y,v,h,k);glass(i+v+5,y+12,v,h-12,k);r(i+v,y+h*.4|0,6,4,a);r(i+v,y+h*.62|0,6,4,a)}
    else{glass(i,y,w,h,k);r(i,y-2,w,2,'#fffaf1');r(i+4,y-6,8,5,b);if(type===2){r(i+3,y-20,w-6,17,INK);r(i+4,y-19,w-8,15,'#1f3048');[5,8,6,11,13].forEach((v,z)=>{if(8+z*5<w-6)r(i+7+z*5,y-5-v,3,v,z===4?'#ff7ab0':'#5fe3e0')})}if(type===5){r(m,y-13,1,12,b);r(m-5,y-10,11,1,b)}}
    i+=w+(R()*7-1|0)}
  // low buildings and trees by the water, so the towers read as tall
  for(let i=-3;i<W;){const w=12+R()*16|0,h=7+R()*9|0,q=['#f4ebe0','#e3b9a4','#d9e2ea','#c9ced9'][R()*4|0];r(i,hz-h,w,h,q);r(i,hz-h,w,1,'#ffffff');for(let k=2;k<w-2;k+=3)r(i+k,hz-h+3,2,2,R()>.4?'#7fa9c6':'#ffe39a');i+=w+(R()*9|0)}
  for(let i=-4;i<W;i+=5){if(R()<.3)continue;const h=4+R()*4|0,p=R()>.82;r(i,hz-h,7,h,p?'#d98aa8':'#4f9358');r(i+1,hz-h-1,4,2,p?'#f0aec4':'#6bb062')}
  // the lake
  for(let y=hz;y<edge0+2;y++){const v=(y-hz)/(edge0-hz);r(0,y,W,1,['#86bedb','#7ab4d4','#6da9cd','#61a0c6'][Math.min(3,v*4|0)])}
  for(let k=0;k<W*.8;k++){const y=hz+2+R()*(edge0-hz)|0;r(R()*W|0,y,2+R()*8|0,1,R()>.5?'#a9d3e6':'#f7cfc6')}
  // one bridge, from one edge of the screen to the other
  const py=[.1,.5,.9].map(v=>Math.round(v*W)),up=Math.round(tall*.3),half=Math.round(W*.2);
  for(const p of py)for(let k=1;k<=11;k++)for(const d of[-1,1]){const n=half*k/11,y0=deck-up+k*2;for(let i=0;i<=n;i++)r(p+d*Math.round(i),Math.round(y0+(deck-y0)*i/n),1,1,'#fdf8f2')}
  for(const p of py){for(let y=-up-4;y<tall*.09;y++){r(p-2,deck+y,2,1,'#fffaf1');r(p+1,deck+y,2,1,'#c9c5d2')}r(p-2,deck-up-6,5,3,'#fffaf1');r(p-2,deck-(up>>1),5,2,'#e8e4e6')}
  r(0,deck,W,3,'#eeeaea');r(0,deck+3,W,2,'#9a97a8');for(let i=16;i<W;i+=38)if(py.every(p=>Math.abs(p-i)>9)){const d=Math.round(tall*.075);r(i,deck+5,3,d,'#d5d1d9');r(i+2,deck+5,1,d,'#b3afbd')}
},null);
const paintFront=()=>S(W,H,(r,x)=>{
  const R=seed(12),e=edge0,rh=Math.round(tall*.27),vx=W*.5,vy=hz-tall*.35;
  // promenade, narrowing into the distance
  r(0,e,W,H-e,'#e4dcd6');const rows=[];for(let y=e+3,h=3;y<H;y+=h,h=Math.ceil(h*1.42))rows.push([y,h]);
  rows.forEach(([y,h],n)=>{for(let k=-60;k<60;k++){const a=(k+(n%2)*.5)*tall*.3;for(let j=0;j<h&&y+j<H;j++){const f=(y+j-vy)/(feet-vy),X=Math.round(vx+a*f),X2=Math.round(vx+(a+tall*.3)*f);if(X2<0||X>W)continue;if(j===0){const z=hash(k,n,4);if(z>.62)r(Math.max(0,X),y,Math.min(W,X2)-Math.max(0,X),h,z>.82?'#ddd3cd':'#ece5df')}r(X,y+j,1,1,'#cbc1be')}}r(0,y,W,1,'#cbc1be')});
  // railing at hip height, with flowers along its foot
  for(let i=-5;i<W;i+=Math.round(tall*.05)){r(i,e-rh+4,1,rh-2,'#f4f1ee')}
  for(let i=Math.round(tall*.12);i<W;i+=Math.round(tall*.42)){r(i-2,e-rh-2,5,rh+4,'#fffaf1');r(i+2,e-rh-2,1,rh+4,'#b9b5c2');r(i-3,e-rh-4,7,2,'#a32a4c')}
  r(0,e-rh,W,3,'#fffaf1');r(0,e-rh+3,W,1,'#b9b5c2');r(0,e-5,W,1,'#f4f1ee');
  r(0,e-6,W,8,'#4f9358');for(let i=0;i<W;i+=2){const h=1+R()*6|0;r(i,e-6-h,3,h+2,R()>.4?'#5fa75c':'#7cc066');if(R()>.62)r(i,e-7-h,2,2,PETAL[R()*4|0])}r(0,e+2,W,1,'#fffaf1');r(0,e+3,W,1,'#b9b0b4');
  // the grown-up tree: its branches start above her head
  const k=tall/(side?94:W<250?150:118),tr=bigTreeArt(1,k,.7,side?1:-1),bx=side?cx-tall*.58:-W*.04,by=Math.round(feet-tall*.075);
  r(Math.round(bx-k*19),by-2,Math.round(k*38),6,'#c9beb9');r(Math.round(bx-k*17),by-1,Math.round(k*34),4,'#7a5644');x.drawImage(tr,Math.round(bx-tr.width/2),by+4-tr.height);
  for(let i=0;i<90;i++)r(Math.round(bx+(R()-.35)*tall*1.5),Math.round(e+6+R()*(H-e)),2,1,PETAL[R()*4|0]);
},null);

/* ---------- moving parts ---------- */
const puff=[S(74,22,r=>{r(8,11,58,8,'#ffffff');r(18,5,22,9,'#ffffff');r(38,8,20,8,'#ffffff');r(3,15,68,4,'#f3ecf0')},null),S(46,14,r=>{r(6,6,34,6,'#ffffff');r(14,2,15,6,'#ffffff');r(2,9,42,3,'#f3ecf0')},null)];
const clouds=[[.1,.1,0,.011],[.55,.06,1,.018],[.85,.2,0,.008]];
const metro=S(170,9,r=>{for(let i=0;i<5;i++){r(i*34,0,33,8,'#fffaf1');r(i*34,0,33,1,'#c9cfda');r(i*34,6,33,1,'#a32a4c');for(let k=3;k<30;k+=5)r(i*34+k,2,3,3,'#4f8fbd');r(i*34+4,8,4,1,INK);r(i*34+25,8,4,1,INK)}r(166,1,3,4,'#4f8fbd')},null);
// two loose flocks: [x, y, size, wing beat]
const flock=[[0,0,3,0],[-11,5,3,.3],[-20,11,2,.7],[-12,-6,2,.5],[-31,15,2,.1],[13,-7,2,.9]],birds=[[.5,.07,13],[.86,.2,9]];
const R=seed(77),drift=Array.from({length:20},(_,i)=>({x:R(),y:R(),v:10+R()*10,k:i})),burst=Array.from({length:60},(_,i)=>({a:R()*6.28,h:R(),q:50+R()*70,k:i}));
const petal=(x,y,k,t)=>{f2.fillStyle=PETAL[k%5];const f=(t*5+k|0)%3;f2.fillRect(Math.round(x),Math.round(y),f?3:2,f===2?1:2)};
// hold, then the hand lifts off the keyboard, waves and goes back to typing
const WAVE=[3,4,5,6,7,8,7,6,5,6,7,8,7,6,5,6,7,8,7,6,5,4,3];let shownKey='';
const her=(t,seen)=>{
  const w=(t-1)%7.5,n=Math.floor(w/.095);let fr=0;
  if(!calm&&t>1){if(n<WAVE.length)fr=WAVE[n];else if(t%3.3>3.16)fr=2;else if(w>3.2&&w<6.6)fr=Math.floor(w/.16)%2}
  if(calm)fr=6;
  const key=fr+'|'+K;
  if(key!==shownKey){shownKey=key;hx.imageSmoothingEnabled=false;hx.clearRect(0,0,hv.width,hv.height);hx.drawImage(big,fr*FW,0,FW,FH,0,0,hv.width,hv.height);}
  c.fillStyle='#26233838';for(let j=-5;j<=5;j++){const k=Math.round(px*.5*seen*Math.sqrt(1-(j/5.5)**2));c.fillRect(cx-k+3,feet-3+j,k*2,1)}
};
/* petals that sweep across to cover the screen, then clear to show the city */
const CELL=18,WIPE=['#f09ab8','#fbc0d2','#e58aab','#ffe3ea','#74b955','#d9729a'],cover=(p,back)=>{const nx=Math.ceil(W/CELL)+2,ny=Math.ceil(H/CELL)+2,Q=seed(5);
  for(let j=-1;j<ny;j++)for(let i=-1;i<nx;i++){const n=Q(),n2=Q(),s=(i/nx)*.5+(1-j/ny)*.12+n*.13;let k=clamp((p-s)/.25,0,1);if(back)k=1-k;if(k<=0)continue;
    const a=Math.round(k*(CELL+3)),x=i*CELL+9,y=j*CELL+9;f2.fillStyle=WIPE[n2*6|0];for(let d=-a;d<=a;d++){const w=a-Math.abs(d);f2.fillRect(x-w,y+d,w*2+1,1)}}};

const draw=now=>{raf=0;if(!on)return;t0||=now;const t=(now-t0)/1000,q=leaving?(now-leaving)/650:0;
  c.clearRect(0,0,W,H);f2.clearRect(0,0,W,H);if(q>=1)hv.style.display='none';
  if(q<1){
    c.drawImage(sky,0,0);for(const[a,b,k,v]of clouds)c.drawImage(puff[k],Math.round(((a+(calm?0:t)*v*.35)%1.25)*W-74),Math.round(b*H));
    c.drawImage(scene,0,0);
    // windows switch on and off, each in its own time
    for(const[X,Y,w,h,p,o]of lights)if(calm||(t+o)%p<p*.55){c.fillStyle='#ffe08a';c.fillRect(X,Y,w,h)}
    if(!calm){c.drawImage(metro,Math.round((t*38+W*.62)%(W+230))-172,deck-9);
      for(let i=0;i<30;i++){const X=hash(i,1,7)*W,Y=hz+3+hash(i,2,7)*(edge0-hz-8);if((t*1.3+i*.37)%2>1){c.fillStyle='#e6f6ff';c.fillRect(X|0,Y|0,3+(i%4),1)}}}
    c.fillStyle='#3f4a70';birds.forEach(([a,b,v],n)=>{const X=(a*W+(calm?W*.6:t*v))%(W+90)-30,Y=b*H+Math.sin(t*.5+n)*5;for(const[u,w,z,o]of flock){const q=calm?1:Math.sin((t*7+o*6)),x=Math.round(X+u),y=Math.round(Y+w),d=q>.3?-1:q<-.3?1:0;c.fillRect(x,y,1,1);for(let e=1;e<=z;e++){const g=y+Math.round(d*e*.7);c.fillRect(x-e,g,1,1);c.fillRect(x+e,g,1,1)}}});
    c.drawImage(front,0,0);her(t,calm?1:clamp((t-.4)/.25,0,1));
    if(!calm){for(const f of drift){const y=(f.y*H+t*f.v)%(H+12)-6;petal(((f.x*W+Math.sin(t*.8+f.k)*14+t*6)%(W+10)+W+10)%(W+10)-5,y,f.k%4,t)}
      const g=(t-.5)/.95;if(g>0&&g<1)for(const l of burst){const e=1-(1-g)**3;petal(cx+Math.cos(l.a)*l.q*e*px*.012,feet-px*1.35+Math.sin(l.a)*l.q*e*px*.013+g*g*px*.5,l.k,t)}}
  }
  if(leaving){if(q>=1&&!box.classList.contains('out')){box.classList.add('out');document.body.classList.remove('intro');for(const e of rest)e.inert=false}
    if(q>=2){finish();return}cover(q<1?q:q-1,q>=1)}
  if(!calm||leaving)raf=requestAnimationFrame(draw)};
const redraw=()=>{if(!raf)raf=requestAnimationFrame(draw)};

/* ---------- layout ---------- */
const layout=()=>{if(!on)return;const w=innerWidth,h=innerHeight,dpr=Math.max(1,devicePixelRatio||1),st=1/Math.round(dpr),snap=v=>Math.max(st,Math.floor(v/st+.001)*st);side=w>=740&&w>h*.95;box.classList.toggle('stack',!side);
  // K: css pixels for one pixel of me.png. Six of those make one block, and blocks stay whole on screen.
  let bottom,mid;
  if(side){K=snap(Math.min((h-30)/134,w/150))/6;const bw=Math.min(w>1700?700:520,w*.44),l=250*K,rt=196*K;
    mid=Math.max(l*.8,Math.min(w*.27,w-rt-34-bw));bottom=h-Math.max(12,Math.min(44,(h-FH*K)*.2));const left=mid+rt+20;
    hi.style.cssText=`left:${left}px;width:${Math.min(bw,w-left-14)}px;top:0`;const top=Math.max(12,Math.min(h*.045,40)),face=bottom-(FEET-105)*K;hi.style.top=top+'px';hi.style.setProperty('--tail',Math.max(20,Math.min(face-top-24,hi.offsetHeight-80))+'px')}
  else{hi.style.cssText=`left:12px;right:12px;bottom:14px;margin:auto;max-width:560px`;const bh=hi.offsetHeight+14;K=snap(Math.min(w/68,(h-bh-24)/94))/6;
    mid=w/2+10*K;bottom=Math.max((FEET-TOP)*K+14,h-bh-14)}
  Z=Math.max(1,Math.round(K*2.3));W=Math.ceil(w/Z);H=Math.ceil(h/Z);cx=Math.round(mid/Z);feet=Math.round(bottom/Z);px=200*K/Z;
  const D=Math.round(dpr);hv.width=Math.round(FW*K*D);hv.height=Math.round(FH*K*D);hv.style.width=hv.width/D+'px';hv.style.height=hv.height/D+'px';hv.style.left=Math.round((mid-MIDX*K)*D)/D+'px';hv.style.top=Math.round((bottom-FEET*K)*D)/D+'px';shownKey='';
  fx.width=W;fx.height=H;fx.style.width=W*Z+'px';fx.style.height=H*Z+'px';
  tall=Math.round((FEET-TOP)*K/Z);hz=Math.round(feet-tall*.47);edge0=Math.round(feet-tall*.17);deck=Math.round(hz-tall*.045);
  cv.width=W;cv.height=H;cv.style.width=W*Z+'px';cv.style.height=H*Z+'px';sky=paintSky();scene=paintScene();front=paintFront();redraw()};

/* ---------- start and finish ---------- */
const keys=e=>{e.stopImmediatePropagation();if(e.key==='Enter'&&document.activeElement!==$('start'))go()};
const finish=()=>{on=false;box.remove();document.body.classList.remove('intro');for(const e of rest)e.inert=false;removeEventListener('keydown',keys,true);removeEventListener('resize',layout);town.begin()};
const go=()=>{if(leaving)return;try{sessionStorage.setItem('town-seen','1')}catch{}if(calm)return finish();$('start').disabled=true;hi.classList.add('wait');leaving=performance.now();redraw()};
let seen=false;try{seen=performance.getEntriesByType('navigation')[0]?.type==='back_forward'&&sessionStorage.getItem('town-seen')==='1'}catch{}
const boot=()=>{
  if(seen)return finish();
  for(const e of rest)e.inert=true;
  addEventListener('keydown',keys,true);addEventListener('resize',layout);$('start').onclick=go;
  layout();document.fonts?.ready.then(layout);
  const el=$('hello'),s=el.textContent;
  if(calm)hi.classList.remove('wait');
  else{const a=document.createElement('span'),z=document.createElement('span');z.style.opacity=0;z.textContent=s;el.replaceChildren(a,z);el.setAttribute('aria-label',s);
    setTimeout(()=>{hi.classList.remove('wait');let i=0;const id=setInterval(()=>{i+=2;a.textContent=s.slice(0,i);z.textContent=s.slice(i);if(i>=s.length)clearInterval(id)},24)},950)}
  box.focus({preventScroll:true});
};
try{if(big.complete&&big.width)boot();else{big.addEventListener('load',boot);big.addEventListener('error',finish)}}catch(e){console.error(e);finish()}
}
