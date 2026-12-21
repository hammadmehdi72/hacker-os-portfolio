/* ============================================================
   HAMMAD-OS graphics: vehicles, Lahore skyline, project covers
   Everything here is drawn on <canvas>; there are no image files.
   ============================================================ */
'use strict';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- vehicles: the 8 classes of PK-Traffic-1280 ---------- */
const VEHICLES = {
  car:         {label:'car',           w:66,  h:25, speed:74, color:'#00d4ff'},
  motorcycle:  {label:'motorcycle',    w:36,  h:32, speed:84, color:'#a855f7'},
  rickshaw:    {label:'auto-rickshaw', w:46,  h:37, speed:52, color:'#22c55e'},
  bus:         {label:'bus',           w:116, h:46, speed:46, color:'#f97316'},
  truck:       {label:'truck',         w:104, h:55, speed:40, color:'#eab308'},
  qingqi:      {label:'qingqi',        w:70,  h:38, speed:44, color:'#ef4444'},
  donkey_cart: {label:'donkey cart',   w:80,  h:34, speed:24, color:'#f472b6'},
  bicycle:     {label:'bicycle',       w:34,  h:33, speed:30, color:'#94a3b8'},
};
const VEHICLE_KEYS = Object.keys(VEHICLES);
const PAINTS = ['#e2e8f0','#c2410c','#1d4ed8','#64748b','#b91c1c','#0f766e'];

function poly(c, pts, fill){
  c.fillStyle = fill;
  c.beginPath();
  pts.forEach(([x,y],i)=> i ? c.lineTo(x,y) : c.moveTo(x,y));
  c.closePath(); c.fill();
}
function box(c, x, y, w, h, fill, r=0){
  c.fillStyle = fill;
  c.beginPath();
  if(r && c.roundRect) c.roundRect(x,y,w,h,r); else c.rect(x,y,w,h);
  c.fill();
}
function dot(c, x, y, r, fill){ c.fillStyle=fill; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); }
function line(c, pts, color, width=2){
  c.strokeStyle=color; c.lineWidth=width; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); pts.forEach(([x,y],i)=> i ? c.lineTo(x,y) : c.moveTo(x,y)); c.stroke();
}
function wheel(c, x, r, spin, thin=false){
  if(thin){ c.strokeStyle='#cbd5e1'; c.lineWidth=1.6; c.beginPath(); c.arc(x,-r,r-1,0,Math.PI*2); c.stroke(); }
  else { dot(c,x,-r,r,'#0b0b12'); dot(c,x,-r,r*0.5,'#94a3b8'); }
  c.save(); c.translate(x,-r); c.rotate(spin);
  line(c,[[-r*0.7,0],[r*0.7,0]], thin?'#94a3b8':'#475569', 1); line(c,[[0,-r*0.7],[0,r*0.7]], thin?'#94a3b8':'#475569', 1);
  c.restore();
}
function rider(c, x, y, shirt){
  line(c,[[x,y],[x+3,y-11]],shirt,6);
  line(c,[[x+3,y-9],[x+11,y-7]],shirt,3);
  dot(c,x+4,y-16,4,'#c68a5e');
  c.fillStyle='#1e293b'; c.beginPath(); c.arc(x+4,y-17,4.4,Math.PI,0); c.fill();
}

