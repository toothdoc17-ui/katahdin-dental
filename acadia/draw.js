// Original drawings that stand in for scans. draw(kind, sick) returns a 640x480 JPEG data URL.
const CTDraw=(()=>{
const W=640,H=480;let c,g;
const A='#070707',S='#6a6a6a',S2='#7d7d7d',B='#e6e6e6',B2='#b9b9b9';
const path=(d,f,s,w)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w||4;g.lineCap=g.lineJoin='round';g.stroke(p)}};
const el=(x,y,a,b,f,s,w,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||4;g.stroke()}};
const mirror=f=>{f();g.save();g.translate(W,0);g.scale(-1,1);f(1);g.restore()};
const grain=(n=16)=>{const d=g.getImageData(0,0,W,H),a=d.data;let r=7;for(let i=0;i<a.length;i+=4){r=(r*16807)%2147483647;const v=(r/2147483647-.5)*n;a[i]+=v;a[i+1]+=v;a[i+2]+=v}g.putImageData(d,0,0)};
const text=(t,x,y,f='#7dff8a',s=24)=>{g.font=`700 ${s}px Arial`;g.fillStyle=f;g.textAlign='center';g.fillText(t,x,y)};
function nose(inner,k){
 path('M110 480C130 260 220 40 320 34C420 40 510 260 530 480Z',S);
 const w=inner?(k?9:17):(k?15:29),top=inner?120:110;
 mirror(m=>{const q=m&&k?w*.45:w;path(`M${304-(inner?0:3)} ${top}C${300-q*1.2} ${top+70} ${298-q*2.2} 300 ${296-q*2.6} 480L306 480C304 360 306 220 ${304} ${top}Z`,A)});
 path(k?'M320 96C322 200 342 270 330 340S322 420 320 480':'M320 96L320 480',null,S2,inner?13:16);
 if(inner)mirror(()=>path('M196 480C210 350 240 230 292 128',null,B,15));
}
function coronal(k){ // k: 'tu' big turbinates, 'se' bent septum
 el(320,250,300,262,'#555');mirror(()=>{el(140,95,74,62,'#767676',B,9);path('M88 200C130 176 196 190 214 232C222 290 200 336 160 340C112 330 82 270 88 200Z',A,B,8);
 path('M316 96C268 104 250 160 238 232C232 290 240 336 262 344L318 344Z',A,B,7)});
 path('M196 352C260 338 380 338 444 352L452 372C380 360 260 360 188 372Z',B);
 path(k==='se'?'M320 92C318 150 316 178 326 212C350 250 356 266 332 296C322 312 320 330 320 346':'M320 92L320 346',null,'#cfcfcf',k==='se'?10:8);
 if(k==='se')path('M346 262L374 270L342 280Z','#cfcfcf');
 mirror(()=>{const b=k==='tu';path('M254 176C276 170 290 186 284 206',null,S2,b?22:13);path(b?'M244 246C276 234 300 250 294 276':'M246 246C268 236 284 250 278 268',null,S2,b?28:15);
 path(b?'M250 300C284 278 306 300 298 322C284 334 262 328 252 320Z':'M246 304C266 292 280 304 274 320',b?'#8a8a8a':null,'#8a8a8a',b?16:17);path(b?'M250 304C276 292 290 302 290 314':'M246 304C262 296 270 304 268 314',null,'#d0d0d0',4)});
}
function palate(k,mm){const d=k?44:0;el(320,240,330,300,'#5a5a5a');
 mirror(()=>{path(`M320 ${k?120:146}C${262+d} ${k?122:148} ${206+d} 170 ${186+d} 236L${150+d} 236C${140+d} 170 ${190+d} 96 320 96Z`,B2);
 path(`M${146+d} 214L${204+d} 214L${200+d} 262C${196+d} 290 ${156+d} 290 ${150+d} 262Z`,'#fff');path(`M${150+d} 306L${204+d} 306L${196+d} 372L${160+d} 372Z`,'#fafafa');path(`M${132+d} 362L${214+d} 356L${200+d} 452L${156+d} 462Z`,B2)});
 path(`M${206+d} 262C${230+d} ${k?250:214} ${410-d} ${k?250:214} ${434-d} 262L${430-d} 420L${210+d} 420Z`,S2);
 path(`M${214+d} 238C${240+d} ${k?134:166} ${400-d} ${k?134:166} ${426-d} 238C${400-d} ${k?240:206} ${240+d} ${k?240:206} ${214+d} 238Z`,A);
 return()=>{const y=246,a=206+d,b=434-d;path(`M${a} ${y}L${b} ${y}M${a} ${y-10}L${a} ${y+10}M${b} ${y-10}L${b} ${y+10}`,null,'#7dff8a',4);text(mm+' mm',320,y-12)};
}
function dome(k){el(320,250,330,300,'#565656');path('M130 0L510 0L520 210C470 150 170 150 120 210Z',B2);path('M136 224C190 158 450 158 504 224L520 330L120 330Z',A);
 path(k?'M112 480L118 330C140 236 236 214 292 254C308 268 316 282 320 296C324 282 332 268 348 254C404 214 500 236 522 330L528 480Z':'M112 480L118 330C150 236 230 206 320 206C410 206 490 236 522 330L528 480Z',S2)}
