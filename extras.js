/* ============================================================
   HAMMAD-OS extras: Beat the AI game, guided tour, traffic cam
   ============================================================ */
'use strict';

/* ---------- BEAT THE AI ----------
   Micro F1 on the 427 held-out PK-Traffic images, from the project README. */
const AI_SCORES = [
  {name:'Our fine-tuned Qwen2-VL', f1:81.4, ours:true},
  {name:'Our fine-tuned YOLO26m', f1:79.8, ours:true},
  {name:'Claude (zero-shot)', f1:73.5},
  {name:'GPT-4o (zero-shot)', f1:72.7},
];
const GAME_ROUNDS = [7,11,15,20,26];
const LOOK_SECONDS = 4;

function makeStreet(count, w, h){
  const street=[], rows=4;
  for(let r=0;r<rows;r++){
    const scale=(0.62+r*0.16)*Math.min(1,w/520)*1.05, y=h*(0.47+r*0.165);
    const n=Math.floor(count/rows)+(r>=rows-count%rows?1:0), width=k=>VEHICLES[k].w*scale;
    // pick types that fit the row side by side, so no vehicle is ever hidden behind its neighbour
    let types; const small=['motorcycle','bicycle','rickshaw','car'];
    for(let attempt=0;attempt<60;attempt++){
      const pool=attempt<40?VEHICLE_KEYS:small;
      types=Array.from({length:n},()=>pool[Math.floor(Math.random()*pool.length)]);
      if(types.reduce((a,k)=>a+width(k)+6,10)<=w) break;
    }
    const spare=Math.max(0,w-10-types.reduce((a,k)=>a+width(k)+6,0));
    const cuts=types.map(()=>Math.random()*spare).sort((a,b)=>a-b);
    let used=5;
    types.forEach((type,i)=>{
      street.push({type,x:used+cuts[i],y,scale,paint:PAINTS[Math.floor(Math.random()*PAINTS.length)],flip:r<2,phase:Math.random()*6});
      used+=width(type)+6;
    });
  }
  return street;
}
const countScore = (truth,guess)=> truth+guess ? 2*Math.min(truth,guess)/(truth+guess)*100 : 0;