/* Draws facing right with the ground at y and the left edge at x. */
function drawVehicle(c, type, x, y, scale=1, {spin=0, paint=PAINTS[0], flip=false, lights=true}={}){
  const v = VEHICLES[type];
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  if(flip){ c.translate(v.w,0); c.scale(-1,1); }
  c.fillStyle='rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(v.w/2,0,v.w/2,3,0,0,Math.PI*2); c.fill();
  const glass='#9fd8ee';

  if(type==='car'){
    poly(c,[[13,-13],[21,-25],[43,-25],[53,-13]],paint);
    poly(c,[[17,-14],[23,-23],[31,-23],[31,-14]],glass);
    poly(c,[[33,-14],[33,-23],[42,-23],[49,-14]],glass);
    box(c,1,-15,64,11,paint,4);
    box(c,1,-8,64,2,'rgba(0,0,0,.25)');
    wheel(c,15,6,spin); wheel(c,51,6,spin);
  } else if(type==='motorcycle'){
    wheel(c,7,6.5,spin); wheel(c,29,6.5,spin);
    line(c,[[7,-7],[15,-13],[24,-13],[29,-7]],paint,4);
    line(c,[[24,-13],[26,-19],[23,-20]],'#cbd5e1',2);
    line(c,[[14,-14],[20,-7]],'#334155',3);
    rider(c,14,-15,'#f8fafc');
  } else if(type==='rickshaw'){
    poly(c,[[3,-6],[3,-31],[9,-36],[33,-36],[41,-20],[45,-12],[45,-6]],'#15803d');
    poly(c,[[3,-30],[9,-36],[33,-36],[37,-28],[3,-28]],'#facc15');
    poly(c,[[27,-26],[34,-26],[39,-16],[27,-16]],glass);
    box(c,8,-26,15,12,'#0b1a12',2);
    box(c,3,-12,42,2,'#facc15');
    wheel(c,11,5.5,spin); wheel(c,38,5.5,spin);
  } else if(type==='bus'){
    box(c,1,-45,114,38,'#ea580c',5);
    box(c,1,-24,114,5,'#fde047'); box(c,1,-18,114,3,'#0ea5e9');
    for(let i=0;i<6;i++) box(c,7+i*15,-40,12,12,glass,2);
    box(c,99,-41,13,17,glass,2);
    for(let i=0;i<10;i++) dot(c,8+i*10,-11,1.8,i%2?'#fde047':'#22c55e');
    wheel(c,24,7,spin); wheel(c,92,7,spin);
  } else if(type==='truck'){
    box(c,1,-41,72,33,'#1d4ed8',2);
    for(let i=0;i<5;i++){
      const px=9+i*14;
      poly(c,[[px,-35],[px+6,-26],[px,-17],[px-6,-26]],['#ef4444','#facc15','#22c55e','#f472b6','#f97316'][i]);
      dot(c,px,-26,2.2,'#fff');
    }
    box(c,1,-43,72,3,'#facc15'); box(c,1,-13,72,3,'#facc15');
    box(c,75,-34,28,27,'#dc2626',4);
    poly(c,[[64,-41],[69,-54],[97,-54],[103,-34],[75,-34],[73,-41]],'#f59e0b');
    for(let i=0;i<4;i++) dot(c,74+i*7,-46,2.3,i%2?'#ef4444':'#22c55e');
    box(c,87,-31,13,11,glass,2);
    wheel(c,15,7,spin); wheel(c,56,7,spin); wheel(c,89,7,spin);
  } else if(type==='qingqi'){
    box(c,1,-14,37,7,'#b91c1c',2);
    line(c,[[4,-14],[4,-35]],'#cbd5e1',2); line(c,[[36,-14],[36,-35]],'#cbd5e1',2);
    poly(c,[[0,-34],[3,-38],[38,-38],[42,-34]],'#ef4444');
    for(let i=0;i<5;i++) poly(c,[[1+i*8,-34],[9+i*8,-34],[5+i*8,-30]],i%2?'#facc15':'#f8fafc');
    [11,27].forEach((px,i)=>{ line(c,[[px,-14],[px,-22]],i?'#38bdf8':'#f0abfc',6); dot(c,px,-27,3.6,'#c68a5e'); });
    wheel(c,18,6,spin); wheel(c,45,6,spin); wheel(c,63,6,spin);
    line(c,[[38,-10],[48,-12],[57,-12],[63,-7]],'#475569',4);
    line(c,[[57,-12],[59,-18],[56,-19]],'#cbd5e1',2);
    rider(c,47,-14,'#fef9c3');
  } else if(type==='donkey_cart'){
    box(c,1,-17,38,5,'#92400e',1);
    [6,15,24].forEach((px,i)=> box(c,px,-25+(i%2)*2,9,9-(i%2)*2,['#d6a567','#c08a4b','#e0b47a'][i],2));
    line(c,[[38,-14],[62,-15]],'#78350f',2.5);
    wheel(c,19,8,spin,true);
    const step=Math.sin(spin*1.4)*3;
    [[52,step],[56,-step],[68,-step],[71,step]].forEach(([px,s])=> line(c,[[px,-12],[px+s,-1]],'#6b7280',2.6));
    box(c,49,-21,25,10,'#9ca3af',5);
    line(c,[[72,-18],[75,-26]],'#9ca3af',5);
    box(c,72,-30,8,6,'#9ca3af',3);
    line(c,[[73,-29],[72,-34]],'#9ca3af',2); line(c,[[76,-29],[76,-34]],'#9ca3af',2);
    line(c,[[49,-19],[46,-12]],'#6b7280',1.6);
    line(c,[[34,-18],[36,-26]],'#e2e8f0',5); dot(c,37,-30,3.4,'#c68a5e');
  } else if(type==='bicycle'){
    wheel(c,7,7,spin,true); wheel(c,27,7,spin,true);
    line(c,[[7,-7],[13,-15],[23,-15],[27,-7]],'#f87171',1.8); line(c,[[13,-15],[17,-7],[23,-15]],'#f87171',1.8);
    line(c,[[23,-15],[24,-20],[21,-21]],'#cbd5e1',1.6);
    rider(c,11,-16,'#5eead4');
  }
  if(lights && !['donkey_cart','bicycle'].includes(type)){
    const ly = type==='truck'||type==='bus' ? -13 : -11;
    const g=c.createLinearGradient(v.w,0,v.w+46,0);
    g.addColorStop(0,'rgba(255,236,170,.42)'); g.addColorStop(1,'rgba(255,236,170,0)');
    poly(c,[[v.w,ly],[v.w+46,ly-9],[v.w+46,ly+12]],g);
    dot(c,v.w-1,ly,2,'#fff4c2'); dot(c,2,ly,1.8,'#ff5252');
  }
  c.restore();
}