function side(k){ // k: 'to' low tongue, 'sp' long soft palate
 path('M40 0L640 0L640 480L90 480C70 440 84 410 70 380C40 360 60 340 56 320C30 300 50 280 60 262C20 250 40 200 60 170Z',S);
 [70,170,270,370].forEach((y,i)=>path(`M560 ${y}L632 ${y+6}L632 ${y+80}L556 ${y+74}Z`,B));
 path('M110 190C200 168 300 164 390 172L392 192C300 188 210 192 116 214Z',B);path('M100 196L132 206L122 262L102 262Z','#fff');path('M108 280L132 280L138 334L112 336Z','#fff');path('M104 336L150 330C156 380 150 430 128 452C108 440 98 380 104 336Z',B);
 path('M400 0L530 0L520 120L512 480L430 480C452 400 470 330 462 262C452 214 420 180 392 160Z',A);path('M110 60C200 40 340 44 392 90L392 158C300 152 200 160 112 178Z',A);path('M150 92C220 82 320 84 370 100L368 126C300 120 210 124 156 134Z',S2);
 const lo=k==='to';path(lo?'M146 300C180 262 300 250 390 282C446 300 470 340 452 400L432 480L170 480C140 420 134 350 146 300Z':'M140 240C180 200 320 192 400 214C440 240 452 330 440 400L426 480L170 480C136 420 128 300 140 240Z',S2);
 if(lo)path('M140 232C210 200 330 196 392 204C410 226 424 252 432 282C350 240 210 244 142 292Z',A);
 path(k==='sp'?'M386 172C430 180 470 226 478 290C484 340 474 376 460 378C446 372 440 330 432 290C424 250 406 214 384 194Z':'M386 172C420 178 446 204 452 240C454 262 444 268 438 258C428 230 408 208 384 194Z','#8f8f8f');
}
function air(k,mm){g.fillStyle='#101010';g.fillRect(0,0,W,H);
 const w=k?[92,80,58,34,26,38,60,70]:[104,98,92,86,82,86,92,96],col=k?['#3f7bff','#2fd0d8','#5bd65b','#f0b02c','#e5432f','#ee7a2c','#a9d84a','#4cc9a0']:['#3f7bff','#3b8dff','#31b4e8','#2fd0c0','#3fd08a','#35cdb0','#31b4e8','#3f7bff'];
 const L=[],R=[];w.forEach((v,i)=>{const y=40+i*56,x=280+Math.sin(i/2)*16;L.push([x-v,y]);R.unshift([x+v*.9,y])});
 const gr=g.createLinearGradient(0,40,0,432);col.forEach((q,i)=>gr.addColorStop(i/7,q));const p=[...L,...R];g.beginPath();p.forEach((a,i)=>{const b=p[(i+1)%p.length],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;i?g.quadraticCurveTo(a[0],a[1],mx,my):g.moveTo(mx,my)});g.closePath();g.fillStyle=gr;g.fill();
 const sh=g.createLinearGradient(170,0,390,0);sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(.4,'rgba(255,255,255,.22)');sh.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=sh;g.fill();
 const b=g.createLinearGradient(0,40,0,432);['#3f7bff','#2fd0d8','#5bd65b','#f0e02c','#f0902c','#d51f1f'].forEach((q,i)=>b.addColorStop(i/5,q));g.fillStyle=b;g.fillRect(548,40,22,392);g.textAlign='left';
 const y=k?264:264,s=k?40:92;path(`M${288-s} ${y}L${284+s} ${y}`,null,'#ffe94a',5);text(mm+' mm²',430,y+8,'#ffe94a',26);text('Narrowest spot',440,y+38,'#fff',18);text('Wide',600,58,'#fff',17);text('Tight',600,430,'#fff',17)}
