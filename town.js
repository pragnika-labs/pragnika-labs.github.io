/* The city: art, streets, movement and the project panels. */
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),T=16,MW=52,MH=40,PW=MW*T,PH=MH*T,INK='#262338';
const seed=s=>()=>(s=(s*16807)%2147483647)/2147483647;

/* ---------- drawing helpers ---------- */
const S=(w,h,f,line=INK)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});
  f((a,b,w2,h2,col)=>{x.fillStyle=col;x.fillRect(a,b,w2,h2)},x);if(line)edge(c,x,line);return c};
const edge=(c,x,col)=>{const w=c.width,h=c.height,d=x.getImageData(0,0,w,h).data,on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&d[(j*w+i)*4+3]>200;x.setTransform(1,0,0,1,0,0);x.fillStyle=col;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i,j,1,1)};
const blob=(r,cx,cy,rx,ry,col)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++){const k=1-((y-cy)/ry)**2;if(k<=0)continue;const w=Math.round(rx*Math.sqrt(k));if(w)r(Math.round(cx-w),y,w*2,1,col)}};

/* ---------- the small Pragnika who walks around ---------- */
const LOOKS={K:'#1b1318',h:'#35272d',g:'#4b373d',l:'#94756b',s:'#edb88f',S:'#f8d2ae',d:'#d2966e',e:'#1b1318',p:'#f09c8a',m:'#c8665c',t:'#a62f45',T:'#7b1d31',u:'#cb4f62',j:'#5277ad',J:'#3a5686',o:'#74473a'};
const SHEET={
front:['......KKKKKKKK......','....KKhhhhhhhhKK....','...KhhhhhhhhhhhhK...','..KhhhgghhhhgghhhK..','..KhhlhlhhhhlhlhhK..','.KhhlhlhhSShhlhlhhK.','.KhhhhhhsSSshhhhhhK.','.KhhhhhssSSsshhhhhK.','.KhhhdssssssssdhhhK.','.KhhhssessssesshhhK.','.KhhhssessssesshhhK.','.KhhhpsessssesphhhK.','.KhhhppssmmsspphhhK.','.KhhhKssssssssKhhhK.','.KhhhhKKssssKKhhhhK.','.KhghKtussssutKhghK.','..KhKtttussutttKhK..','..KhKtTttttttTtKhK..','..KKKtTttuuttTtKKK..','...KuuKttttttKuuK...','...KssKTTTTTTKssK...'],
back:['......KKKKKKKK......','....KKhhhhhhhhKK....','...KhhhhhhhhhhhhK...','..KhhhgghhhhgghhhK..','..KhhlhlhhhhlhlhhK..','.KhhlhlhhhhhhlhlhhK.','.KhhhhhhhhhhhhhhhhK.','.KhhhhhhhhhhhhhhhhK.','.KhhghhhhhhhhhhghhK.','.KhhghhhhhhhhhhghhK.','.KhhghhhghhghhhghhK.','.KhhghhhghhghhhghhK.','.KhhghhhghhghhhghhK.','.KhhhhhhghhghhhhhhK.','.KhhhhhhghhghhhhhhK.','..KhhghhhghhghhghK..','..KhhhhhhhhhhhhhhK..','..KtKhhhhhhhhhhKtK..','..KtTKhhhhhhhhKTtK..','...KuKKKKKKKKKKuK...','...KsKTTTTTTTTKsK...'],
side:['......KKKKKKKK......','....KKhhhhhhhhKK....','...KhhhhhhhhhhhhK...','...KhhgghhhhhhhhK...','..KhhlhlhhhhhhlhhK..','..KhlhlhhhhhhhhhhK..','..KhhhhhhhhhhhsShK..','..KhhhhhhhhhhssSsK..','..KhhhhhhhhhdssssK..','..KhhghhhhhssssesK..','..KhhghhhhhssssesK..','..KhhghhhhhssssesK..','..KhhghhhhhsppssmK..','..KhhghhhhhhssssK...','..KhhhhhhhhKdsKK....','...KhghhhKttttuK....','...KhghhKttTTttK....','...KhhhhKttTTttK....','....KhhKtttTTttK....','.....KKKttuuuttK....','.......KTTssTTTK....'],
legs:['....KKjjjjjjjjKK....','.....KjjjJJjjjK.....','.....KjjjKKjjjK.....','.....KjjjKKjjjK.....','....KjjjjKKjjjjK....','....KooooKKooooK....','.....KKKK..KKKK.....'],
stand:['.......KjjjjjjK.....','........KjjjjK......','........KjjjjK......','........KjjjjK......','.......KjjjjjK......','.......KooooooK.....','........KKKKKK......'],
stride:['.......KjjjjjjK.....','.......KjjjjjjK.....','......KJJJjjjjK.....','......KJJJKjjjK.....','......KJJJKjjjK.....','......KoooKooooK....','.......KKK.KKKK.....']};
const body=(dir,step)=>S(20,29,(r,x)=>{
  const side=dir===1||dir===2,go=step%2,put=(rows,dy,from=0,to=20,swap)=>rows.forEach((row,j)=>{for(let i=from;i<to;i++){let k=row[i];if(k==='.')continue;if(swap)k=k==='j'?'J':k==='J'?'j':k;r(i,j+dy,1,1,LOOKS[k])}});
  if(dir===1){x.translate(20,0);x.scale(-1,1)}
  if(go)put([(side?SHEET.stride:SHEET.legs)[0]],21,0,20,side&&step===3);
  if(side)put(go?SHEET.stride:SHEET.stand,22,0,20,step===3);
  else{put(SHEET.legs.slice(0,2),22);const L=SHEET.legs.slice(2);put(L,24-(step===1?1:0),0,10);put(L,24-(step===3?1:0),10,20)}
  put(side?SHEET.side:dir===3?SHEET.back:SHEET.front,go?0:1);
},null);
const me=[0,1,2,3].map(d=>[0,1,2,3].map(s=>body(d,s)));
const big=new Image(),mug=new Image();
const face=shut=>{const g=$('face').getContext('2d');g.clearRect(0,0,168,168);if(mug.width)g.drawImage(mug,shut?168:0,0,168,168,0,0,168,168)};
mug.onload=()=>face();mug.src='face.png';

/* ---------- trees: every leaf pixel is lit as if the clumps were round ---------- */
const GREEN=['#1f5a3c','#2f7a45','#4a9a4c','#74b955','#a8d86a'],PINK=['#b34f7c','#d9729a','#f09ab8','#fbc0d2','#ffe3ea'];
const hash=(x,y,s)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const canopy=(x,balls,sd,bloom,top,span)=>{ // balls: [x, y, radius]
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[a,b,q]of balls){x0=Math.min(x0,a-q-2);x1=Math.max(x1,a+q+2);y0=Math.min(y0,b-q-2);y1=Math.max(y1,b+q+2)}
  x0=Math.max(0,x0|0);y0=Math.max(0,y0|0);x1=Math.min(x.canvas.width,x1+1|0);y1=Math.min(x.canvas.height,y1+1|0);if(x1<=x0||y1<=y0)return;
  const w=x1-x0,im=x.getImageData(x0,y0,w,y1-y0),d=im.data,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=GREEN.map(rgb),B=PINK.map(rgb);
  // each clump is broken into smaller tufts, so the edge and the shading look leafy
  const tuft=balls.flatMap(([a,b,q],k)=>q<9?[[a,b,q]]:[[a,b,q*.8],...Array.from({length:q>26?10:7},(_,j)=>{const g=j/(q>26?10:7)*6.283+hash(k,j,sd)*.7,e=.56+hash(k,j,sd+1)*.2;return[a+Math.cos(g)*q*e,b+Math.sin(g)*q*e,q*(.32+hash(k,j,sd+2)*.16)]})]);
  for(let k=tuft.length;k--;){const[a,b,q]=tuft[k];if(q<20)continue;tuft.splice(k,1,[a,b,q*.78],...Array.from({length:8},(_,j)=>{const g=j*.785+hash(k,j,sd+7)*.8;return[a+Math.cos(g)*q*.66,b+Math.sin(g)*q*.66,q*(.34+hash(k,j,sd+8)*.14)]}))}
  for(let y=y0;y<y1;y++){const row=tuft.filter(b=>Math.abs(b[1]-y)<b[2]+3);for(let i=x0;i<x1;i++){const n=hash(i+(y>>1&1)>>1,y>>1,sd),m=hash(i,y,sd+9);let z=-1,L=0;
    for(const[a,b,q]of row){const u=i-a,v=y-b,e=q-1+n*2.6,D=u*u+v*v;if(D>e*e)continue;const h=Math.sqrt(Math.max(0,q*q-D)),zz=h+v*.35;if(zz>z){z=zz;L=(-u*.42-v*.72+h*.5)/q}}
    if(z<0)continue;const g=L+(top+span*.5-y)/span*.38+(n-.5)*.62+(m-.5)*.12,t=g<-.22?0:g<.12?1:g<.48?2:g<.86?3:4;
    const c=bloom&&hash(i>>2,y>>2,sd+3)*.55+hash(i>>1,y>>1,sd+5)*.45<bloom?B[t]:A[t],o=((y-y0)*w+i-x0)*4;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255}}
  x.putImageData(im,x0,y0)};