function drawDetection(c, type, x, y, scale=1, alpha=1, text=true){
  const v=VEHICLES[type], bw=v.w*scale+8, bh=v.h*scale+7, bx=x-4, by=y-v.h*scale-4;
  c.save(); c.globalAlpha=alpha;
  c.strokeStyle=v.color; c.lineWidth=1.6; c.strokeRect(bx,by,bw,bh);
  if(text){
    c.font='600 10px "JetBrains Mono", monospace';
    const tw=c.measureText(v.label).width+8;
    c.fillStyle=v.color; c.fillRect(bx-0.8,by-14,tw,14);
    c.fillStyle='#06060c'; c.fillText(v.label,bx+3,by-3.5);
  }
  c.restore();
}

/* ============================================================
   DESKTOP SCENE
   ============================================================ */
const SKIES = {
  rain:   {name:'Rainy night', icon:'fa-cloud-showers-heavy', sky:['#040711','#0b1430','#26305c'], far:'#141f3f', mark:'#1b2850', near:'#080d1b', trim:'#ffcf7a', rain:true, night:true},
  clear:  {name:'Clear night', icon:'fa-moon',  sky:['#02030a','#0a1030','#3a2a6b'], far:'#171a42', mark:'#232560', near:'#090a1c', trim:'#ffcf7a', night:true},
  sunset: {name:'Sunset',      icon:'fa-sun',   sky:['#2a1a57','#a63f74','#ff9a5a'], far:'#7a3565', mark:'#59275a', near:'#24112f', trim:'#ffe2a0'},
  smog:   {name:'Lahore smog', icon:'fa-smog',  sky:['#3b352b','#776246','#b08c5a'], far:'#7f6a4c', mark:'#655339', near:'#2f271c', trim:'#ffe2a0', fog:0.3},
};
const TASKBAR_H = 46, ROAD_H = 88;