function openGame(){
  createWindow({
    id:'game', title:'BEAT_THE_AI.exe', icon:'fa-gamepad', width:620, height:560, x:Math.max(60,window.innerWidth/2-310), y:30,
    bodyHTML:`<div class="game">
      <div class="game-top mono"><span id="g-round">READY?</span><span id="g-dots">${GAME_ROUNDS.map(()=>'<i></i>').join('')}</span></div>
      <div class="game-view"><canvas id="g-canvas"></canvas><div id="g-timer"></div></div>
      <div id="g-panel"></div>
    </div>`,
    onMount:(el)=>{
      const $=s=>el.querySelector(s), canvas=$('#g-canvas'), c=canvas.getContext('2d'), panel=$('#g-panel');
      let street=[], phase='intro', round=0, sumTruth=0, sumGuess=0, sumHit=0, revealAt=0, size=[0,0], look;

      (function frame(now){
        if(!canvas.isConnected){ clearTimeout(look); return; }
        const w=canvas.clientWidth, h=canvas.clientHeight, d=Math.min(1.5,window.devicePixelRatio||1);
        if(w && (size[0]!==w||size[1]!==h)){
          // keep the same vehicles if the window is resized mid-round
          if(size[0]) street.forEach(v=>{ v.x*=w/size[0]; v.y*=h/size[1]; v.scale*=Math.min(w/size[0],h/size[1]); });
          size=[w,h]; canvas.width=w*d; canvas.height=h*d;
          if(!street.length) street=makeStreet(9,w,h);
        }
        c.setTransform(d,0,0,d,0,0);
        const g=c.createLinearGradient(0,0,0,h*0.4); g.addColorStop(0,'#1a1f4a'); g.addColorStop(1,'#a0527a'); c.fillStyle=g; c.fillRect(0,0,w,h);
        for(let i=0;i<18;i++) box(c,i*w/17,h*(0.3-(i*7%5)*0.045),w/19,h*0.3,'#241c42');
        box(c,0,h*0.34,w,h*0.66,'#1c1f2d');
        for(let x=0;x<w;x+=54) box(c,x,h*0.7,28,2.5,'rgba(255,214,120,.35)');
        const t=now/1000, shown=phase==='reveal'?Math.floor((now-revealAt)/70):0;
        street.forEach((v,i)=>{
          const x=v.x+(REDUCED_MOTION?0:Math.sin(t*1.6+v.phase)*2);
          drawVehicle(c,v.type,x,v.y,v.scale,{spin:t*4,paint:v.paint,flip:v.flip,lights:false});
          v._x=x;
        });
        if(phase==='reveal') street.slice(0,shown).forEach(v=> drawDetection(c,v.type,v._x,v.y,v.scale,1,false));
        if(phase==='guess'){ c.fillStyle='rgba(6,6,14,.93)'; c.fillRect(0,0,w,h); c.fillStyle='#00d4ff'; c.font='700 18px Orbitron, sans-serif'; c.textAlign='center'; c.fillText('SIGNAL LOST',w/2,h/2); c.textAlign='left'; }
        requestAnimationFrame(frame);
      })(performance.now());

      const mark=()=> el.querySelectorAll('#g-dots i').forEach((dt,i)=> dt.className=i<round?'done':i===round&&phase!=='intro'?'now':'');
      function intro(){
        phase='intro'; round=sumTruth=sumGuess=sumHit=0; mark(); $('#g-round').textContent='READY?';
        panel.innerHTML=`<h3>Can you count traffic better than GPT-4o?</h3>
          <p>You get ${LOOK_SECONDS} seconds to look at each street. Then tell me how many vehicles you saw. Bikes and donkey carts count too.</p>
          <button class="btn primary" id="g-start">Start the count</button>`;
        $('#g-start').addEventListener('click',play);
      }
      function play(){
        phase='look'; street=makeStreet(GAME_ROUNDS[round],size[0]||560,size[1]||260); mark();
        $('#g-round').textContent=`STREET ${round+1} OF ${GAME_ROUNDS.length}`;
        panel.innerHTML='<h3>Count everything with wheels...</h3>';
        const timer=$('#g-timer'); timer.style.transition='none'; timer.style.width='100%'; void timer.offsetWidth;
        timer.style.transition=`width ${LOOK_SECONDS}s linear`; timer.style.width='0%';
        look=setTimeout(ask,LOOK_SECONDS*1000);
      }
      function ask(){
        if(!canvas.isConnected) return;
        phase='guess';
        panel.innerHTML=`<h3>How many vehicles did you see?</h3>
          <div class="game-guess"><button class="btn" data-d="-1" aria-label="One less">−</button><input type="text" inputmode="numeric" maxlength="2" id="g-in" value="10" aria-label="Your count"><button class="btn" data-d="1" aria-label="One more">+</button><button class="btn primary" id="g-ok">Lock it in</button></div>`;
        const inp=$('#g-in');
        el.querySelectorAll('[data-d]').forEach(b=> b.addEventListener('click',()=> inp.value=Math.max(0,Math.min(99,(parseInt(inp.value,10)||0)+Number(b.dataset.d)))));
        $('#g-ok').addEventListener('click',()=> reveal(inp));
        inp.addEventListener('keydown',e=>{ if(e.key==='Enter') reveal(inp); });
        if(!window.matchMedia('(pointer:coarse)').matches){ inp.focus(); inp.select(); }
      }
      function reveal(inp){
        const guess=parseInt(inp.value,10);
        if(!(guess>=0)){ inp.focus(); return; }
        const truth=street.length; sumTruth+=truth; sumGuess+=guess; sumHit+=Math.min(truth,guess);
        phase='reveal'; revealAt=performance.now();
        const off=guess-truth, verdict=off===0?'Perfect count.':off>0?`${off} too many.`:`You missed ${-off}.`;
        round++; mark();
        panel.innerHTML=`<h3>${verdict}</h3><p>You said <b>${guess}</b>. There were <b>${truth}</b>.</p>
          <button class="btn primary" id="g-next">${round<GAME_ROUNDS.length?'Next street':'See the leaderboard'}</button>`;
        $('#g-next').addEventListener('click', round<GAME_ROUNDS.length?play:finish);
      }
      function finish(){
        phase='reveal'; trackEgg('beat-the-ai');
        const you=2*sumHit/(sumTruth+sumGuess)*100;
        const board=[...AI_SCORES,{name:'You',f1:you,you:true}].sort((a,b)=>b.f1-a.f1);
        const gpt=AI_SCORES.find(a=>a.name.startsWith('GPT')).f1;
        $('#g-round').textContent='LEADERBOARD';
        panel.innerHTML=`<h3>${you>AI_SCORES[0].f1?'You beat every model.':you>gpt?'You beat GPT-4o.':'The machines win this time.'}</h3>
          ${barsHTML(board.map(b=>({label:b.name,value:b.f1,text:b.f1.toFixed(1),hot:b.you})),100)}
          <p class="fine">Models: F1 score on 427 real street images, counted per vehicle type. You: the same formula on total counts from drawn streets, so it's just for fun.</p>
          <button class="btn primary" id="g-again">Play again</button> <button class="btn" id="g-proj">See the research</button>`;
        runBars(panel);
        $('#g-again').addEventListener('click',()=>{ intro(); play(); });
        $('#g-proj').addEventListener('click',()=> openProjectItem('pk_traffic'));
        if(you>gpt) launchConfetti(el);
      }
      intro();
    }
  });
}