// the big tree. q runs from sapling (0.1) to full grown (1); each clump: x, y, radius, when it sprouts
const CLUMP=[[0,-96,31,0],[-29,-88,27,.16],[30,-88,27,.18],[0,-72,27,.24],[-15,-118,24,.3],[18,-119,24,.33],[-53,-74,23,.4],[54,-74,23,.42],[-33,-62,21,.46],[34,-62,21,.48],[-43,-107,20,.56],[45,-106,20,.58],[1,-137,18,.62],[-67,-58,16,.7],[68,-58,16,.72],[-14,-54,16,.74],[17,-54,16,.76],[-66,-88,14,.8],[68,-88,14,.82]];
const bigTreeArt=(q,k,bloom,flip=1)=>{const s=k*(.14+.86*q),w=Math.ceil(184*s)+6,h=Math.ceil(162*s)+6,ox=w/2,oy=h-4;return S(w,h,(r,x)=>{
  const limb=(ax,ay,bx,by,wa,wb)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)*s*1.6)+1;for(let i=0;i<=n;i++){const f=i/n,wd=Math.max(1,(wa+(wb-wa)*f)*s*(.35+.65*q)),X=ox+(ax+(bx-ax)*f+Math.sin(f*3.1)*3*flip)*s,Y=oy+(ay+(by-ay)*f)*s;r(Math.round(X-wd/2),Math.round(Y),Math.round(wd)||1,2,'#6b4a3f');if(wd>3){r(Math.round(X-wd/2),Math.round(Y),Math.max(1,Math.round(wd*.22)),2,'#8f6a56');r(Math.round(X+wd*.2),Math.round(Y),Math.max(1,Math.round(wd*.3)),2,'#4c332f')}}};
  if(q>.5)for(const d of[-1,1])limb(d*5,-10,d*13,0,8,3);
  limb(0,0,0,-58,17,11);if(q>.2){limb(0,-46,-32,-84,9,4);limb(0,-46,32,-84,9,4)}limb(0,-56,2,-104,9,4);if(q>.4){limb(-14,-62,-54,-72,6,3);limb(14,-62,54,-72,6,3)}
  const b=CLUMP.map(([a,y,R,at])=>{const f=clamp((q-at+.09)/.2,0,1);return[ox+a*s*flip,oy+y*s,R*s*(.4+.6*f),f]}).filter(b=>b[3]>0&&b[2]>1);
  canopy(x,b,11,bloom,oy-156*s,150*s);
},'#1f3a34')};
const street=(n,pink)=>S(38,52,(r,x)=>{const R=seed(n*771+3);r(17,32,4,18,'#6b4a3f');r(20,32,1,18,'#4c332f');r(17,32,1,18,'#8f6a56');canopy(x,[[19,17,13],[10,22,8+R()*2],[28,22,8+R()*2],[14,12,8],[24,11,8],[19,27,9]],n,pink?.72:0,3,34)},'#1f3a34');
const woods=[street(1),street(2),street(3,1),street(4)];