const Scene = (()=>{
  let canvas, ctx, W=0, H=0, dpr=1, mode='rain', layers={}, near=[], drops=[], lanes=[[],[]], bag=[];
  let mouse={x:0.5,px:-1,py:-1}, eased=0.5, last=0, bolt=0, shoot=null, onSpot=()=>{};
  const spotted = new Set();
  const horizon = ()=> H-TASKBAR_H-ROAD_H;

  function seeded(seed){ return ()=> (seed = (seed*16807)%2147483647)/2147483647; }
  function newLayer(){
    const el=document.createElement('canvas');
    el.width=Math.ceil((W+120)*dpr); el.height=Math.ceil(H*dpr);
    const c=el.getContext('2d'); c.scale(dpr,dpr);
    return [el,c];
  }

  function minar(c, x, base, s, fill, trim){
    c.save(); c.translate(x,base); c.scale(s,s);
    [[-46,0,-34,-12],[-36,-12,-26,-24],[-27,-24,-18,-38]].forEach(([a,b,d,e])=> poly(c,[[a,b],[d,e],[-d,e],[-a,b]],fill));
    c.fillStyle=fill; c.beginPath(); c.moveTo(-15,-36); c.quadraticCurveTo(-6,-80,-7,-196); c.lineTo(7,-196); c.quadraticCurveTo(6,-80,15,-36); c.fill();
    box(c,-12,-202,24,7,fill,2); box(c,-9,-214,18,12,fill); box(c,-11,-218,22,4,fill,1);
    c.beginPath(); c.moveTo(-8,-218); c.quadraticCurveTo(-9,-232,0,-237); c.quadraticCurveTo(9,-232,8,-218); c.fill();
    line(c,[[0,-236],[0,-250]],fill,2);
    for(let i=0;i<9;i++) box(c,-1.2,-66-i*14,2.4,7,trim);
    for(let i=0;i<3;i++) box(c,-6+i*5,-211,3,6,trim);
    dot(c,0,-251,2.4,'#ff5d5d');
    c.restore();
  }
  function onion(c, x, y, r, fill, trim){
    c.fillStyle=fill; c.beginPath(); c.moveTo(x-r*0.8,y);
    c.bezierCurveTo(x-r*1.4,y-r*0.9, x-r*0.5,y-r*1.4, x,y-r*2);
    c.bezierCurveTo(x+r*0.5,y-r*1.4, x+r*1.4,y-r*0.9, x+r*0.8,y); c.fill();
    line(c,[[x,y-r*2],[x,y-r*2.45]],trim,1.6);
  }
  function mosque(c, x, base, s, fill, trim){
    c.save(); c.translate(x,base); c.scale(s,s);
    [-172,-112,112,172].forEach(px=>{
      const h=Math.abs(px)>150?150:112;
      poly(c,[[px-9,0],[px-6,-h],[px+6,-h],[px+9,0]],fill);
      box(c,px-10,-h-5,20,5,fill,1); box(c,px-10,-h*0.55,20,4,fill,1);
      [-5,0,5].forEach(o=> line(c,[[px+o,-h-5],[px+o,-h-15]],fill,1.8));
      onion(c,px,-h-14,8,fill,trim);
    });
    box(c,-112,-58,224,58,fill); box(c,-34,-80,68,80,fill);
    onion(c,0,-78,27,fill,trim); onion(c,-66,-58,20,fill,trim); onion(c,66,-58,20,fill,trim);
    const arch=(ax,aw,ah)=>{ c.fillStyle=trim; c.beginPath(); c.moveTo(ax-aw,0); c.lineTo(ax-aw,-ah*0.6); c.quadraticCurveTo(ax-aw,-ah*0.9,ax,-ah); c.quadraticCurveTo(ax+aw,-ah*0.9,ax+aw,-ah*0.6); c.lineTo(ax+aw,0); c.fill(); };
    c.globalAlpha=0.8; arch(0,17,58);
    [-94,-72,-50,50,72,94].forEach(ax=> arch(ax,7,32));
    c.restore();
  }

  function paintLayers(){
    const m=SKIES[mode], base=horizon()+2;
    let [el,c]=newLayer(); const rf=seeded(41);
    for(let x=-10;x<W+120;){ const w=26+rf()*52, h=60+rf()*H*0.26; box(c,x,base-h,w,h,m.far); if(rf()<0.3) box(c,x+w/2-1,base-h-16,2,16,m.far); x+=w-2; }
    layers.far=el;

    [el,c]=newLayer();
    const s=Math.max(0.5,Math.min(1.15,W/1300))*Math.min(1,H/760), narrow=W<700;
    mosque(c, narrow?W*0.52+40:W*0.63+60, base, narrow?s*1.1:s*1.2, m.mark, m.trim);
    minar(c, narrow?W*0.92+40:W*0.88+60, base, narrow?s*1.15:s*1.35, m.mark, m.trim);
    layers.mark=el;
    paintNear();
  }
  function paintNear(){
    const m=SKIES[mode], base=horizon()+2, [el,c]=newLayer();
    near.forEach(b=>{
      box(c,b.x,base-b.h,b.w,b.h,m.near);
      if(b.tank) { box(c,b.x+6,base-b.h-11,15,9,m.near,2); }
      const r=seeded(b.seed);
      for(let y=base-b.h+9;y<base-12;y+=17) for(let x=b.x+7;x<b.x+b.w-9;x+=14){
        const lit=r()<(b.on?0.82:0.3);
        c.globalAlpha=lit?0.9:0.12; box(c,x,y,6,8,lit?(r()<0.25?'#7dd3fc':'#ffcf7a'):'#fff',1);
      }
      c.globalAlpha=1;
    });
    layers.near=el;
  }
  function layout(){
    dpr=Math.min(1.5,window.devicePixelRatio||1);
    W=window.innerWidth; H=window.innerHeight;
    canvas.width=W*dpr; canvas.height=H*dpr;
    const r=seeded(97); near=[];
    for(let x=0;x<W+120;){
      const w=48+r()*66; // leave gaps so the landmarks stay visible
      near.push({x, w, h:26+r()*Math.min(92,H*0.12), tank:r()<0.4, seed:1+Math.floor(r()*9e5), on:false});
      x+=w+(r()<0.3?r()*50:-1);
    }
    drops=Array.from({length:Math.min(170,Math.round(W/8))},()=>({x:Math.random()*W,y:Math.random()*H,l:9+Math.random()*16,s:420+Math.random()*360}));
    lanes=[[],[]]; seedTraffic(); paintLayers();
  }

  function nextType(){ if(!bag.length) bag=[...VEHICLE_KEYS].sort(()=>Math.random()-0.5); return bag.pop(); }
  function makeVehicle(lane, x){
    const type=nextType();
    return {type,x,lane,spin:0,paint:PAINTS[Math.floor(Math.random()*PAINTS.length)],speed:VEHICLES[type].speed*(0.9+Math.random()*0.25),gap:34+Math.random()*130,hop:0,seen:0};
  }
  const scaleOf = lane => lane===0?0.92:1.18;
  const groundOf = lane => H-TASKBAR_H-(lane===0?50:11);
  const widthOf = v => VEHICLES[v.type].w*scaleOf(v.lane);
  function seedTraffic(){
    // lane 0 drives left, lane 1 drives right; index 0 is the vehicle in front
    [0,1].forEach(l=>{
      let x = l===0 ? 20 : W-130;
      while(l===0 ? x<W : x>-130){
        const v=makeVehicle(l,x); lanes[l].push(v);
        x += l===0 ? widthOf(v)+v.gap : -(150+v.gap);
      }
    });
  }
  function moveTraffic(dt){
    lanes.forEach((lane,l)=>{
      const dir=l===0?-1:1;
      lane.forEach((v,i)=>{
        const ahead=lane[i-1]; let sp=v.speed;
        if(ahead){ const gap=dir<0 ? v.x-(ahead.x+widthOf(ahead)) : ahead.x-(v.x+widthOf(v)); if(gap<16) sp=Math.min(sp,ahead.now*0.96); }
        v.now=sp; v.x+=dir*sp*dt; v.spin+=sp*dt/7; v.hop=Math.max(0,v.hop-dt*2.4); v.seen=Math.max(0,v.seen-dt);
      });
      if(lane[0] && (dir<0 ? lane[0].x+widthOf(lane[0])<-50 : lane[0].x>W+50)) lane.shift();
      const tail=lane[lane.length-1];
      if(!tail || (dir<0 ? tail.x+widthOf(tail)+tail.gap<W : tail.x-tail.gap>0)){
        const v=makeVehicle(l,0); v.x = dir<0 ? W+10 : -widthOf(v)-10; lane.push(v);
      }
    });
  }
  function vehicleAt(x,y){
    for(const l of [1,0]) for(const v of lanes[l]){
      const s=scaleOf(l), g=groundOf(l), d=VEHICLES[v.type];
      if(x>v.x-6 && x<v.x+d.w*s+6 && y<g+6 && y>g-d.h*s-8) return v;
    }
    return null;
  }

  function draw(now){
    const m=SKIES[mode], dt=Math.min(0.05,(now-last)/1000||0); last=now;
    eased+=(mouse.x-eased)*Math.min(1,dt*4);
    const shift=REDUCED_MOTION?0:(eased-0.5)*2, base=horizon();
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const g=ctx.createLinearGradient(0,0,0,base);
    g.addColorStop(0,m.sky[0]); g.addColorStop(0.55,m.sky[1]); g.addColorStop(1,m.sky[2]);
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    if(mode==='sunset'||mode==='smog'){
      const sx=W*0.42-shift*6, sy=base-90, sg=ctx.createRadialGradient(sx,sy,10,sx,sy,190);
      sg.addColorStop(0,mode==='smog'?'rgba(255,214,150,.75)':'rgba(255,240,190,1)'); sg.addColorStop(0.2,'rgba(255,196,120,.5)'); sg.addColorStop(1,'rgba(255,160,100,0)');
      ctx.fillStyle=sg; ctx.fillRect(0,0,W,base); dot(ctx,sx,sy,34,mode==='smog'?'#ffd9a0':'#fff0c0');
    }
    if(bolt>0){
      ctx.fillStyle=`rgba(190,215,255,${bolt*0.3})`; ctx.fillRect(0,0,W,base);
      ctx.globalAlpha=bolt; line(ctx,Scene._bolt,'#eaf4ff',2.4); ctx.globalAlpha=1; bolt=Math.max(0,bolt-dt*2.6);
    }
    if(shoot){
      shoot.t+=dt; const k=shoot.t/0.8, px=shoot.x+k*260, py=shoot.y+k*90;
      ctx.globalAlpha=Math.max(0,1-k); line(ctx,[[px-70,py-24],[px,py]],'#ffffff',2); dot(ctx,px,py,2.4,'#fff'); ctx.globalAlpha=1;
      if(k>=1) shoot=null;
    }
    ctx.drawImage(layers.far,-60-shift*8,0,W+120,H);
    ctx.drawImage(layers.mark,-60-shift*18,0,W+120,H);
    if(m.fog){ ctx.fillStyle=`rgba(190,155,105,${m.fog})`; ctx.fillRect(0,0,W,base); }
    ctx.drawImage(layers.near,-60-shift*34,0,W+120,H);

    // road
    const rg=ctx.createLinearGradient(0,base,0,H-TASKBAR_H); rg.addColorStop(0,'#1b1e2c'); rg.addColorStop(1,'#10121c');
    ctx.fillStyle=rg; ctx.fillRect(0,base,W,ROAD_H+TASKBAR_H);
    box(ctx,0,base,W,3,'#4b5068');
    for(let x=8;x<W;x+=58) box(ctx,x,base+ROAD_H*0.49,30,2.5,'rgba(255,214,120,.45)');
    if(!REDUCED_MOTION) moveTraffic(dt);
    const hover=mouse.px<0?null:vehicleAt(mouse.px,mouse.py);
    [0,1].forEach(l=> lanes[l].forEach(v=>{
      const s=scaleOf(l), y=groundOf(l), lift=Math.sin(v.hop*Math.PI)*12;
      drawVehicle(ctx,v.type,v.x,y-lift,s,{spin:v.spin,paint:v.paint,flip:l===0});
      if(v===hover||v.seen>0) drawDetection(ctx,v.type,v.x,y-lift,s,v===hover?1:Math.min(1,v.seen));
    }));
    if(m.rain && !REDUCED_MOTION){
      ctx.strokeStyle='rgba(180,215,255,.3)'; ctx.lineWidth=1; ctx.beginPath();
      drops.forEach(d=>{ ctx.moveTo(d.x,d.y); ctx.lineTo(d.x-d.l*0.18,d.y+d.l); d.y+=d.s*dt; d.x-=d.s*dt*0.18; if(d.y>H){ d.y=-d.l; d.x=Math.random()*(W+120); } });
      ctx.stroke();
    }
    requestAnimationFrame(draw);
  }

  function clickAt(x,y){
    const v=vehicleAt(x,y);
    if(v){ v.hop=1; v.seen=2.5; const fresh=!spotted.has(v.type); spotted.add(v.type); onSpot(v.type,fresh,spotted.size); return; }
    const base=horizon(), shift=(eased-0.5)*2;
    const b=near.find(n=>{ const bx=n.x-60-shift*34; return x>=bx && x<=bx+n.w && y<=base && y>=base-n.h; });
    if(b){ b.on=!b.on; paintNear(); return; }
    if(y<base){
      if(SKIES[mode].rain){
        const pts=[[x,0]]; let py=0,px=x; while(py<base*0.7){ py+=24+Math.random()*30; px+=(Math.random()-0.5)*52; pts.push([px,py]); }
        Scene._bolt=pts; bolt=REDUCED_MOTION?0:1;
      } else if(SKIES[mode].night) shoot={x,y,t:0};
    }
  }
  function setMode(next){
    mode=SKIES[next]?next:'rain';
    document.getElementById('os').dataset.sky=mode;
    try{ localStorage.setItem('hammad-os-sky',mode); }catch(_){ /* storage blocked */ }
    if(canvas) paintLayers();
    return SKIES[mode];
  }
  function init(el, surface, opts={}){
    canvas=el; ctx=canvas.getContext('2d'); onSpot=opts.onSpot||onSpot;
    let saved=null; try{ saved=localStorage.getItem('hammad-os-sky'); }catch(_){ /* storage blocked */ }
    layout(); setMode(saved||'rain');
    let timer; window.addEventListener('resize',()=>{ clearTimeout(timer); timer=setTimeout(layout,150); });
    window.addEventListener('pointermove',e=>{
      mouse.x=e.clientX/W; const on=e.target===surface;
      mouse.px=on?e.clientX:-1; mouse.py=e.clientY;
      surface.classList.toggle('on-vehicle', on && !!vehicleAt(e.clientX,e.clientY));
    });
    surface.addEventListener('click',e=>{ if(e.target===surface) clickAt(e.clientX,e.clientY); });
    last=performance.now(); requestAnimationFrame(draw);
  }
  return {init, setMode, current:()=>mode, next(){ const k=Object.keys(SKIES); return setMode(k[(k.indexOf(mode)+1)%k.length]); }, vehicles:()=>lanes.flat(), clickAt, groundOf, _bolt:[]};
})();