function condF(k){g.fillStyle='#4b4b4b';g.fillRect(0,0,W,H);path('M60 0L580 0L580 110C500 90 420 70 320 72C220 70 140 90 60 110Z',B2);path('M60 110C140 90 220 70 320 72C420 70 500 90 580 110',null,'#fff',9);
 path(k?'M170 168C210 150 250 158 300 152C350 148 420 150 470 176C486 210 440 270 410 340L396 480L250 480L236 340C210 270 158 214 170 168Z':'M168 196C186 132 250 110 320 110C390 110 454 132 472 196C468 260 424 290 404 350L392 480L250 480L236 350C214 290 172 260 168 196Z','#a2a2a2','#f4f4f4',10);
 if(k){el(262,184,13,9,'#4b4b4b');el(372,190,16,10,'#555')}}
function condS(k){g.fillStyle='#4b4b4b';g.fillRect(0,0,W,H);path('M0 0L640 0L640 210C600 250 560 210 520 190C470 60 230 50 190 180C170 250 120 270 60 230L0 200Z',B2);path('M0 200L60 230C120 270 170 250 190 180C230 50 470 60 520 190C560 210 600 250 640 210',null,'#fff',9);
 path(k?'M232 210C250 180 300 172 350 176C400 178 432 196 438 226C430 270 400 300 396 360L410 480L290 480L290 360C276 320 262 290 246 262L196 238Z':'M262 200C270 140 400 134 420 200C428 250 396 290 392 350L404 480L286 480L288 350C284 290 254 250 262 200Z','#a2a2a2','#f4f4f4',10);if(k){el(330,206,15,9,'#555')}}
function bite(k){g.fillStyle='#0d1a22';g.fillRect(0,0,W,H);const h=k?[30,38,44,52,60,70,58,96,130,150,176,190,168,150]:[104,108,104,100,96,92,90,90,92,96,100,104,108,104];h.forEach((v,i)=>{const x=52+i*39,q=v/200;g.fillStyle=q>.7?'#e5432f':q>.55?'#f0902c':q>.4?'#5bd65b':'#3f7bff';g.fillRect(x,390-v*1.7,28,v*1.7)});path('M40 392L600 392M320 60L320 392',null,'#dfe',2);text(k?'Left 31%':'Left 50%',170,46,'#fff');text(k?'Right 69%':'Right 50%',470,46,'#fff');text('Back',70,424,'#fff',18);text('Front',320,424,'#fff',18);text('Back',570,424,'#fff',18)}
const F={ev:k=>nose(0,k),iv:k=>nose(1,k),tu:k=>coronal(k?'tu':''),se:k=>coronal(k?'se':''),aw:k=>air(k,k?148:290),to:k=>side(k?'to':''),tt:k=>dome(k),hp:k=>palate(k,k?33:41),sp:k=>side(k?'sp':''),cf:k=>condF(k),cs:k=>condS(k),bb:k=>bite(k)};
return(kind,sick,flip)=>{const mk=()=>{const n=document.createElement('canvas');n.width=W;n.height=H;return n};const a=mk();c=a;g=a.getContext('2d');g.fillStyle='#050505';g.fillRect(0,0,W,H);const after=F[kind](sick);
 const b=mk();g=b.getContext('2d');const color=kind==='aw'||kind==='bb';if(flip){g.translate(W,0);g.scale(-1,1)}g.filter=color?'none':'blur(2.4px)';g.drawImage(a,0,0);g.filter='none';g.setTransform(1,0,0,1,0,0);if(!color)grain();if(typeof after==='function')after();return b.toDataURL('image/jpeg',.86)};
})();