/* ---------- city buildings ---------- */
const win=(r,x,y,w=8,h=9,lit)=>{r(x,y,w,h,INK);r(x+1,y+1,w-2,h-2,lit?'#ffe39a':'#8cc1dc');r(x+1,y+1,w-2,2,lit?'#fff3cc':'#c5e4f0');r(x+1,y+h-3,2,2,lit?'#f4c86c':'#6fa6c6')};
const awn=(r,x,y,w,a,b='#fffaf1')=>{for(let i=0;i<w;i++){const c=(i/5|0)%2?b:a;r(x+i,y,1,8,c);if(i%5>0&&i%5<4)r(x+i,y+8,1,2,c)}r(x,y,w,1,INK)};
const board=(r,x,y,w,h,c='#fffaf1')=>{r(x,y,w,h,INK);r(x+1,y+1,w-2,h-2,c)};
const shop=(r,x,y,w,h)=>{r(x,y,w,h,INK);r(x+1,y+1,w-2,h-2,'#8cc1dc');r(x+1,y+1,w-2,3,'#c5e4f0');for(let i=0;i<h-6;i++)if(w-9-i*.6>1)r(x+w-7-(i*.6|0),y+2+i,3,1,'#b4dbea');r(x+1,y+h-4,w-2,3,'#e8d9b8')};
const glassDoor=(r,x,y,w=14,h=19)=>{r(x,y-h,w,h,INK);r(x+1,y-h+1,w-2,h-1,'#a9d5e6');r(x+(w>>1),y-h+1,1,h-1,INK);r(x+2,y-h+3,2,h-7,'#d7eef5');r(x+(w>>1)-2,y-9,1,4,'#fffaf1');r(x+(w>>1)+2,y-9,1,4,'#fffaf1')};
const plant=(r,x,y)=>{r(x,y-4,6,4,'#c06a4a');r(x-1,y-9,8,5,'#3f8c4a');r(x+1,y-11,4,3,'#74b955')};
// w and h are the front wall; the roof is seen from slightly above
const block3=(w,h,wall,o,draw)=>{const lit=[],im=S(w+8,h+(o.rd||14)+(o.top||12)+4,r=>{
  const X=4,tp=o.top||12,rd=o.rd||14,Y=tp+rd+2,[wa,wd,wl]=wall,R=seed(w*31+h*7),roof=o.roof||'#d8d5d6';
  r(X,tp+2,w,rd,roof);r(X,tp+2,w,2,'#f6f3ef');r(X,tp+2,2,rd,'#f6f3ef');r(X+w-2,tp+2,2,rd,'#b3b0b8');r(X,tp+rd,w,2,'#b3b0b8');
  if(!o.bare){r(X+6,tp-1,11,9,'#a7abb5');r(X+6,tp-1,11,2,'#d6d9de');for(let i=0;i<3;i++)r(X+8+i*3,tp+3,2,3,'#7d828f');if(w>44&&!o.sign){r(X+w-20,tp+1,12,7,'#c3c6cd');r(X+w-20,tp+1,12,2,'#e6e8eb');r(X+w-15,tp-8,1,9,'#7d828f')}}
  r(X,Y,w,h,wa);r(X,Y,1,h,wl);r(X+w-4,Y,4,h,wd);
  if(o.glass){const[a,b,c,m]=o.glass;for(let j=0;(j+1)*8<h-(o.g||0);j++)for(let i=0;(i+1)*7<w-3;i++){const u=(i*7+j*5)%64,k=u<13?c:R()>.62?b:a;r(X+3+i*7,Y+3+j*8,6,6,k);r(X+3+i*7,Y+3+j*8,6,1,m);if(R()>.84)lit.push([X+4+i*7,Y+5+j*8,4,3,2+R()*6,R()*9])}}
  if(o.win){const[sx,sy,ww,off=0]=o.win;for(let j=0;(j+1)*sy<h-(o.g||0)+4;j++)for(let i=0;(i+1)*sx<w+2;i++)win(r,X+3+off+i*sx,Y+4+j*sy,ww,9,R()>.7)}
  r(X,Y+h-3,w,3,'#8d8f9c');if(draw)draw(r,X,Y,w,h,tp);
});im.lit=lit;return im};
const GL={blue:['#4f8fbd','#5fa0cb','#a5d3ea','#79b4d8'],teal:['#3f8f97','#4fa1a6','#a4dcd8','#6cb8b8'],navy:['#3d5f94','#4a70a8','#93b9e2','#5f86bd'],rose:['#a8789a','#b98aaa','#ecc6d6','#caa0bb']};
const white=['#eeebe7','#cdc9cb','#ffffff'],sand=['#ecd9bd','#cfb795','#f8ead2'],clay=['#d98a68','#b56a4c','#eda685'],grey=['#8f97a8','#717889','#aab2c1'],deep=['#3b3f5c','#2b2e47','#51567a'],plum=['#4d3566','#37254c','#664a84'];
const lobby=c=>(r,x,y,w,h)=>{r(x,y+h-24,w,21,c);r(x,y+h-25,w,1,'#fffaf1');shop(r,x+4,y+h-21,(w>>1)-13,17);shop(r,x+(w>>1)+9,y+h-21,(w>>1)-13,17);glassDoor(r,x+(w>>1)-7,y+h-2)};
const tower=(w,h,wall,gl)=>block3(w,h,wall,{glass:GL[gl],g:24},lobby(wall[1]));
const flats=(w,h,wall)=>block3(w,h,wall,{win:[13,16,8,1],g:24},(r,x,y,W2,H2)=>{for(let j=0;(j+1)*16<H2-20;j++)for(let i=0;(i+1)*13<W2;i+=2){r(x+2+i*13,y+13+j*16,12,3,'#fffaf1');r(x+2+i*13,y+15+j*16,12,1,wall[1])}lobby(wall[1])(r,x,y,W2,H2)});
// a narrower block on top of a wider one
const stepped=(top,low,over=10)=>{const h=top.height+low.height-over,w=low.width,im=document.createElement('canvas');im.width=w;im.height=h;const x=im.getContext('2d'),a=w-top.width>>1,b=h-low.height;x.drawImage(top,a,0);x.fillStyle='#26233830';x.drawImage(low,0,b);x.drawImage(top,0,top.height-30,top.width,28,a,b-16+over-2,top.width,28);im.lit=[...low.lit.map(l=>[l[0],l[1]+b,...l.slice(2)]),...top.lit.filter(l=>l[1]<top.height-34).map(l=>[l[0]+a,...l.slice(1)])];return im};
const slab=(w,h,wall,gl)=>block3(w,h,wall,{glass:GL[gl],g:0,rd:10});
const spire=im=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height+18;const x=c.getContext('2d'),m=im.width>>1;x.drawImage(im,0,18);x.fillStyle=INK;x.fillRect(m-2,2,5,32);x.fillStyle='#e6e8eb';x.fillRect(m-1,3,3,31);x.fillStyle='#e25560';x.fillRect(m-1,3,3,3);c.lit=im.lit.map(l=>[l[0],l[1]+18,...l.slice(2)]);return c};
const art={
 home:block3(66,88,sand,{win:[15,17,10,2],g:22,roof:'#e6c7a8',sign:1},(r,x,y,w,h,tp)=>{for(let j=0;j<3;j++)for(const i of[2,34]){r(x+i,y+13+j*17,29,4,'#fffaf1');for(let k=2;k<28;k+=3)r(x+i+k,y+14+j*17,1,3,'#b9a98f');for(let k=4;k<26;k+=9){r(x+i+k,y+10+j*17,5,4,'#4a9a4c');r(x+i+k+1,y+10+j*17,2,2,j%2?'#f09ab8':'#a8d86a')}}
   r(x,y+h-22,w,19,'#d98a68');r(x,y+h-23,w,2,'#fffaf1');glassDoor(r,x+26,y+h-2);win(r,x+6,y+h-18,12,11,1);win(r,x+48,y+h-18,12,11,1);plant(r,x+19,y+h-1);plant(r,x+41,y+h-1);r(x+30,tp-3,22,8,'#4a9a4c');r(x+32,tp-5,7,4,'#74b955');r(x+42,tp-4,6,3,'#f09ab8');r(x+30,tp+5,22,3,'#a8674a')}),
 merch:block3(86,54,white,{rd:16,roof:'#e9e6e8',sign:1},(r,x,y,w,h)=>{r(x,y,w,19,'#a32a4c');r(x,y+18,w,1,'#7c1f39');board(r,x+34,y-9,18,24);r(x+38,y,10,10,'#a32a4c');r(x+40,y-4,1,5,INK);r(x+45,y-4,1,5,INK);r(x+40,y-5,6,1,INK);for(let i=6;i<30;i+=6){r(x+i,y+8,3,3,'#ffd166');r(x+w-i-3,y+8,3,3,'#ffd166')}shop(r,x+4,y+24,29,26);shop(r,x+53,y+24,29,26);glassDoor(r,x+35,y+h-2,16,26);for(const[i,c]of[[8,'#ffd166'],[17,'#5b86a8'],[25,'#e2668c'],[57,'#4a9a4c'],[66,'#ffd166'],[74,'#5b86a8']]){r(x+i,y+35,6,8,c);r(x+i-1,y+36,8,2,c)}}),
 quick:block3(90,52,grey,{rd:16,roof:'#c9ccd6',sign:1},(r,x,y,w,h)=>{r(x,y,w,16,'#ffc845');r(x,y+15,w,1,'#d99a1c');board(r,x+36,y-10,18,22,'#262338');for(const[a,b,c]of[[45,-7,4],[42,-4,5],[40,-1,9],[44,2,5],[42,5,4]])r(x+a,y+b,c,3,'#ffc845');for(const i of[5,34]){r(x+i,y+20,26,h-20,INK);for(let j=y+21;j<y+h-14;j+=3)r(x+i+1,j,24,2,'#d5d9e0');r(x+i+1,y+h-13,24,12,'#3b3f5c');r(x+i+4,y+h-10,8,9,'#dba566');r(x+i+7,y+h-10,2,9,'#b57f45');r(x+i+14,y+h-7,7,6,'#dba566')}glassDoor(r,x+67,y+h-2);r(x+64,y+20,20,6,'#262338');r(x+66,y+22,12,2,'#7be0a8')}),
 stay:block3(62,92,['#f0d3cf','#d3aeac','#fbe8e4'],{win:[14,17,9,2],g:26,roof:'#e7dfe0',sign:1},(r,x,y,w,h)=>{for(let j=0;j<3;j++)for(let i=0;i<4;i++)r(x+4+i*14,y+14+j*17,11,2,'#fffaf1');r(x,y+h-25,w,22,'#5b86a8');r(x,y+h-26,w,2,'#fffaf1');glassDoor(r,x+24,y+h-2);awn(r,x+19,y+h-27,24,'#a32a4c');win(r,x+5,y+h-18,11,11,1);win(r,x+46,y+h-18,11,11,1);board(r,x+20,y-14,22,16);r(x+24,y-6,14,3,'#5b86a8');r(x+23,y-11,1,10,INK);r(x+25,y-9,5,3,'#e2668c');r(x+38,y-6,1,5,INK)}),
 depot:block3(108,54,['#dfe3ea','#b4bac7','#ffffff'],{rd:22,bare:1,roof:'#b9c0cd'},(r,x,y,w,h,tp)=>{for(let i=0;i<5;i++){r(x+6+i*20,tp+5,16,13,'#2f4c7d');r(x+6+i*20,tp+5,16,1,'#7fa9d8');for(let k=4;k<16;k+=4)r(x+6+i*20+k,tp+5,1,13,'#4f74ab');r(x+6+i*20,tp+11,16,1,'#4f74ab')}for(let i=3;i<w-4;i+=4)r(x+i,y+2,1,14,'#c3c9d4');r(x,y+16,w,4,'#e07a3c');board(r,x+42,y+1,24,16);for(const[a,b,c]of[[46,5,'#5b86a8'],[50,8,'#5b86a8'],[54,3,'#e2668c'],[58,10,'#5b86a8']])r(x+a,y+15-b,3,b,c);for(const i of[6,41,76]){r(x+i,y+23,26,h-23,INK);if(i===41){r(x+i+1,y+24,24,h-26,'#4a3f4f');for(const[a,b]of[[2,11],[13,11],[7,21]]){r(x+i+a,y+h-b-2,10,10,INK);r(x+i+a+1,y+h-b-1,8,8,'#dba566');r(x+i+a+4,y+h-b-1,2,8,'#b57f45')}}else for(let j=y+24;j<y+h-2;j+=3)r(x+i+1,j,24,2,'#c9cfda');r(x+i-2,y+h-5,2,5,'#ffc845');r(x+i+26,y+h-5,2,5,'#ffc845')}}),
 fun:block3(76,62,plum,{rd:14,roof:'#6d6f96',sign:1},(r,x,y,w,h)=>{r(x+3,y+3,w-8,1,'#ff7ab0');r(x+3,y+22,w-8,1,'#5fe3e0');board(r,x+20,y-8,36,28,'#262338');const p='#5fe3e0',q='#ff7ab0';r(x+27,y+1,9,3,p);r(x+30,y-2,3,9,p);r(x+43,y-2,4,4,q);r(x+47,y+3,4,4,q);r(x+26,y+11,24,2,'#ffd166');for(const i of[5,52]){r(x+i,y+27,18,30,INK);r(x+i+1,y+28,16,5,'#ff7ab0');r(x+i+2,y+34,14,10,'#8ff0e6');r(x+i+5,y+37,3,3,INK);r(x+i+11,y+36,2,2,'#a32a4c');r(x+i+1,y+46,16,3,'#ffd166');r(x+i+3,y+47,2,1,'#a32a4c')}glassDoor(r,x+30,y+h-2,15,25);for(let i=0;i<w-5;i+=6)r(x+i+2,y+24,2,2,(i/6)%2?'#ffd166':'#5fe3e0')}),
 upi:block3(72,40,['#f4e3c4','#d6bf97','#fff3dc'],{rd:14,roof:'#c98f62',sign:1},(r,x,y,w,h)=>{r(x,y,w,12,'#2f7a45');board(r,x+27,y-10,18,20);r(x+31,y-1,9,7,'#c98b55');r(x+40,y,2,4,'#c98b55');r(x+32,y,7,2,'#7a4a30');r(x+33,y-6,1,4,'#a7abb5');r(x+36,y-7,1,4,'#a7abb5');shop(r,x+4,y+20,26,17);r(x+34,y+18,34,20,INK);r(x+35,y+19,32,9,'#5b3d34');for(const[i,c]of[[38,'#e8c27a'],[43,'#a32a4c'],[50,'#7fb0b3'],[56,'#e8c27a'],[61,'#fffaf1']])r(x+i,y+22,3,5,c);r(x+35,y+28,32,9,'#c98b55');r(x+35,y+28,32,2,'#e3ab78');board(r,x+49,y+27,11,11);for(const[a,b]of[[51,29],[55,29],[51,33]]){r(x+a,y+b,3,3,INK);r(x+a+1,y+b+1,1,1,'#fff')}r(x+55,y+33,1,1,INK);r(x+57,y+34,1,2,INK);awn(r,x-1,y+10,w+2,'#2f7a45')}),
 post:S(18,28,r=>{r(4,6,10,19,'#c8323f');r(12,6,2,19,'#94202f');r(3,4,12,3,'#e25560');r(5,2,8,2,'#e25560');r(6,10,6,2,INK);r(6,14,6,5,'#fffaf1');r(3,24,12,3,'#55586a')}),
 // hedges trimmed into a bar chart, and a street screen
 hedge:S(66,40,r=>{r(1,34,64,4,'#c9beb9');r(1,34,64,1,'#fffaf1');[9,15,12,21,28].forEach((h,i)=>{const x=4+i*12,k=i===4;r(x,34-h,10,h,k?'#d9729a':'#3f8c4a');r(x,34-h,10,3,k?'#fbc0d2':'#8fce62');r(x+7,37-h,3,h-3,k?'#b34f7c':'#2f7a45');for(let j=5;j<h-2;j+=4)r(x+2+(j%3),34-h+j,2,1,k?'#fbc0d2':'#74b955')})}),
 cat:null,
 lamp:S(17,44,r=>{r(8,5,2,36,'#4a4e63');r(6,40,6,2,'#4a4e63');r(2,3,13,2,'#4a4e63');r(1,5,5,2,'#fff0b8');r(11,5,5,2,'#fff0b8')}),
 bench:S(28,15,r=>{r(2,3,24,3,'#b8825a');r(2,8,24,3,'#d3a077');r(4,6,2,8,'#4a4e63');r(22,6,2,8,'#4a4e63')}),
 table:S(20,24,r=>{r(1,3,18,5,'#a32a4c');r(4,1,12,3,'#c24a6a');r(5,3,4,5,'#fffaf1');r(13,3,4,5,'#fffaf1');r(9,8,2,13,'#8d8f9c');r(5,14,10,3,'#fffaf1');r(6,21,8,2,'#4a4e63')}),
 fountain:S(54,24,r=>{blob(r,27,14,25,8,'#c9cdd6');blob(r,27,13,22,6,'#5fb0d6');blob(r,27,12,18,4,'#8fd0e8');r(25,3,4,10,'#e6e8ec');blob(r,27,5,7,2,'#e6e8ec')})
};
const CATS=(()=>{const k={K:INK,o:'#e08a3c',O:'#f0a55a',d:'#b9652a',w:'#fff1d6',e:INK,p:'#f58aa0',r:'#f0607e'};
  const face={sit:['OeOOOOeO','OeOppOeO','OOwwwwOO'],blink:['OOOOOOOO','OeeOOeeO','OOwppwOO'],tongue:['OeOOOOeO','OeOppOeO','OOwrrwOO'],happy:['OeOOOOeO','eOeOOeOe','OOwppwOO']};
  const one=(f,tail)=>{const top=['..KK....KK......','.KoOK..KOoK.....','.KoOOKKOOoK.....','.KOOdOOdOOK.....'],m=face[f].map(q=>'.K'+q+'K.....');
    const low=[(f==='tongue'?'..KKwrrwKK......':'..KKwwwwKK......'),'..KOOwwOOOK.....','..KOOwwOOdOK....','..KOOwwOOdOK....','..KOwOOwOOdK....','...KKKKKKKK.....'],rows=[...top,...m,...low],T=tail?[[12,6],[12,7],[12,8],[12,9],[11,10],[12,11],[13,6]]:[[13,7],[14,7],[14,8],[13,9],[13,10],[12,11],[12,10]];
    return S(18,16,(r)=>{for(const[a,b]of T)r(a+1,b+1,1,1,'#e08a3c');rows.forEach((q,y)=>[...q].forEach((c,x)=>{if(k[c]&&c!=='K')r(x+1,y+1,1,1,k[c])}))})};
  const out={};for(const f in face)out[f]=[one(f,0),one(f,1)];return out})();