/* ============================================================
   PROJECT COVERS: animated art, reacts to the pointer (mx 0..1)
   ============================================================ */
function checker(c,x,y,w,h){
  for(let i=0;i*10<h;i++) for(let j=0;j*10<w;j++) box(c,x+j*10,y+i*10,10,10,(i+j)%2?'#2b2b40':'#3a3a55');
}
const COVERS = {
  pk_traffic(c,w,h,t){
    const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#141b3c'); g.addColorStop(1,'#5b2f6d');
    c.fillStyle=g; c.fillRect(0,0,w,h);
    const s=h/125; box(c,0,h*0.5,w,h*0.5,'#1b1e2c');
    for(let x=-(t*30%50);x<w;x+=50) box(c,x,h*0.72,26,2,'rgba(255,214,120,.5)');
    const row=(list,y,k,dir)=>{ const span=w+260*k; list.forEach((type,i)=>{
      const x=((i*span/list.length + dir*t*16)%span+span)%span-130*k;
      drawVehicle(c,type,x,y,k,{spin:t*3,paint:PAINTS[i+1],flip:dir<0}); drawDetection(c,type,x,y,k,1,h>110);
    }); };
    row(['truck','rickshaw','car','donkey_cart'],h*0.68,s*0.8,-1);
    row(['bus','qingqi','motorcycle'],h*0.95,s*0.95,1);
  },
  fabric_defect(c,w,h,t,mx){
    c.fillStyle='#27406b'; c.fillRect(0,0,w,h);
    const off=t*10%8; c.lineWidth=2;
    c.strokeStyle='rgba(125,170,225,.4)'; c.beginPath(); for(let x=-off;x<w;x+=8){ c.moveTo(x,0); c.lineTo(x,h); } c.stroke();
    c.strokeStyle='rgba(12,26,54,.5)'; c.beginPath(); for(let y=0;y<h;y+=6){ c.moveTo(0,y); c.lineTo(w,y); } c.stroke();
    const flaws=[[0.2,0.38,'hole','#ef4444'],[0.52,0.66,'stain','#f59e0b'],[0.82,0.34,'knot','#22c55e']];
    const scan=(mx==null ? (Math.sin(t*0.8)+1)/2 : mx)*w;
    flaws.forEach(([fx,fy,name,col])=>{
      const x=fx*w,y=fy*h,r=h*0.075;
      if(name==='hole') dot(c,x,y,r,'#060a14');
      else if(name==='stain'){ c.globalAlpha=0.65; dot(c,x,y,r*1.25,'#4a3216'); dot(c,x+r,y+r*0.4,r*0.8,'#4a3216'); c.globalAlpha=1; }
      else { dot(c,x,y,r*0.7,'#b9d2f2'); line(c,[[x-r*1.6,y-3],[x+r*1.6,y+4]],'#b9d2f2',2); }
      if(Math.abs(scan-x)<w*0.17){
        const hg=c.createRadialGradient(x,y,2,x,y,r*3.6); hg.addColorStop(0,'rgba(255,70,50,.65)'); hg.addColorStop(0.5,'rgba(255,205,60,.3)'); hg.addColorStop(1,'rgba(255,205,60,0)');
        c.fillStyle=hg; c.fillRect(x-r*4,y-r*4,r*8,r*8);
        c.strokeStyle=col; c.lineWidth=2; c.strokeRect(x-r*2,y-r*2,r*4,r*4);
        c.font='600 10px "JetBrains Mono", monospace'; c.fillStyle=col; c.fillText(name,x-r*2,y-r*2-4);
      }
    });
    const lg=c.createLinearGradient(scan-26,0,scan+26,0); lg.addColorStop(0,'rgba(0,212,255,0)'); lg.addColorStop(0.5,'rgba(0,212,255,.55)'); lg.addColorStop(1,'rgba(0,212,255,0)');
    c.fillStyle=lg; c.fillRect(scan-26,0,52,h);
  },
  bg_remover(c,w,h,t,mx){
    const cut=(mx==null ? 0.5+Math.sin(t*0.8)*0.3 : mx)*w, s=h/62;
    checker(c,0,0,w,h);
    c.save(); c.beginPath(); c.rect(0,0,cut,h); c.clip();
    const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#ff9a5a'); g.addColorStop(1,'#a63f74'); c.fillStyle=g; c.fillRect(0,0,w,h);
    dot(c,w*0.22,h*0.32,h*0.13,'#ffe9b0');
    for(let i=0;i<14;i++) box(c,i*w/13,h*(0.5-(i*7%5)*0.05),w/15,h*0.5,'#59275a');
    box(c,0,h*0.84,w,h*0.16,'#24112f'); c.restore();
    drawVehicle(c,'rickshaw',w/2-23*s,h*0.9,s,{lights:false});
    box(c,cut-1.5,0,3,h,'#fff'); dot(c,cut,h/2,9,'#fff');
    line(c,[[cut-3,h/2-3],[cut-6,h/2],[cut-3,h/2+3]],'#111',1.6); line(c,[[cut+3,h/2-3],[cut+6,h/2],[cut+3,h/2+3]],'#111',1.6);
  },
  nutritrack(c,w,h,t){
    const g=c.createLinearGradient(0,0,w,h); g.addColorStop(0,'#064e3b'); g.addColorStop(1,'#0f766e'); c.fillStyle=g; c.fillRect(0,0,w,h);
    const cx=w*0.32, cy=h/2, r=h*0.33, grow=REDUCED_MOTION?1:Math.min(1,t/1.2);
    dot(c,cx,cy,r*0.78,'#f8fafc'); dot(c,cx,cy,r*0.62,'#e2e8f0');
    dot(c,cx-r*0.2,cy-r*0.12,r*0.24,'#ef4444'); dot(c,cx+r*0.22,cy-r*0.16,r*0.2,'#22c55e'); dot(c,cx+r*0.03,cy+r*0.24,r*0.23,'#f59e0b');
    let a=-Math.PI/2; c.lineWidth=r*0.17; c.lineCap='butt';
    [[0.45,'#fbbf24'],[0.3,'#38bdf8'],[0.18,'#f472b6']].forEach(([f,col])=>{ const e=a+f*Math.PI*2*grow; c.strokeStyle=col; c.beginPath(); c.arc(cx,cy,r,a,e); c.stroke(); a=e; });
    ['#fbbf24','#38bdf8','#f472b6'].forEach((col,i)=>{ const y=h*(0.3+i*0.18), bw=w*0.32; box(c,w*0.6,y,bw,h*0.07,'rgba(0,0,0,.28)',4); box(c,w*0.6,y,bw*[0.8,0.6,0.42][i]*grow,h*0.07,col,4); });
  },
  hammad_os(c,w,h,t){
    const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#0a0f26'); g.addColorStop(1,'#33275f'); c.fillStyle=g; c.fillRect(0,0,w,h);
    dot(c,w*0.84,h*0.24,h*0.1,'#fff3cf');
    [[0.1,0.18,0.42,0.5],[0.4,0.36,0.44,0.46]].forEach(([x,y,ww,hh],i)=>{
      const wx=x*w+Math.sin(t*0.8+i*2)*5, wy=y*h+Math.cos(t*0.7+i)*3;
      box(c,wx,wy,ww*w,hh*h,'#1e1e2e',6); box(c,wx,wy,ww*w,h*0.1,'#34344e',6);
      ['#ef4444','#eab308','#22c55e'].forEach((col,k)=> dot(c,wx+9+k*8,wy+h*0.05,2.4,col));
      for(let k=0;k<3;k++) box(c,wx+9,wy+h*(0.17+k*0.085),ww*w*(0.35+((k*3+i)%4)*0.12),h*0.03,['#00d4ff','#a855f7','#22c55e'][k],2);
    });
    box(c,0,h*0.91,w,h*0.09,'#14141f');
  },
};
function mountCover(canvas, key){
  const c=canvas.getContext('2d'), start=performance.now(); let mx=null;
  canvas.addEventListener('pointermove',e=>{ const r=canvas.getBoundingClientRect(); mx=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)); });
  canvas.addEventListener('pointerleave',()=> mx=null);
  (function frame(now){
    if(!canvas.isConnected) return;
    const w=canvas.clientWidth, h=canvas.clientHeight, d=Math.min(1.5,window.devicePixelRatio||1);
    if(w && h){
      if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){ canvas.width=Math.round(w*d); canvas.height=Math.round(h*d); }
      c.setTransform(d,0,0,d,0,0);
      COVERS[key](c,w,h,REDUCED_MOTION?1.5:Math.max(0,(now-start)/1000),mx);
    }
    requestAnimationFrame(frame);
  })(start);
}