/* ---------- animated bars, shared by the game and project pages ---------- */
function barsHTML(rows,max){
  return `<div class="bars">${rows.map(r=>`<div class="bar-row${r.hot?' hot':''}"><span class="bl">${r.label}</span><span class="bt"><i data-w="${Math.min(100,r.value/max*100)}"></i></span><span class="bv">${r.text}</span></div>`).join('')}</div>`;
}
function runBars(root){ requestAnimationFrame(()=>requestAnimationFrame(()=> root.querySelectorAll('.bt i').forEach(i=> i.style.width=i.dataset.w+'%'))); }

/* ---------- guided tour ---------- */
const TOUR = [
  {open:()=>openAbout(), id:'about', title:'Meet Hammad', text:'AI/ML engineer in Lahore, focused on computer vision. Open to work.'},
  {open:()=>openProjectItem('pk_traffic'), id:'proj-pk_traffic', title:'The flagship project', text:'A traffic benchmark where our fine-tuned models count vehicles more accurately than GPT-4o.'},
  {open:()=>openProjectItem('fabric_defect'), id:'proj-fabric_defect', title:'Built for speed', text:'A fabric inspector made 9x faster. Move your pointer over the cloth to scan it.'},
  {open:()=>openCareer(), id:'career', title:'Experience', text:'NetSol, DaFi Labs, and President of the Virtual Reality Society at FCCU.'},
  {open:()=>openInbox(), id:'inbox', title:'Say hello', text:'Read the resume or send an email. That is the whole tour.', last:true},
];
function startTour(){
  document.getElementById('tour')?.remove();
  [...WM.windows.keys()].forEach(closeWindow);
  const card=document.createElement('div'); card.id='tour'; card.setAttribute('role','dialog'); card.setAttribute('aria-label','Guided tour');
  document.getElementById('os').appendChild(card);
  let step=-1;
  const end=()=> card.remove();
  function go(n){
    if(step>=0) closeWindow(TOUR[step].id);
    step=n; const s=TOUR[step];
    setTimeout(()=>{ if(!card.isConnected) return; s.open(); centre(s.id); },200);
    card.innerHTML=`<div class="tour-dots">${TOUR.map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>
      <div class="tour-text"><b>${s.title}</b><span>${s.text}</span></div>
      <div class="tour-btns">${step?'<button class="btn" data-a="back">Back</button>':''}<button class="btn" data-a="end">End tour</button>
      ${s.last?'<a class="btn primary" href="Hammad_Mehdi_Resume.pdf" target="_blank" rel="noopener">View resume</a>':'<button class="btn primary" data-a="next">Next</button>'}</div>`;
    card.querySelector('[data-a=back]')?.addEventListener('click',()=>go(step-1));
    card.querySelector('[data-a=next]')?.addEventListener('click',()=>go(step+1));
    card.querySelector('[data-a=end]').addEventListener('click',end);
  }
  function centre(id){
    const w=WM.windows.get(id); if(!w) return;
    const room=window.innerHeight-200;
    if(w.el.offsetHeight>room) w.el.style.height=Math.max(260,room)+'px';
    w.el.style.left=Math.max(8,(window.innerWidth-w.el.offsetWidth)/2)+'px';
    w.el.style.top=Math.max(8,(room-w.el.offsetHeight)/2+10)+'px';
  }
  setTimeout(()=>go(0),200);
}

/* ---------- traffic cam: spot all 8 vehicle types ---------- */
function initTrafficCam(){
  const hud=document.getElementById('cam-hud');
  hud.innerHTML=`<div class="cam-title mono"><i class="fa-solid fa-video"></i> TRAFFIC CAM <b id="cam-n">0/8</b></div>
    <div class="cam-grid">${VEHICLE_KEYS.map(k=>`<canvas data-v="${k}" width="88" height="60" title="${VEHICLES[k].label}"></canvas>`).join('')}</div>
    <div class="cam-hint">Click the traffic to detect all 8 types</div>`;
  hud.querySelectorAll('canvas').forEach(cv=>{
    const v=VEHICLES[cv.dataset.v], s=Math.min(76/v.w,46/v.h);
    drawVehicle(cv.getContext('2d'),cv.dataset.v,(88-v.w*s)/2,54,s,{lights:false});
  });
  return (type,fresh,total)=>{
    if(!fresh) return;
    hud.querySelector(`[data-v="${type}"]`).classList.add('got');
    document.getElementById('cam-n').textContent=total+'/8';
    if(total===8){
      trackEgg('traffic-cam'); hud.classList.add('complete');
      hud.querySelector('.cam-hint').textContent='All 8 detected. Nice eye.';
      showNotif('🚦 You found all 8 vehicle types our traffic model was trained on. Click to see the project.', ()=> openProjectItem('pk_traffic'));
    }
  };
}