art.cat=CATS.sit[0];
/* traffic, facing right */
const wheel=(r,x,y,q=3.4)=>{blob(r,x,y,q,q,'#262338');r(x-1,y-1,2,2,'#c9cfda')};
const car=(c,d)=>S(40,21,r=>{r(9,3,19,8,c);r(7,5,23,6,c);r(3,9,34,7,c);r(3,14,34,2,d);r(11,5,8,5,'#a9d5e6');r(20,5,8,5,'#a9d5e6');r(11,5,3,5,'#d7eef5');r(35,10,2,3,'#fff0b8');r(3,10,2,3,'#e25560');wheel(r,10,16);wheel(r,30,16)});
const ride=[car('#e25560','#a83440'),
 S(34,25,r=>{r(6,3,20,3,'#ffc845');r(5,6,3,10,'#ffc845');r(24,6,3,7,'#ffc845');r(8,6,16,6,'#46414f');r(17,6,6,6,'#a9d5e6');r(4,12,25,7,'#2f8a55');r(4,17,25,2,'#1f5a3c');r(28,14,2,3,'#fff0b8');wheel(r,9,20,2.8);wheel(r,25,20,2.8)}),
 car('#f4f1ee','#c3bfc6'),
 S(66,31,r=>{r(2,3,61,21,'#3f8fbd');r(2,3,61,3,'#fffaf1');r(2,18,61,3,'#fffaf1');for(let i=5;i<50;i+=9)r(i,8,7,8,'#c5e4f0');r(53,8,8,13,'#c5e4f0');r(61,19,2,3,'#fff0b8');wheel(r,14,25,4);wheel(r,50,25,4)}),
 S(44,27,r=>{r(3,3,26,17,'#fffaf1');r(3,17,26,3,'#c9cfda');r(29,8,11,12,'#5b86a8');r(32,9,7,5,'#c5e4f0');r(38,16,2,3,'#fff0b8');for(const[a,h,k]of[[7,4,'#5b86a8'],[12,7,'#5b86a8'],[17,5,'#5b86a8'],[22,10,'#a32a4c']])r(a,16-h,3,h,k);wheel(r,10,21);wheel(r,33,21)}),
 S(26,24,r=>{r(4,5,9,9,'#ffc845');r(4,5,9,2,'#ffe08a');r(12,3,6,5,'#a32a4c');r(12,8,5,7,'#3b3f5c');r(4,14,17,3,'#e25560');r(19,8,2,8,'#4a4e63');wheel(r,7,19,3);wheel(r,20,19,3)}),
 car('#ffc845','#d99a1c')];
const rideL=ride.map(im=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.scale(-1,1);x.drawImage(im,-im.width,0);return c});


/* ---------- screens with moving charts ---------- */
const screens=[];
const screen=(w,h,kind,leg=0)=>{const im=document.createElement('canvas');im.width=w;im.height=h+leg;const o={im,w,h,kind,leg,x:im.getContext('2d')};screens.push(o);return o};
const showChart=(o,t)=>{const{x,w,h,kind,leg}=o,r=(a,b,c,d,k)=>{x.fillStyle=k;x.fillRect(Math.round(a),Math.round(b),Math.round(c),Math.round(d))};x.clearRect(0,0,w,h+leg);
  if(leg){r(w*.2,h,2,leg,'#4a4e63');r(w*.8-2,h,2,leg,'#4a4e63')}r(0,0,w,h,INK);r(1,1,w-2,h-2,'#dfe3ea');r(2,2,w-4,h-4,'#1c2c44');
  const g=h-8;for(let j=1;j<3;j++)r(4,4+g*j/3,w-8,1,'#2c405e');
  if(kind==='bars'){const n=Math.floor((w-8)/6);for(let i=0;i<n;i++){const v=.3+.6*Math.abs(Math.sin(i*1.7+Math.floor(t/2.4)*1.1)),q=.3+.6*Math.abs(Math.sin(i*1.7+(Math.floor(t/2.4)-1)*1.1)),k=Math.min(1,(t%2.4)/.6),a=(q+(v-q)*k)*g;r(4+i*6,h-4-a,4,a,i===n-1?'#ff7ab0':'#5fe3e0')}}
  else if(kind==='line'){let p;for(let i=0;i<w-8;i++){const u=i+Math.floor(t*7),v=(Math.sin(u*.21)+Math.sin(u*.083)*1.3+u%97*.012+1.6)/4.6,y=h-4-v*g;if(p===undefined)p=y;r(4+i,Math.min(y,p),1,Math.abs(y-p)+2,'#ffd166');p=y}r(w-7,p-1,4,4,'#ffffff')}
  else{const m=Math.min(w,h)/2-4,a=w/2,b=h/2,s=(t*.12)%1;for(let j=-m;j<=m;j++)for(let i=-m;i<=m;i++){const d=Math.hypot(i,j);if(d>m||d<m*.48)continue;const v=((Math.atan2(j,i)/6.283+1.25)+0)%1;r(a+i,b+j,1,1,v<.46+.06*Math.sin(s*6.28)?'#5fe3e0':v<.76?'#ffd166':'#ff7ab0')}}
};
/* ---------- the places ---------- */
const G='https://github.com/pragnika-labs/',C=G+'company-case-studies/tree/main/',H='https://pragnika.hashnode.dev/';
const c1='var(--rust)',c2='var(--slate)',c3='var(--gold)';
const places=[
 {id:'upi',img:'upi',x:8,y:326,name:'Chai café',q:'Which payment apps are too big?',a:'UPI is how India pays by phone. The body that runs it, NPCI, says no single app should handle more than 30% of all payments. I checked who is over that line.',
  story:[['What I did','I combined 11 monthly files covering 112 apps, cleaned them up in Python and worked out each app\u2019s share of payments.'],['What I found','PhonePe and Google Pay are slipping, but both are still over 30%. Navi is the one catching up, from 3.3% in January to 5.5% in November.'],['Why it matters','If the limit is enforced, the two biggest apps will have to give up customers to smaller ones.']],
  cap:'Share of UPI payments. The limit is 30%.',bars:[['PhonePe',45.3,'45.3%',c1],['Google Pay',31.7,'31.7%',c1],['Navi',5.5,'5.5%',c3]],max:50,s:'November 2026. Source: NPCI. Made with Python and Pandas.',links:[['Read the full case',C+'01-upi-market-share']]},
 {id:'merch',img:'merch',x:32,y:150,name:'Merch store',q:'Where do a shop\u2019s buyers come from?',a:'Google runs an online shop for its own merchandise. I wanted to know which visitors actually buy: people from Google search, people from ads, or people who come straight to the site.',
  story:[['What I did','I used SQL to go through three months of the shop\u2019s public data, covering 270,154 visitors.'],['What I found','My first answer said ads work worst. Then I noticed I had counted some people more than once. Press the red button to fix it.'],['Why it matters','Going by my first answer, a shop might have stopped ads that were working just as well as everything else.']],
  cap:'Out of 100 visitors, how many buy?',bars:[['Search',1.19,'1.19%',c3],['Direct',1.39,'1.39%',c3],['Ads',.98,'0.98%',c1]],max:1.65,s:'November 2020 to January 2021. Made with BigQuery SQL and Data Studio.',fix:1,links:[['Read the full case',C+'03-ga4-marketing'],['Dashboard','https://datastudio.google.com/reporting/6af69bbd-9337-421e-b390-45fe7a2274d6']]},
 {id:'quick',img:'quick',x:44,y:326,name:'10-minute delivery',q:'Do 10-minute deliveries make money?',a:'Blinkit and Instamart bring groceries to your door in minutes. It\u2019s convenient, but does each order earn them anything?',
  story:[['What I did','I took five quarters of numbers from both companies\u2019 letters to shareholders, put them in one Excel workbook and compared them per order.'],['What I found','Blinkit now earns about Rs. 4.6 on each order. Instamart still loses about Rs. 69, which is better than the Rs. 84 it lost a year earlier.'],['Why it matters','Growing bigger won\u2019t be enough for Instamart. It also needs to make about Rs. 37 more from each order.']],
  cap:'Profit or loss on each order, in rupees',bars:[['Blinkit',4.6,'+4.6',c3],['Instamart',69,'\u221269',c1]],max:72,s:'July to September 2026, using each company\u2019s adjusted EBITDA. Made with Excel.',links:[['Read the full case',C+'02-quick-commerce']]},
 {id:'stay',img:'stay',x:20,y:540,name:'Rental flats',q:'Do big Airbnb hosts charge less?',a:'Some Airbnb hosts rent out one home. Others run five or more, like a business. I wanted to see whether the big hosts are cheaper.',
  story:[['What I did','I compared 3,418 homes in Boston with Python. First as they are, then allowing for the type of home, its size and its area.'],['What I found','At first, big hosts look 10% cheaper. Compare similar homes and the gap shrinks to 0.6%, which is too small to mean anything.'],['Why it matters','A simple average can fool you. Big hosts aren\u2019t cheaper, they just rent out different kinds of homes.']],
  cap:'How much cheaper big hosts look',bars:[['All homes',10,'10%',c1],['Similar homes',.6,'0.6%',c3]],max:10.5,s:'Entire homes, September 2026. Data: Inside Airbnb. Made with Python and statsmodels.',links:[['Read the full case',C+'04-airbnb-hosts']]},
 {id:'depot',img:'depot',x:8,y:540,name:'Warehouse',q:'What does it cost to run out of stock?',a:'When something sells out, a shop loses sales it never sees. To measure that, I built an automated data pipeline for a pretend online shop and let it run for 30 days.',
  story:[['What I did','The pipeline runs on its own in Python. Every day it creates orders, cleans them and saves them in a database. Every five days it writes a report and flags low stock. On day 8, I made one product suddenly popular.'],['What I found','With nothing restocked, the shop missed 23.6% of its possible sales. One product, wireless earbuds, caused more than half of that.'],['Why it matters','An early low-stock warning gives a shop time to reorder before it starts losing sales.']],
  cap:'What the shop could have sold',bars:[['Sold',76.4,'76.4%',c3],['Missed',23.6,'23.6%',c1]],max:80,s:'All of this data is simulated. Made with Python, SQL and Tableau.',links:[['See the code',G+'ecommerce-inventory-pipeline'],['Dashboard','https://public.tableau.com/views/E-CommerceInventoryandSalesAnalyticsPipeline/E-CommerceSalesDashboard']]},
 {id:'fun',img:'fun',x:26,y:540,name:'Arcade',q:'The things I made for fun',a:'Not everything has to be about business. These two started with things I love: music and games.',
  story:[['Audio Aura','I couldn\u2019t get my Spotify history, so I wrote a program that imitates how I listen, then grouped the songs by mood. The data is made up, but the method is real.'],['Valorant agents','I looked at which characters players pick and which ones win. Duelists had the highest average win rate, and Reyna was picked the most. I did this one in R.']],
  links:[['Read about Audio Aura',H+'audio-aura-analyzing-my-music-listening-habits-using-synthetic-data'],['Read about Valorant',H+'valorant-agent-analysis-with-r-a-guide-to-exploratory-data-analysis']]},
 {id:'home',img:'home',x:20,y:150,name:'My apartment',info:1,q:'A little about me',a:'I studied Computer Science and graduated in 2025. I like the moment a number looks wrong, and then finding out why. I also like games a lot, which explains this little city.',s:'I work with SQL, Python, Excel, Tableau and Data Studio. I speak English, Telugu and Hindi.',links:[['Resume','resume.png']]},
 {id:'post',img:'post',x:30,y:344,name:'Post box',info:1,q:'Write to me',a:"I'm open to analyst roles and freelance projects, in Hyderabad or remote.",mail:1,links:[['LinkedIn','https://www.linkedin.com/in/pragnika-mancholaa'],['GitHub','https://github.com/pragnika-labs']]}
];
const found=new Set(),work=places.filter(p=>!p.info);

/* ---------- streets, pavements and the park ---------- */
// What she can't walk through, in 4 px cells. Every shape is widened a little for her own width.
const U=4,CW=PW/U,CH=PH/U,wall=new Uint8Array(CW*CH);
const blockPx=(x,y,w,h,mx=4,my=1)=>{for(let j=Math.max(0,Math.floor((y-my)/U));j<=Math.min(CH-1,Math.floor((y+h+my-1)/U));j++)for(let i=Math.max(0,Math.floor((x-mx)/U));i<=Math.min(CW-1,Math.floor((x+w+mx-1)/U));i++)wall[j*CW+i]=1};
const TX=26,TY=18,CX=TX*T+8,BASE=TY*T+14;
const HR=[[176,224],[364,412],[566,614]],VR=[[228,276],[572,620]],PARK=[282,238,284,112];
const ground=S(PW,PH,(r,x)=>{
  const R=seed(909),im=x.createImageData(PW,PH),hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),nz=Array.from({length:4099},()=>R());
  const pave=['#d9d5d3','#d2cecd','#c4bfc2'].map(hex),road=['#63667a','#5d6074'].map(hex),grass=['#8fcb6b','#87c264','#7cb85c'].map(hex),stone=['#efe4d2','#e6d8c2','#d3c1a6'].map(hex),curb=hex('#f4f1ec'),cd=hex('#a9a5ae'),soil=['#7a5644','#8a6450'].map(hex),hedge=hex('#5c9a4a');
  const [px,py,pw,ph]=PARK;
  for(let y=0;y<PH;y++)for(let i=0;i<PW;i++){const n=nz[(i*31+y*57)%4099],m=nz[((i>>1)*13+(y>>1)*71)%4099];
    const h=HR.find(([a,b])=>y>=a&&y<b),v=VR.find(([a,b])=>i>=a&&i<b);let c;
    if(h||v){c=road[n>.75?1:0];if(!v&&(y<h[0]+2||y>h[1]-3))c=y===h[0]||y===h[1]-1?curb:cd;if(!h&&(i<v[0]+2||i>v[1]-3))c=i===v[0]||i===v[1]-1?curb:cd}
    else c=i%16===0||y%16===0?pave[2]:m>.8?pave[1]:pave[0];
    if(i>=px&&i<px+pw&&y>=py&&y<py+ph){const a=i-px,b=y-py,e=Math.min(a,b,pw-1-a,ph-1-b),D=Math.hypot(i-CX,(y-BASE+2)*1.7);
      const path=Math.abs(i-CX)<15||Math.abs(y-(BASE+20))<9||D<64;
      if(path)c=(i+((y>>3)&1)*6)%12===0||y%8===0?stone[2]:m>.7?stone[1]:stone[0];else if(e<3)c=hedge;else c=n>.965?grass[2]:((i>>4)+(y>>4))&1?grass[0]:grass[1];
      if(D<33)c=D<20?soil[n>.6?1:0]:grass[n>.9?2:0];else if(D<37)c=curb;else if(D<39)c=cd}
    const k=(y*PW+i)*4;im.data[k]=c[0];im.data[k+1]=c[1];im.data[k+2]=c[2];im.data[k+3]=255}
  x.putImageData(im,0,0);
  const L='#fffaf1';
  for(const[a,b]of HR)for(let i=0;i<PW;i+=22)if(!VR.some(([c,d])=>i>c-46&&i<d+34)&&Math.abs(i+6-CX)>32)r(i,(a+b)/2-1,12,2,L);
  for(const[a,b]of VR)for(let y=0;y<PH;y+=22)if(!HR.some(([c,d])=>y>c-42&&y<d+30))r((a+b)/2-1,y,2,12,L);
  const zh=(cx,[a,b])=>{for(let k=-16;k<16;k+=8)r(cx+k,a+4,5,b-a-8,L)},zv=([a,b],cy)=>{for(let k=-14;k<14;k+=7)r(a+4,cy+k,b-a-8,4,L)};
  zh(CX,HR[0]);zh(CX,HR[1]);for(const h of HR)for(const[a,b]of VR){zh(a-20,h);zh(b+20,h)}for(const v of VR){zv(v,HR[1][0]-20);zv(v,HR[1][1]+20);zv(v,HR[0][1]+20);zv(v,HR[2][0]-20)}
  const [p,q,w,hh]=PARK;for(let k=0;k<420;k++){const i=p+5+R()*(w-14)|0,y=q+5+R()*(hh-12)|0,d=x.getImageData(i,y,5,4).data;let ok=1;for(let z=0;z<80;z+=4)if(d[z+1]<180||d[z]>160)ok=0;if(!ok)continue;if(R()<.5){r(i,y+1,1,2,'#6fae52');r(i+2,y,1,3,'#6fae52')}else{r(i,y,2,2,['#ffffff','#ffd166','#f09ab8'][R()*3|0]);r(i+1,y+2,1,1,'#5c9a4a')}}
},null);
const litter=(()=>{const R=seed(44);return Array.from({length:190},()=>{const a=R()*6.28,q=Math.sqrt(R())*86;return[CX+Math.cos(a)*q|0,BASE+6+Math.sin(a)*q*.42|0,PINK[1+R()*3|0]]})})();

/* ---------- everything standing on it ---------- */
const things=[];
const put=(img,cx,base,sh=.42)=>{const o={img,x:Math.round(cx-img.width/2),y:Math.round(base-img.height+1),base,sh:img.width*sh,cx};things.push(o);return o};
const stand=(im,cx,base)=>{const o=put(im,cx,base,0),y=Math.max(0,o.y+16);o.wall=1;blockPx(o.x+4,y,im.width-8,base-y+2);return o};
for(const p of places){const cx=p.x*T+8;if(p.id==='post'){p.o=put(art.post,cx,p.y)}else p.o=stand(art[p.img],cx,p.y);p.door=[p.x,Math.floor(p.y/T)+1]}
blockPx(0,0,PW,146);
// The city is mirrored around the park: whatever stands on one side has a partner on the other.
const flipX=x=>CX*2-x,pair=(a,b,x,y,sh)=>[put(a,x,y,sh),put(b,flipX(x),y,sh)];
for(const[a,b,x,y]of[
 [spire(stepped(slab(38,36,deep,'blue'),tower(56,78,deep,'blue'))),spire(stepped(slab(38,36,deep,'teal'),tower(56,78,deep,'teal'))),42,150],
 [flats(56,62,clay),flats(56,62,sand),104,150],[tower(50,102,white,'teal'),tower(50,102,white,'blue'),164,150],
 [tower(52,44,white,'navy'),flats(52,44,clay),46,326],[tower(50,66,grey,'teal'),tower(50,66,grey,'navy'),44,540]])stand(a,x,y),stand(b,flipX(x),y);
stand(spire(stepped(slab(48,30,grey,'navy'),tower(64,74,grey,'navy'))),CX,150);
stand(tower(66,92,white,'blue'),flipX(328),540);
stand(flats(52,54,white),684,540);stand(tower(52,54,white,'rose'),740,540);
// charts on the rooftops
const hang=(o,cx,wallH,base,rd=14)=>{const p=put(o.im,cx,base+.02,0);p.y=Math.round(base-wallH-rd-12-o.h-o.leg+4)};
for(const[w,h,k,x,wall,base]of[[44,22,'bars',104,62,150],[30,28,'pie',46,44,326],[40,22,'line',44,66,540]]){hang(screen(w,h,k,5),x,wall,base);hang(screen(w,h,k,5),flipX(x),wall,base)}
{const o=screen(56,26,'line'),p=put(o.im,CX,150.02,0);p.y=150-60}
// park
pair(art.hedge,(()=>{const h=art.hedge,m=document.createElement('canvas');m.width=h.width;m.height=h.height;const q=m.getContext('2d');q.scale(-1,1);q.drawImage(h,-h.width,0);return m})(),flipX(319),268,.42).reverse();
const pools=pair(art.fountain,art.fountain,322,304,.3);
pair(art.bench,art.bench,330,347,.4);pair(woods[2],woods[2],368,252,.28);pair(woods[0],woods[1],294,348,.28);
put(screen(26,20,'line',10).im,360,345,.3);const cat=put(art.cat,462,343,.3);
// pavements: a lamp at both ends of every block, trees in between
for(const y of[168,357,560]){pair(art.lamp,art.lamp,216,y,.2);pair(art.lamp,art.lamp,18,y,.2)}
for(const y of[168,248,356,560])pair(art.lamp,art.lamp,y===248||y===356?280:286,y,.2);
for(const[x,y,k]of[[73,172,0],[134,172,3],[374,172,1],[78,350,0],[194,350,2],[72,564,1],[198,564,2],[376,564,2]])pair(woods[k],woods[k],x,y,.28);
pair(art.table,ride[5],110,358,.3);pair(art.table,rideL[5],162,358,.3);
// every item on the ground gets a footprint: [half width, depth]
const FOOT=new Map([[art.post,[5,6]],[art.cat,[7,6]],[art.lamp,[3,4]],[art.bench,[12,8]],[art.table,[6,6]],[art.fountain,[24,17]],[ride[5],[10,6]],[rideL[5],[10,6]],...woods.map(w=>[w,[3,5]])]);
for(const o of things)if(!o.wall){let f=FOOT.get(o.img);if(!f&&o.img.width===art.hedge.width&&o.img.height===art.hedge.height)f=[31,10];if(!f&&screens.some(q=>q.im===o.img)&&o.base%1===0)f=[9,4];if(f)blockPx(o.cx-f[0],o.base-f[1],f[0]*2,f[1])}
blockPx(0,0,8,PH,0);blockPx(PW-8,0,8,PH,0);blockPx(0,PH-14,PW,14);

/* ---------- the big tree grows one stage for each project found ---------- */
const STAGE=[.1,.27,.44,.6,.76,.9,1];
let full=STAGE[0],goal=STAGE[0],bigTree;
const paint=()=>{const im=bigTreeArt(full,1.06,full>.9?(full-.9)*7.4:0);bigTree||=put(im,CX,BASE,.2);bigTree.img=im;bigTree.x=Math.round(CX-im.width/2);bigTree.y=BASE-im.height+4;bigTree.sh=5+52*full};
paint();blockPx(CX-7,BASE-6,14,8);

/* ---------- traffic ---------- */
const cars=[];HR.forEach(([a],h)=>[[a+21,-1],[a+43,1]].forEach(([y,d],l)=>{for(let i=0;i<4;i++)cars.push({x:i*225+h*70+l*110,y,d,k:(i*3+h*2+l)%7,v:.62+l*.12+h*.05,go:1})}));

/* ---------- walking ---------- */
const P={x:CX-30,y:BASE+27,d:0,s:0};let path=[],then=null,keys={},cx,cy,W,HH,Z=3;
const blocked=(i,j)=>i<0||j<0||i>=CW||j>=CH||wall[j*CW+i];
const free=(x,y)=>!blocked(Math.floor(x/U),Math.floor(y/U));
const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let i=1;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;if(!free(x-.5,y-.5)||!free(x+.5,y-.5)||!free(x-.5,y+.5)||!free(x+.5,y+.5))return false}return true};
// shortest way round everything, then straightened so she doesn't walk in little steps
const route=(tx,ty)=>{const gi=clamp(Math.floor(tx/U),0,CW-1),gj=clamp(Math.floor(ty/U),0,CH-1),s=Math.floor(P.y/U)*CW+Math.floor(P.x/U),from=new Int32Array(CW*CH).fill(-2),q=[s];from[s]=-1;let best=s,bd=1e9;
  for(let h=0;h<q.length;h++){const k=q[h],a=k%CW,e=k/CW|0,d=Math.hypot(a-gi,e-gj);if(d<bd){bd=d;best=k;if(!d)break}
    for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=k+j*CW+i;if(blocked(a+i,e+j)||from[n]!==-2||(i&&j&&(blocked(a+i,e)||blocked(a,e+j))))continue;from[n]=k;q.push(n)}}
  const all=[];for(let k=best;k>=0&&from[k]!==-1;k=from[k])all.unshift([(k%CW)*U+U/2,(k/CW|0)*U+U/2]);if(!bd&&all.length&&free(tx,ty))all[all.length-1]=[tx,ty];
  const out=[];let x=P.x,y=P.y;for(let i=0;i<all.length;){let j=all.length-1;while(j>i&&!clear(x,y,...all[j]))j--;out.push(all[j]);[x,y]=all[j];i=j+1}return out};
// cars are solid too
const inCar=(x,y)=>cars.some(o=>Math.abs(x-o.x)<ride[o.k].width/2+2&&y>o.y-9&&y<o.y+4);
let wait=0;
const walk=(p,cb)=>{path=route(...p);wait=0;then=cb;if(!path.length&&cb){then=null;cb()}};
const door=p=>[p.door[0]*T+8,p.door[1]*T+10];
const visit=(p,jump)=>{if(!jump){hide();look2=0}if(jump||calm){[P.x,P.y]=door(p);P.d=0;path=[];then=null;open(p)}else walk(door(p),()=>open(p))};

/* ---------- talking ---------- */
const btn=(t,f,k='b')=>{const b=document.createElement(typeof f==='string'?'a':'button');b.className=k;b.textContent=t;if(typeof f==='string'){b.href=f;b.target='_blank';b.rel='noopener'}else b.onclick=f;return b};
let typing=0,look2=0;
const say=(t,s,more,acts)=>{clearInterval(typing);$('ttl').textContent=t;$('more').replaceChildren(...more);$('acts').replaceChildren(...acts);$('talk').hidden=false;$('talk').scrollTop=0;
  if(calm)$('say').textContent=s;else{const a=document.createElement('span'),z=document.createElement('span');z.style.opacity=0;z.textContent=s;$('say').replaceChildren(a,z);let i=0;typing=setInterval(()=>{i+=2;a.textContent=s.slice(0,i);z.textContent=s.slice(i);if(i>=s.length)clearInterval(typing)},22)}
  $('talk').focus({preventScroll:true})};
const hide=e=>{$('talk').hidden=true;clearInterval(typing);if(found.size===work.length&&!ending)ending=1;const g=STAGE[found.size];if(g>goal){goal=g;if(e&&!calm)look2=performance.now()+3000;toast(found.size===work.length?'All 6 found! My tree is fully grown.':`My tree grew! ${found.size} of ${work.length}`)}else if(!e)look2=0};
const para=(t,c)=>{const p=document.createElement('p');p.textContent=t;p.className=c||'';return p};
const bars=(b,m)=>{const d=document.createElement('div');d.innerHTML=b.map(v=>`<div class="row"><span>${v[0]}</span><i style="width:${v[1]/m*100}%;--c:${v[3]}"></i><b>${v[2]}</b></div>`).join('');return d};
const score=()=>{$('count').textContent=found.size?`${found.size} of ${work.length} projects found`:'Data analyst'};
// counts each thing once per visit, without names or cookies
const told=new Set(),tell=n=>{if(told.has(n))return;told.add(n);try{window.goatcounter?.count?.({path:n,title:n,event:true})}catch{}};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)tell('Link: '+a.href.replace(/^https?:\/\/(www\.)?|\?.*$/g,''))},true);
const open=p=>{tell('Building: '+p.name);
  const first=!p.info&&!found.has(p.id);if(first){found.add(p.id);score();p.tag.classList.replace('new','done')}
  const more=[];if(p.story){const two=document.createElement('div'),dl=document.createElement('dl');two.className='two';for(const[k,v]of p.story){const a=document.createElement('dt'),d=document.createElement('dd');a.textContent=k;d.textContent=v;if(k==='What I found')d.id='found';dl.append(a,d)}two.append(dl);if(p.bars){const f=bars(p.bars,p.max),h=document.createElement('p');f.className='chart';h.className='cap';h.textContent=p.cap;f.prepend(h);f.append(para(p.s,'s'));two.append(f)}more.push(two)}if(p.mail){const m=para('');const a=document.createElement('a');a.href='mailto:pragnikamancholaa@gmail.com';a.textContent='pragnikamancholaa@gmail.com';a.style.overflowWrap='anywhere';m.append(a);more.push(m)}if(p.s&&!p.bars)more.push(para(p.s,'s'));$('talk').classList.toggle('wide',!!p.bars);
  const acts=p.links.map(l=>btn(l[0],l[1]==='resume.png'?showResume:l[1]));
  if(p.fix)acts.unshift(btn('Count each person once',e=>{e.currentTarget.remove();$('more').querySelectorAll('.row').forEach((r,i)=>{const v=[1.53,1.58,1.53][i];r.querySelector('i').style.cssText=`width:${v/1.65*100}%;--c:var(--gold)`;r.querySelector('b').textContent=v+'%'});$('found').textContent='Counted properly, all three turn about 1.5% of visitors into buyers. Ads work just as well. My first total was 23% too high.'},'b go'));
  acts.push(btn('Keep exploring',hide));say(p.q,p.a,more,acts)};
let tt=0;const toast=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,2600)};
const showResume=()=>{tell('Opened resume');$('paper').showModal()};
$('resb').onclick=showResume;$('shut').onclick=()=>$('paper').close();$('paper').onclick=e=>{if(e.target===$('paper'))$('paper').close()};
$('zoom').onclick=()=>{const z=$('sheet').classList.toggle('near');$('zoom').textContent=z?'Zoom out':'Zoom in'};
const list=()=>{$('talk').classList.remove('wide');const d=document.createElement('div');d.className='list';d.append(...work.map(p=>btn(p.q,()=>visit(p,true))));say('All projects','Pick one and I\u2019ll take you straight there.',[d],[btn('Close',hide)])};
const hello=()=>tell('Entered the city')||say('Each place holds a question',(matchMedia('(pointer:coarse)').matches?'Tap a building and I\u2019ll walk there. ':'Click a building and I\u2019ll walk there, or use the arrow keys. ')+'My tree is only a sapling now. Every project you find helps it grow, just like my findings can help a business grow.',[],[btn("Let's go",hide,'b go'),btn('Just show me the projects',list)]);
// once, after the sixth project and after the tree has finished growing
let ending=0;
const finale=()=>{ending=2;tell('Found all six');$('talk').classList.remove('wide');const m=para(''),a=document.createElement('a');a.href='mailto:pragnikamancholaa@gmail.com';a.textContent='pragnikamancholaa@gmail.com';a.style.overflowWrap='anywhere';m.append(a);
  say('You found all six!','Thank you for exploring my work. If you have a role, a project or a question in mind, I\u2019d love to hear from you.',[m],[btn('Take me to the post box',()=>visit(places.find(p=>p.id==='post')),'b go'),btn('LinkedIn','https://www.linkedin.com/in/pragnika-mancholaa'),btn('Resume',showResume),btn('Keep exploring',hide)])};
$('listb').onclick=list;$('mailb').onclick=()=>visit(places[7],true);

/* ---------- signs: a board standing on each roof, with an icon and what is inside ---------- */
const SIGNS={
 upi:['#2f7a45','UPI payments',r=>{r(2,4,8,6,'#fffaf1');r(10,5,2,3,'#fffaf1');r(3,5,6,2,'#8a5138');r(4,0,1,3,'#fffaf1');r(7,0,1,3,'#fffaf1');r(1,11,10,1,'#fffaf1')}],
 merch:['#a32a4c','Shop buyers',r=>{r(2,4,8,8,'#fffaf1');r(4,1,1,4,'#fffaf1');r(7,1,1,4,'#fffaf1');r(4,1,4,1,'#fffaf1');r(4,6,1,1,'#a32a4c');r(7,6,1,1,'#a32a4c')}],
 quick:['#eeb03c','Blinkit vs Instamart',r=>{for(const[a,b,w]of[[6,0,4],[5,2,4],[3,4,4],[2,5,8],[5,7,4],[4,9,3],[3,11,2]])r(a,b,w,2,INK)}],
 stay:['#5b86a8','Airbnb prices',r=>{r(1,2,1,9,'#fffaf1');r(1,7,10,2,'#fffaf1');r(10,7,1,4,'#fffaf1');r(3,4,3,3,'#ffc9d8');r(6,5,5,2,'#fffaf1')}],
 depot:['#e07a3c','Automated pipeline',r=>{r(1,3,10,8,'#fffaf1');r(5,3,2,8,'#e9b98f');r(1,3,10,1,'#e9b98f');r(3,8,1,2,INK);r(8,7,1,3,INK)}],
 fun:['#5b3f7a','Music and games',r=>{r(1,4,10,5,'#fffaf1');r(0,6,3,4,'#fffaf1');r(9,6,3,4,'#fffaf1');r(3,5,1,3,'#5b3f7a');r(2,6,3,1,'#5b3f7a');r(8,5,1,1,'#ff6f9c');r(9,7,1,1,'#38b8b5')}],
 home:['#c96f4e','About me',r=>{for(let i=0;i<5;i++)r(5-i,1+i,2+i*2,1,'#fffaf1');r(2,6,8,5,'#fffaf1');r(5,7,2,4,'#c96f4e')}],
 post:['#c8323f','Contact me',r=>{r(1,2,10,8,'#fffaf1');for(let i=0;i<5;i++){r(1+i,3+i,1,1,'#c8323f');r(10-i,3+i,1,1,'#c8323f')}}]
};
for(const p of places){const[color,topic,icon]=SIGNS[p.id],b=document.createElement('button'),box=document.createElement('span'),name=document.createElement('b'),line=document.createElement('i'),im=S(12,12,icon,null);
  b.className=p.info?'sign':'sign new';b.style.setProperty('--sign',color);box.append(im);name.textContent=p.name;line.textContent=topic;b.append(box,name,line);b.onclick=()=>visit(p);$('tags').append(b);p.tag=b;p.line=line;p.topic=topic}
document.fonts?.ready.then(()=>{for(const p of places)p.tag.style.minWidth=p.tag.offsetWidth+'px'});

/* ---------- input ---------- */
const dirs={ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1]};
const near=()=>places.find(p=>Math.hypot(P.x-door(p)[0],P.y-door(p)[1])<20);
addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;if($('paper').open)return;if(k==='Escape')return hide(e);if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(dirs[k]){if(!$('talk').hidden&&$('talk').scrollHeight>$('talk').clientHeight+4&&k.startsWith('Arrow'))return;e.preventDefault();hide();look2=0;keys[k]=1;path=[];then=null}
  else if((k===' '||k==='Enter')&&(document.activeElement===document.body||document.activeElement===$('talk'))&&$('talk').hidden){const p=near();if(p){e.preventDefault();open(p)}else if(nearCat()){e.preventDefault();purr()}}});
addEventListener('keyup',e=>{delete keys[e.key.length===1?e.key.toLowerCase():e.key]});addEventListener('blur',()=>keys={});
const cv=$('world'),c=cv.getContext('2d');
cv.onclick=e=>{const[x,y]=at(e);hide();look2=0;document.activeElement?.blur?.();if(catHit(x,y))return pet();const p=placeHit(x,y);p?visit(p):walk([x,y])};

/* ---------- the cat ---------- */
let happy=0,overCat=false;const hearts=[];
const petTag=document.createElement('button');petTag.id='pet';petTag.textContent='Pet the cat';petTag.style.visibility='hidden';$('tags').append(petTag);
const nearCat=()=>Math.hypot(P.x-cat.cx,(P.y-cat.base)*1.3)<27;
const purr=()=>{P.d=P.x<cat.cx?2:1;happy=t+190;for(let i=0;i<5;i++)hearts.push({x:cat.cx-7+i*3.5,y:cat.base-15,at:t+i*11,k:i})};
const pet=()=>{hide();look2=0;if(nearCat())return purr();const side=P.x<cat.cx?-1:1,spot=[side,-side].map(s=>[cat.cx+s*17,cat.base+1]).find(([x,y])=>free(x,y));spot?walk(spot,()=>purr()):purr()};
petTag.onclick=pet;petTag.onmouseenter=()=>overCat=true;petTag.onmouseleave=()=>overCat=false;
const catFrame=()=>{const s=t/60,c=s%8;cat.img=calm?CATS[t<happy?'happy':'sit'][0]:CATS[t<happy?'happy':c>4.6&&c<6.1?'tongue':c%2.7>2.55?'blink':'sit'][s%1.6<.45||t<happy&&s%.5<.25?1:0]};
const drawHearts=(X,Y)=>{for(let i=hearts.length;i--;){const h=hearts[i],a=t-h.at;if(a>75){hearts.splice(i,1);continue}if(a<0)continue;const x=Math.round(h.x+Math.sin(a*.12+h.k)*2-X),y=Math.round(h.y-a*.3-Y);c.fillStyle=INK;c.fillRect(x-1,y,7,3);c.fillRect(x,y-1,2,5);c.fillRect(x+3,y-1,2,5);c.fillRect(x+1,y+2,3,3);c.fillStyle='#ff6f9c';c.fillRect(x,y,2,2);c.fillRect(x+3,y,2,2);c.fillRect(x,y+1,5,1);c.fillRect(x+1,y+2,3,1);c.fillRect(x+2,y+3,1,1)}};

/* ---------- pointer: an arrow carrying a bar chart, a lens for things to open, a heart for the cat ---------- */
const pointers=(()=>{
  const bars=(r,x,y,w=2,hs=[3,5,8])=>hs.forEach((h,i)=>{r(x+i*(w+1),y-h,w+2,h+1,INK)})||hs.forEach((h,i)=>r(x+1+i*(w+1),y-h+1,w,h-1,['#5fe3e0','#ffd166','#ff7ab0'][i]));
  const shapes={
   arrow:[1,1,r=>{['K','KK','KwK','KwwK','KwwwK','KwwwwK','KwwwwwK','KwwwwKKK','KwKwwK','KK.KwwK','K..KwwK','....KK'].forEach((q,y)=>[...q].forEach((c,x)=>c!=='.'&&r(x,y,1,1,c==='K'?INK:'#fffaf1')));bars(r,6,15,2,[3,5,7])}],
   lens:[6,6,r=>{blob(r,6.5,6.5,6.5,6.5,INK);blob(r,6.5,6.5,5.2,5.2,'#e3f4fb');r(3,7,2,3,'#38b8b5');r(6,5,2,5,'#eeb03c');r(9,3,1,6,'#e2668c');for(let i=0;i<4;i++){r(10+i,10+i,3,3,INK)}for(let i=0;i<4;i++)r(11+i,11+i,1,1,'#a32a4c')}],
   heart:[7,7,r=>{['..KKK...KKK..','.KppwK.KppwK.','KpppppKpppppK','KpppppppppppK','KpppppppppppK','.KpppppppppK.','..KpppppppK..','...KpppppK...','....KpppK....','.....KpK.....','......K......'].forEach((q,y)=>[...q].forEach((c,x)=>c!=='.'&&r(x+1,y+2,1,1,c==='K'?INK:c==='w'?'#ffe3ea':'#ff6f9c')))}]};
  const css={};for(const n in shapes){const[hx,hy,f]=shapes[n],one=S(16,16,f,null),big=k=>{const m=document.createElement('canvas');m.width=m.height=16*k;const x=m.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(one,0,0,16*k,16*k);return m.toDataURL()};const a=big(2),b=big(4);css[n]=[`url(${a}) ${hx*2} ${hy*2}, `,`image-set(url(${a}) 1x, url(${b}) 2x) ${hx*2} ${hy*2}, `]}
  const rule=(sel,n,end)=>css[n].map(v=>`${sel}{cursor:${v}${end}}`).join('');
  const st=document.createElement('style');st.textContent=rule('html,body,#world','arrow','auto')+rule('a,button,#world.hot','lens','pointer')+rule('#world.cat,#pet','heart','pointer');document.head.append(st);return css})();
const at=e=>[e.clientX/Z+cx,e.clientY/Z+cy];
const catHit=(x,y)=>Math.abs(x-cat.cx)<12&&y>cat.base-20&&y<cat.base+5;
const placeHit=(x,y)=>places.find(p=>x>p.o.x&&x<p.o.x+p.o.img.width&&y>p.o.y&&y<p.o.base);
$('world').addEventListener('mousemove',e=>{const[x,y]=at(e);overCat=catHit(x,y);$('world').className=overCat?'cat':placeHit(x,y)?'hot':''});
$('world').addEventListener('mouseleave',e=>{if(e.relatedTarget!==petTag)overCat=false});

/* ---------- soft background music, made by the browser note by note. Off until the visitor turns it on. ---------- */
const music=(()=>{
  const BAR=8,CHORDS=[[48,55,64,71,74],[45,52,60,67,71],[41,53,57,64,67],[43,55,59,64,69]],TUNE=[72,74,76,79,81,84],hz=m=>440*2**((m-69)/12);
  // builds the instruments on any audio context, and returns a function that writes one bar
  const band=(ac,out)=>{
    const pad=ac.createBiquadFilter(),echo=ac.createDelay(1),again=ac.createGain(),dull=ac.createBiquadFilter();
    pad.type='lowpass';pad.frequency.value=720;pad.connect(out);echo.delayTime.value=.43;again.gain.value=.34;dull.type='lowpass';dull.frequency.value=1700;echo.connect(dull).connect(again).connect(echo);dull.connect(out);
    const note=(f,type,at,rise,hold,fall,vol,to)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+rise);g.gain.setValueAtTime(vol,at+rise+hold);g.gain.exponentialRampToValueAtTime(.0001,at+rise+hold+fall);o.connect(g);for(const t of to)g.connect(t);o.start(at);o.stop(at+rise+hold+fall+.05)};
    return(n,at)=>{const R=seed(n*7919+13);R();const ch=CHORDS[n%4];
      ch.forEach((m,i)=>{note(hz(m),'triangle',at+i*.12,2.6,3,4.4,i?.05:.07,[pad]);note(hz(m)*1.003,'sine',at+i*.12,3,3,4,.035,[pad])});
      for(let k=0;k<8;k++)if(R()<.5)note(hz(TUNE[R()*6|0]),'sine',at+k+(R()<.25?.5:0),.02,0,2.2,.045+R()*.02,[out,echo])}};
  let ac,vol,write,bar=0,next=0,on=false,timer=0,off=0;
  const fill=()=>{while(next<ac.currentTime+BAR)write(bar++,next),next+=BAR};
  const play=yes=>{on=yes;clearTimeout(off);
    if(yes){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();vol=ac.createGain();vol.gain.value=0;vol.connect(ac.destination);write=band(ac,vol);next=ac.currentTime+.1}}catch{on=false;return show()}
      ac.resume().catch(()=>{});fill();clearInterval(timer);timer=setInterval(fill,1500);vol.gain.cancelScheduledValues(ac.currentTime);vol.gain.setTargetAtTime(.42,ac.currentTime,.9)}
    else if(ac){vol.gain.cancelScheduledValues(ac.currentTime);vol.gain.setTargetAtTime(0,ac.currentTime,.18);clearInterval(timer);off=setTimeout(()=>ac.suspend(),1200)}
    show()};
  const show=()=>{const b=$('tune');b.setAttribute('aria-pressed',on);b.querySelector('.long').textContent=on?'Music on':'Music off'};
  $('tune').onclick=()=>play(!on);
  document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume()});
  return{band,BAR,state:()=>({on,ctx:ac?.state,gain:vol?.gain.value})}})();

/* ---------- the loop ---------- */
let roof=0; // how far the view may rise above the map, so the top row's signs clear the menu
const size=()=>{const w=innerWidth,h=innerHeight;Z=Math.max(2,Math.floor(Math.min(w/560,h/330)));while(w/Z>PW||h/Z>PH)Z++;W=Math.ceil(w/Z);HH=Math.ceil(h/Z);cv.width=W;cv.height=HH;cv.style.width=W*Z+'px';cv.style.height=HH*Z+'px';cx=undefined;roof=Math.min(96,Math.ceil($('top').getBoundingClientRect().bottom/Z)+6)};
const fall=Array.from({length:14},(_,i)=>({x:(i*37)%160,y:(i*53)%150,v:.16+(i%5)*.04,p:i}));
let last=0,t=0,grow=0,tock=0;
const frame=now=>{
  if(document.body.classList.contains('intro')){last=now;return requestAnimationFrame(frame)}
  const dt=Math.min(3,(now-last)/16.7||1);last=now;t+=dt;
  let vx=0,vy=0;for(const k in keys)if(dirs[k]){vx+=dirs[k][0];vy+=dirs[k][1]}
  let sp=1.35*dt;
  if(vx||vy){const m=Math.hypot(vx,vy);vx=vx/m*sp;vy=vy/m*sp;const stuck=!free(P.x,P.y),shut=inCar(P.x,P.y),ok=(x,y)=>(stuck||free(x,y))&&(shut||!inCar(x,y));if(ok(P.x+vx,P.y))P.x+=vx;if(ok(P.x,P.y+vy))P.y+=vy;P.x=clamp(P.x,10,PW-10);P.y=clamp(P.y,148,PH-16)}
  else if(path.length){sp*=1.35;const[a,b]=path[0],d=Math.hypot(a-P.x,b-P.y);vx=a-P.x;vy=b-P.y;const f=Math.min(1,sp/(d||1)),nx=P.x+vx*f,ny=P.y+vy*f;
    if(inCar(nx,ny)&&!inCar(P.x,P.y)){vx=vy=0;wait+=dt; // let the car go first, and step out of its lane if it is waiting for her too
      if(wait>50){wait=0;const o=cars.find(o=>Math.abs(nx-o.x)<ride[o.k].width/2+2&&ny>o.y-9&&ny<o.y+4),y=o&&[o.y+14,o.y-20].sort((m,n)=>Math.abs(m-b)-Math.abs(n-b)).find(y=>clear(P.x,P.y,P.x,y));if(y){const to=path[path.length-1],f=then;path=[[P.x,y]];then=()=>walk(to,f)}}}
    else if(d<=sp){P.x=a;P.y=b;path.shift();if(!path.length){wait=0;if(then){const f=then;then=null;f()}}}else{P.x=nx;P.y=ny}}
  const moving=(vx||vy)&&$('talk').hidden;if(!$('talk').hidden)P.d=0;if(moving){P.d=Math.abs(vx)>Math.abs(vy)*.9?(vx<0?1:2):vy<0?3:0;P.s+=dt*.13}else P.s=0;
  if(full<goal&&(!look2||now>look2-2300)){grow+=dt*.0016;if(calm)grow=1;if(grow>.006||full+grow>=goal){full=Math.min(goal,full+grow);grow=0;paint()}}
  const ph=$('talk').hidden?0:$('talk').offsetHeight/Z+6,see=!ph&&now<look2,gx=clamp((see?TX*T+8:P.x)-W/2,0,PW-W),gy=clamp(see?TY*T-52-HH/2:P.y-(HH-ph)*(ph?.93:.6),-roof,PH-HH+ph);
  if(cx===undefined){cx=gx;cy=gy}else{const e=calm?1:Math.min(1,.09*dt);cx+=(gx-cx)*e;cy+=(gy-cy)*e}
  for(const o of cars){const w=ride[o.k].width/2,ahead=(x,g)=>{const q=(x-o.x)*o.d;return q>0&&q<g};
    const stop=(Math.abs(P.y-o.y+3)<15&&ahead(P.x,w+26)&&!ahead(P.x,w+2))||cars.some(q=>q!==o&&q.y===o.y&&ahead(q.x,w+ride[q.k].width/2+14));
    o.go+=((stop?0:1)-o.go)*.14*dt;if(!calm){const nx=o.x+o.d*o.v*(o.go<.03?0:o.go)*dt,hit=Math.abs(P.x-nx)<w+2&&P.y>o.y-9&&P.y<o.y+4;if(hit&&(P.x-o.x)*o.d>0)o.go=0;else o.x=nx}if(o.x<-60)o.x=PW+60;if(o.x>PW+60)o.x=-60}
  if(!tock||!calm&&t-tock>5){tock=t||1;for(const o of screens)showChart(o,t/60)}
  if(ending===1&&full>=goal&&now>look2&&$('talk').hidden&&!moving&&!path.length&&!$('paper').open)finale();
  const X=Math.round(cx),Y=Math.round(cy);
  c.fillStyle='#d9d5d3';c.fillRect(0,0,W,HH);c.drawImage(ground,-X,-Y);if(Y<0)c.drawImage(ground,0,0,PW,96,-X,-96-Y,PW,96);if(full>.9)for(let i=0;i<(full-.9)*1900&&i<190;i++){const l=litter[i];c.fillStyle=l[2];c.fillRect(l[0]-X,l[1]-Y,2,1)}
  c.fillStyle='#26233838';const shade=(a,b,w)=>{const h=Math.max(2,Math.round(w*.2));for(let j=-h;j<=h;j++){const k=Math.round(w*Math.sqrt(1-(j/(h+.5))**2));c.fillRect(Math.round(a-k)-X+2,Math.round(b+j)-Y,k*2,1)}};
  for(const o of things)if(o.wall)c.fillRect(o.x+8-X,o.base-1-Y,o.img.width-6,5);else shade(o.cx,o.base-1,o.sh);for(const o of cars)c.fillRect(Math.round(o.x-ride[o.k].width/2)+3-X,o.y-2-Y,ride[o.k].width-4,3);shade(P.x,P.y,6);
  const im=me[P.d][Math.floor(P.s)%4],all=[...things,{img:im,x:Math.round(P.x)-10,y:Math.round(P.y)-27,base:P.y},...cars.map(o=>{const im=(o.d>0?ride:rideL)[o.k];return{img:im,x:Math.round(o.x-im.width/2),y:o.y-im.height+1,base:o.y}})].sort((a,b)=>a.base-b.base);
  for(const o of all)if(o.x-X<W&&o.y-Y<HH&&o.x+o.img.width>X){c.drawImage(o.img,o.x-X,o.y-Y);if(o.img.lit){c.fillStyle='#ffe08a';for(const[a,b,w,h,p,s]of o.img.lit)if(calm||(t/60+s)%p<p*.5)c.fillRect(o.x+a-X,o.y+b-Y,w,h)}}
  if(!calm){if(full>.9)for(const f of fall){f.y+=f.v*dt;if(f.y>150)f.y=0;c.fillStyle=PINK[1+f.p%3];if(f.y>20)c.fillRect(Math.round(CX-80+f.x+Math.sin(t*.03+f.p)*9)-X,Math.round(BASE-140+f.y)-Y,2,1+(t*.05+f.p|0)%2)}
    c.fillStyle='#e8f8ff';for(const pool of pools)for(let i=0;i<9;i++){const q=(t*.6+i*5)%26,a=(i-4)*.9;c.fillRect(Math.round(pool.cx+a*q*.32)-X,Math.round(pool.base-20-Math.sin(q/26*3.14)*13+q*.35)-Y,1,2)}}
  catFrame();drawHearts(X,Y);{const n=nearCat()&&$('talk').hidden&&!moving&&!near(),on=t>=happy&&(n||overCat||document.activeElement===petTag),L=n&&!matchMedia('(pointer:coarse)').matches?'Pet the cat (press space)':'Pet the cat';petTag.style.visibility=on&&$('talk').hidden?'visible':'hidden';petTag.style.transform=`translate(${Math.round((cat.cx-X)*Z)}px,${Math.round((cat.base+4-Y)*Z)}px) translateX(-50%)`;if(petTag.textContent!==L)petTag.textContent=L}
  const nr=$('talk').hidden&&!moving&&near();
  // each sign belongs to its roof, so it only ever moves with the building
  for(const p of places){p.tag.style.transform=`translate(${Math.round((p.o.cx-X)*Z)}px,${Math.round((p.o.y+(p.id==='post'?2:9)-Y)*Z)-7}px) translate(-50%,-100%)`;const L=p===nr&&!matchMedia('(pointer:coarse)').matches?'Press space':p.topic;if(p.line.textContent!==L)p.line.textContent=L}
  if(!calm){const b=t%230>222;if(b!==shut){shut=b;face(b)}}
  requestAnimationFrame(frame)};
let shut=false;
big.src='me.png';
size();addEventListener('resize',size);requestAnimationFrame(frame);
window.town={begin:hello,kit:{S,seed,woods,art,clamp,big,bigTreeArt,GL,hash,cats:CATS},visit:id=>visit(places.find(p=>p.id===id),true),hide,at:()=>[P.x,P.y],tree:()=>full,cars,music,free,cat,inCar,walk,put:(x,y)=>{P.x=x;P.y=y},face:()=>P.d,frames:()=>me,go:id=>visit(places.find(p=>p.id===id))};

}
