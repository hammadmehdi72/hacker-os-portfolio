/* ============================================================
   HAMMAD-OS — interactive hacker-portfolio experience
   ============================================================ */
'use strict';

/* ---------- state ---------- */
const STATE = {
  startedAt: Date.now(),
  filesOpened: 0,
  eggs: new Set(),
  endingShown: false,
  zTop: 100,
};

function trackEgg(name){ STATE.eggs.add(name); }

/* ============================================================
   CURSOR
   ============================================================ */
(function cursor(){
  const dot = document.getElementById('cur-dot');
  const ring = document.getElementById('cur-ring');
  let rx=0, ry=0, x=0, y=0;
  window.addEventListener('pointermove', e=>{
    x=e.clientX; y=e.clientY;
    dot.style.left=x+'px'; dot.style.top=y+'px';
    const t = e.target;
    document.body.classList.toggle('hoverable', !!(t.closest && t.closest('button,.on-vehicle,.icon,.win-btn,.tag,.tb-win,.playlist-item,.fm-item,a,input,textarea,[data-app],.notif,.mp-progress')));
  });
  (function loop(){
    rx += (x-rx)*0.2; ry += (y-ry)*0.2;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();
})();

/* ============================================================
   ACT 1 — INTERCEPTED SIGNAL
   ============================================================ */
(function act1(){
  const radarWrap = document.getElementById('radar-wrap');
  const panel = document.getElementById('intercept-panel');
  const head = document.getElementById('ip-head');
  const body = document.getElementById('ip-body');
  const foot = document.getElementById('ip-foot');
  const press = document.getElementById('ip-press');
  const act1El = document.getElementById('act1');

  const lines = [
    {type:'sec', text:'SOURCE:    LAHORE, PAKISTAN [31.5°N 74.3°E]'},
    {type:'sec', text:'TARGET:    HAMMAD MEHDI // FCCU-CS-2026'},
    {type:'sec', text:'SYSTEM:    PERSONAL WORKSTATION DETECTED'},
    {type:'bar'},
    {type:'gap'},
    {type:'step', text:'> Initiating connection...'},
    {type:'step', text:'> Bypassing firewall...'},
    {type:'step', text:'> Establishing tunnel...'},
    {type:'step', text:'> Decrypting access...'},
  ];

  function typeLine(el, text, speed=14){
    return new Promise(res=>{
      let i=0;
      el.classList.add('show');
      const iv = setInterval(()=>{
        el.textContent = text.slice(0,i+1);
        i++;
        if(i>=text.length){ clearInterval(iv); res(); }
      }, speed);
    });
  }

  async function runSequence(){
    await new Promise(r=>setTimeout(r,2600)); // let radar "scan"
    radarWrap.style.transition='opacity .4s'; radarWrap.style.opacity='0';
    setTimeout(()=>radarWrap.style.display='none',400);
    panel.classList.add('show');

    let secPct = 40;
    for(const line of lines){
      const row = document.createElement('div');
      row.className='ip-row';
      body.appendChild(row);

      if(line.type==='gap'){ row.innerHTML='&nbsp;'; row.classList.add('show'); continue; }

      if(line.type==='bar'){
        row.innerHTML = `SECURITY:  <span class="sec-bar mono" id="sec-bar"></span>`;
        row.classList.add('show');
        renderBar(secPct);
        await new Promise(r=>setTimeout(r,300));
        continue;
      }

      if(line.type==='sec'){
        const [label, ...rest] = line.text.split(/(?<=:)\s+/);
        row.innerHTML = `<span class="ip-sec"></span>`;
        row.classList.add('show');
        await typeLine(row, line.text, 10);
        continue;
      }

      if(line.type==='step'){
        row.classList.add('show');
        await typeLine(row, line.text, 16);
        await new Promise(r=>setTimeout(r,150));
        row.innerHTML = line.text.replace('...','') + ' <span class="ip-ok">✓</span>';
        secPct = Math.min(100, secPct+20);
        renderBar(secPct);
        await new Promise(r=>setTimeout(r,220));
      }
    }

    head.classList.add('flash');
    await new Promise(r=>setTimeout(r,500));
    foot.classList.add('show');
    await new Promise(r=>setTimeout(r,400));
    press.classList.add('show');

    const advance = ()=>{
      window.removeEventListener('keydown', advance);
      window.removeEventListener('pointerdown', advanceGuard);
      bootIntoOS();
    };
    function advanceGuard(e){ advance(); }
    window.addEventListener('keydown', advance, {once:true});
    window.addEventListener('pointerdown', advanceGuard, {once:true});
  }

  function renderBar(pct){
    const wrap = document.getElementById('sec-bar');
    if(!wrap) return;
    const total=10, filled=Math.round(pct/10);
    wrap.className = 'sec-bar mono' + (pct>=80?' hi':pct>=60?' mid':'');
    wrap.innerHTML = `<span class="fill">${'█'.repeat(filled)}</span>${'░'.repeat(total-filled)} ${pct}% ${pct>=80?'(SECURED)':'(VULNERABLE)'}`;
  }

  let booted = false;
  function bootIntoOS(skipPost=false){
    if(booted) return;
    booted = true;
    const glitch = document.getElementById('glitch');
    glitch.classList.add('on');
    setTimeout(()=>{
      act1El.classList.add('hidden');
      if(skipPost) bootDesktop(); else runPOST();
    }, 300);
    setTimeout(()=> glitch.classList.remove('on'), 600);
  }

  document.getElementById('skip-intro').addEventListener('click', ()=> bootIntoOS(true));
  runSequence();
})();

/* ============================================================
   POST SCREEN
   ============================================================ */
function runPOST(){
  const post = document.getElementById('post');
  post.classList.add('on');
  const postLines = [
    'HAMMAD-OS v2.6.0',
    'Copyright (C) 2026 HammadMehdi Industries',
    '',
    'RAM Check: 32768 MB OK',
    'GPU: NVIDIA RTX 4090 OK',
    'Loading kernel.......... OK',
    'Mounting drives......... OK',
    '',
    'Starting HAMMAD-OS...'
  ];
  let i=0;
  function next(){
    if(i>=postLines.length){ setTimeout(bootDesktop, 500); return; }
    const div=document.createElement('div');
    post.appendChild(div);
    div.textContent = postLines[i];
    i++;
    setTimeout(next, 260);
  }
  next();
}

function bootDesktop(){
  document.getElementById('post').classList.remove('on');
  document.getElementById('os').classList.add('on');
  initDesktopVisuals();
  initIcons();
  initTaskbar();
  initWindowManagerGlobals();
  scheduleRandomEvents();
  if(window.innerWidth>900) openAbout();
}

/* ============================================================
   DESKTOP VISUALS — skyline + rain + stars
   ============================================================ */
function initDesktopVisuals(){
  const starsEl = document.getElementById('stars');
  for(let i=0;i<80;i++){
    const s=document.createElement('div');
    s.className='star';
    const size = Math.random()*2+1;
    s.style.width=size+'px'; s.style.height=size+'px';
    s.style.left=Math.random()*100+'%';
    s.style.top=Math.random()*60+'%';
    s.style.animationDelay=(Math.random()*3)+'s';
    starsEl.appendChild(s);
  }

  Scene.init(document.getElementById('skyline-canvas'), document.getElementById('desktop'), {onSpot: initTrafficCam()});
  const skyBtn = document.getElementById('sky-btn');
  const paintSky = sky => { skyBtn.innerHTML = `<i class="fa-solid ${sky.icon}"></i>`; skyBtn.title = `Sky: ${sky.name} (click to change)`; };
  paintSky(SKIES[Scene.current()]);
  skyBtn.addEventListener('click', ()=> paintSky(Scene.next()));
}

/* ============================================================
   DESKTOP ICONS
   ============================================================ */
const ICONS = [
  {id:'about', fa:'fa-id-card', c:['#38bdf8','#2563eb'], label:'ABOUT_ME.exe', x:24, y:24},
  {id:'skills', fa:'fa-chart-simple', c:['#a855f7','#6d28d9'], label:'SKILLS_DATABASE.db', x:24, y:120},
  {id:'projects', fa:'fa-flask', c:['#22c55e','#0f766e'], label:'PROJECTS_LAB/', x:24, y:217},
  {id:'career', fa:'fa-briefcase', c:['#f59e0b','#c2410c'], label:'CAREER_HISTORY.pdf', x:24, y:314},
  {id:'inbox', fa:'fa-envelope', c:['#f472b6','#be185d'], label:'INBOX (3 unread)', x:24, y:411},
  {id:'music', fa:'fa-music', c:['#818cf8','#4338ca'], label:'now_playing.mp3', x:24, y:508},
  {id:'trash', fa:'fa-trash-can', c:['#94a3b8','#475569'], label:'TRASH (2 items)', x:130, y:24},
  {id:'classified', fa:'fa-user-secret', c:['#ef4444','#7f1d1d'], label:'CLASSIFIED/', x:130, y:120},
  {id:'photos', fa:'fa-image', c:['#2dd4bf','#0e7490'], label:'PHOTOS/', x:130, y:217},
  {id:'passwords', fa:'fa-key', c:['#eab308','#854d0e'], label:'passwords.txt', x:130, y:314},
  {id:'resume', fa:'fa-file-lines', c:['#f8fafc','#94a3b8'], label:'RESUME.pdf', x:130, y:411},
  {id:'game', fa:'fa-gamepad', c:['#00d4ff','#a855f7'], label:'BEAT_THE_AI.exe', x:130, y:508},
];

function initIcons(){
  const desktop = document.getElementById('desktop');
  const touch = window.matchMedia('(pointer:coarse)').matches;
  const small = window.innerWidth<=900;
  const perCol = Math.max(3, Math.floor((window.innerHeight-TASKBAR_H-ROAD_H-10)/106));
  ICONS.forEach((ic,i)=>{
    if(small || window.innerHeight<720){
      ic.x = 14+Math.floor(i/perCol)*(small?84:106);
      ic.y = 14+(i%perCol)*106;
    }
    const el = document.createElement('div');
    el.className='icon';
    el.style.left=ic.x+'px'; el.style.top=ic.y+'px';
    el.dataset.app=ic.id;
    el.innerHTML = `<span class="glyph" style="--a:${ic.c[0]};--b:${ic.c[1]}"><i class="fa-solid ${ic.fa}"></i></span><span class="label">${ic.label}</span>`;
    desktop.appendChild(el);
    makeIconDraggable(el);
    el.addEventListener('click', (e)=>{
      document.querySelectorAll('.icon.selected').forEach(o=>o.classList.remove('selected'));
      el.classList.add('selected');
      if(touch && el.dataset.moved!=='1') openApp(ic.id);
    });
    el.addEventListener('dblclick', ()=> openApp(ic.id));
  });
  desktop.addEventListener('click', (e)=>{
    if(e.target===desktop) document.querySelectorAll('.icon.selected').forEach(o=>o.classList.remove('selected'));
  });
}

function makeIconDraggable(el){
  let dragging=false, sx=0, sy=0, ox=0, oy=0, moved=false;
  el.addEventListener('pointerdown', e=>{
    dragging=true; moved=false; el.dataset.moved='0';
    sx=e.clientX; sy=e.clientY;
    ox=el.offsetLeft; oy=el.offsetTop;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', e=>{
    if(!dragging) return;
    const dx=e.clientX-sx, dy=e.clientY-sy;
    if(Math.abs(dx)>6||Math.abs(dy)>6){ moved=true; el.dataset.moved='1'; }
    if(!moved) return;
    const desktop=document.getElementById('desktop');
    let nx = ox+dx, ny=oy+dy;
    nx = Math.max(0, Math.min(desktop.clientWidth-92, nx));
    ny = Math.max(0, Math.min(desktop.clientHeight-96, ny));
    el.style.left=nx+'px'; el.style.top=ny+'px';
  });
  el.addEventListener('pointerup', e=>{ dragging=false; });
}

/* ============================================================
   TASKBAR
   ============================================================ */
function initTaskbar(){
  const clock = document.getElementById('tb-clock');
  function tick(){
    const d = new Date();
    clock.textContent = d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
  }
  tick(); setInterval(tick,1000);

  document.querySelectorAll('.tb-quick button').forEach(btn=>{
    btn.addEventListener('click', ()=> openApp(btn.dataset.app));
  });
  document.getElementById('tb-start').addEventListener('click', ()=> showEnding());
}

/* ============================================================
   WINDOW MANAGER
   ============================================================ */
const WM = {
  windows: new Map(), // id -> {el, tbEl, minimized, maximized, prevRect}
};

function initWindowManagerGlobals(){
  window.addEventListener('resize', ()=>{});
}

function nextZ(){ return ++STATE.zTop; }

function focusWindow(id){
  const w = WM.windows.get(id);
  if(!w) return;
  w.el.style.zIndex = nextZ();
  document.querySelectorAll('.tb-win').forEach(t=>t.classList.remove('active'));
  if(w.tbEl) w.tbEl.classList.add('active');
}

let cascade = 0;
function createWindow({id, title, icon='fa-window-restore', width=460, height=380, x, y, bodyHTML, onMount}){
  if(WM.windows.has(id)){
    const w = WM.windows.get(id);
    if(w.minimized) restoreWindow(id);
    focusWindow(id);
    return w.el;
  }
  STATE.filesOpened++;

  const layer = document.getElementById('windows-layer');
  const el = document.createElement('div');
  el.className='win opening';
  el.style.width=width+'px';
  el.style.height=height+'px';
  cascade = (cascade+1)%8;
  const baseX = x!==undefined? x : 60+cascade*28;
  const baseY = y!==undefined? y : 50+cascade*24;
  el.style.left=baseX+'px';
  el.style.top=baseY+'px';
  el.style.zIndex = nextZ();

  el.innerHTML = `
    <div class="win-title">
      <div class="win-btns">
        <button class="win-btn red" title="Close"></button>
        <button class="win-btn yellow" title="Minimize"></button>
        <button class="win-btn green" title="Maximize"></button>
      </div>
      <div class="win-title-text"><i class="fa-solid ${icon}"></i> ${title}</div>
      <div style="width:52px"></div>
    </div>
    <div class="win-body">${bodyHTML}</div>
    <div class="resize-handle"></div>
  `;
  layer.appendChild(el);

  const tbEl = document.createElement('div');
  tbEl.className='tb-win';
  tbEl.innerHTML = `<i class="fa-solid ${icon}"></i> ${title}`;
  document.getElementById('tb-windows').appendChild(tbEl);
  tbEl.addEventListener('click', ()=>{
    const w = WM.windows.get(id);
    if(w.minimized) restoreWindow(id);
    else focusWindow(id);
  });

  WM.windows.set(id, {el, tbEl, minimized:false, maximized:false, prevRect:null});

  el.addEventListener('pointerdown', ()=> focusWindow(id));

  // title bar drag
  const titleBar = el.querySelector('.win-title');
  let dragging=false, sx=0, sy=0, ox=0, oy=0;
  titleBar.addEventListener('pointerdown', e=>{
    if(e.target.closest('.win-btn')) return;
    if(WM.windows.get(id).maximized) return;
    dragging=true; sx=e.clientX; sy=e.clientY;
    ox=el.offsetLeft; oy=el.offsetTop;
    titleBar.setPointerCapture(e.pointerId);
  });
  titleBar.addEventListener('pointermove', e=>{
    if(!dragging) return;
    const dx=e.clientX-sx, dy=e.clientY-sy;
    let nx=ox+dx, ny=oy+dy;
    nx = Math.max(-el.offsetWidth+80, Math.min(window.innerWidth-80, nx));
    ny = Math.max(0, Math.min(window.innerHeight-40, ny));
    el.style.left=nx+'px'; el.style.top=ny+'px';
  });
  titleBar.addEventListener('pointerup', ()=> dragging=false);

  // resize
  const handle = el.querySelector('.resize-handle');
  let resizing=false, rsx=0, rsy=0, rw=0, rh=0;
  handle.addEventListener('pointerdown', e=>{
    resizing=true; rsx=e.clientX; rsy=e.clientY;
    rw=el.offsetWidth; rh=el.offsetHeight;
    handle.setPointerCapture(e.pointerId);
    e.stopPropagation();
  });
  handle.addEventListener('pointermove', e=>{
    if(!resizing) return;
    const nw = Math.max(300, rw+(e.clientX-rsx));
    const nh = Math.max(200, rh+(e.clientY-rsy));
    el.style.width=nw+'px'; el.style.height=nh+'px';
  });
  handle.addEventListener('pointerup', ()=> resizing=false);

  el.querySelector('.win-btn.red').addEventListener('click', ()=> closeWindow(id));
  el.querySelector('.win-btn.yellow').addEventListener('click', ()=> minimizeWindow(id));
  el.querySelector('.win-btn.green').addEventListener('click', ()=> toggleMaximize(id));

  focusWindow(id);
  if(onMount) onMount(el);
  return el;
}

function closeWindow(id){
  const w = WM.windows.get(id);
  if(!w) return;
  w.el.classList.add('closing');
  setTimeout(()=>{
    w.el.remove();
    w.tbEl.remove();
    WM.windows.delete(id);
  }, 180);
}

function minimizeWindow(id){
  const w = WM.windows.get(id);
  if(!w) return;
  w.el.style.display='none';
  w.minimized=true;
  w.tbEl.classList.remove('active');
}
function restoreWindow(id){
  const w = WM.windows.get(id);
  if(!w) return;
  w.el.style.display='flex';
  w.minimized=false;
  focusWindow(id);
}
function toggleMaximize(id){
  const w = WM.windows.get(id);
  if(!w) return;
  if(!w.maximized){
    w.prevRect = {left:w.el.style.left, top:w.el.style.top, width:w.el.style.width, height:w.el.style.height};
    w.el.style.left='0px'; w.el.style.top='0px';
    w.el.style.width='100vw'; w.el.style.height='calc(100vh - 46px)';
    w.el.classList.add('maximized');
    w.maximized=true;
  } else {
    Object.assign(w.el.style, w.prevRect);
    w.el.classList.remove('maximized');
    w.maximized=false;
  }
}

/* ============================================================
   APP LAUNCHER
   ============================================================ */
function openApp(id){
  switch(id){
    case 'about': return openAbout();
    case 'skills': return openSkills();
    case 'projects': return openProjects();
    case 'career': return openCareer();
    case 'inbox': return openInbox();
    case 'music': return openMusic();
    case 'trash': return openTrash();
    case 'classified': return openClassified();
    case 'photos': return openPhotos();
    case 'passwords': return openPasswords();
    case 'terminal': return openTerminal();
    case 'browser': return openBrowserFallback();
    case 'game': return openGame();
    case 'resume': return window.open('Hammad_Mehdi_Resume.pdf','_blank','noopener');
  }
}

function openBrowserFallback(){
  createWindow({
    id:'browser', title:'browser.exe', icon:'fa-globe', width:440, height:260,
    bodyHTML:`<div style="text-align:center;padding:20px 0;">
      <i class="fa-solid fa-globe" style="font-size:34px;color:var(--accent);"></i>
      <p style="margin-top:14px;">Outbound connections are restricted on this workstation.</p>
      <p style="color:var(--muted);font-size:12px;">Try the <b>terminal</b> — <span class="mono">github</span> / <span class="mono">linkedin</span> commands still work.</p>
    </div>`
  });
}

/* ---------- ABOUT ---------- */
function openAbout(){
  createWindow({
    id:'about', title:'ABOUT_ME.exe', icon:'fa-id-card', width:420, height:560, x:260, y:40,
    bodyHTML:`
    <div class="avatar-scene">
      <div class="monitor m1"></div><div class="monitor m2"></div>
      <div class="cup"></div><div class="steam"></div>
      <div class="desk"></div>
    </div>
    <div class="field-row"><div class="k">NAME</div><div>Hammad Mehdi</div></div>
    <div class="field-row"><div class="k">ROLE</div><div>AI/ML Engineer · Computer Vision</div></div>
    <div class="field-row"><div class="k">LOCATION</div><div>Lahore, Pakistan 🇵🇰</div></div>
    <div class="field-row"><div class="k">EDUCATION</div><div>BS Computer Science, FCCU · 2022 – 2026</div></div>
    <div class="field-row"><div class="k">STATUS</div><div><span class="status-dot"></span>OPEN TO WORK</div></div>
    <div class="field-row"><div class="k">MOOD</div><div>☕ Caffeinated</div></div>
    <div style="border-top:1px solid var(--border);margin:12px 0;padding-top:10px;">
      <div style="color:var(--muted);font-size:11px;letter-spacing:1px;margin-bottom:6px;">BIO</div>
      <div style="font-size:12.5px;line-height:1.6;">Computer Science graduate who fine-tunes vision models and ships them as working apps. Our final year project counts vehicles in Pakistani traffic with 13% lower error than GPT-4o. When not coding: probably debugging.</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
        <a class="btn primary" href="Hammad_Mehdi_Resume.pdf" target="_blank" rel="noopener">View resume</a>
        <button class="btn" id="ab-tour">Take the tour</button>
        <button class="btn" id="ab-projects">Projects</button>
        <a class="btn" href="mailto:mehdihammad123@gmail.com">Email me</a>
      </div>
    </div>
    <div style="color:var(--muted);font-size:11px;letter-spacing:1px;margin-bottom:6px;">INTERESTS</div>
    <div style="margin-bottom:14px;">
      ${['Computer Vision','AI','Full-Stack','DevOps','Research','Chess','Sci-Fi','Coffee'].map(t=>`<span class="tag">${t}</span>`).join('')}
    </div>
    <div style="border-top:1px solid var(--border);padding-top:12px;">
      <div class="mono" style="font-size:12px;margin-bottom:8px;">&gt; run personality_test.exe ?</div>
      <button class="btn primary" id="pt-yes">Y</button>
      <button class="btn" id="pt-no">N</button>
      <div id="pt-out" class="mono" style="margin-top:10px;font-size:12px;color:var(--green);white-space:pre-wrap;"></div>
    </div>
    `,
    onMount:(el)=>{
      el.querySelector('#ab-tour').addEventListener('click', startTour);
      el.querySelector('#ab-projects').addEventListener('click', openProjects);
      el.querySelector('#pt-yes').addEventListener('click', ()=>{
        trackEgg('personality');
        const out = el.querySelector('#pt-out');
        const seq = [
          '> Analyzing social skills... FOUND: 1',
          '> Checking sleep schedule... ERROR: NULL',
          '> Measuring coffee dependency... CRITICAL',
          '> Calculating bug creation rate... HIGH',
          '> Overall assessment: TYPICAL DEVELOPER ✓',
        ];
        out.textContent='';
        let i=0;
        (function step(){
          if(i>=seq.length) return;
          out.textContent += (i? '\n':'') + seq[i];
          i++; setTimeout(step,450);
        })();
      });
      el.querySelector('#pt-no').addEventListener('click', ()=>{
        el.querySelector('#pt-out').textContent='> Test skipped. Probably for the best.';
      });
    }
  });
}

/* ---------- SKILLS DATABASE ---------- */
// level: 3 = core of main projects, 2 = used in a project or internship
const SKILLS = [
  {name:'Python', level:3, detail:'Used across PK-Traffic, the Fabric Defect Inspector and a FastAPI service.'},
  {name:'YOLO', level:3, detail:'Fine-tuned YOLO26m for traffic counting and YOLO11s for fabric defects.'},
  {name:'VLMs', level:3, detail:'Fine-tuned Qwen2-VL-7B with 4-bit QLoRA and benchmarked it against GPT-4o and Claude.'},
  {name:'PyTorch', level:3, detail:'PatchCore anomaly detection, sped up from 1.7 to 15.6 fps.'},
  {name:'Streamlit', level:3, detail:'Dashboards for the traffic detector and the fabric inspector.'},
  {name:'JavaScript', level:3, detail:'This whole site is plain JavaScript, with no frameworks.'},
  {name:'React', level:2, detail:'Built BG Remover, a live AI background removal app.'},
  {name:'TensorFlow', level:2, detail:'Trained a traffic signal image classifier.'},
  {name:'FastAPI', level:2, detail:'Built a system monitoring API with Swagger docs and Sentry.'},
  {name:'AWS', level:2, detail:'Deployed apps on EC2 and Amplify during the DaFi Labs internship.'},
  {name:'Nginx', level:2, detail:'Reverse proxy, PM2 and HTTPS setup on Linux servers.'},
  {name:'SQL', level:2, detail:'MySQL and SQLite in full-stack and management system projects.'},
];
const LEVELS = {3:'CORE', 2:'WORKING'};

function openSkills(){
  createWindow({
    id:'skills', title:'SKILLS_DATABASE.db', icon:'fa-database', width:520, height:520,
    bodyHTML:`
      <div class="skl-tabs">
        <button class="btn active" data-view="table">TABLE VIEW</button>
        <button class="btn" data-view="chart">CHART VIEW</button>
        <input type="text" id="skl-search" placeholder="SEARCH..." style="max-width:160px;margin-left:auto;">
      </div>
      <div id="skl-table-wrap"></div>
      <div id="skl-chart-wrap" style="display:none;text-align:center;"></div>
      <div id="skl-notfound" class="mono" style="display:none;color:var(--yellow);font-size:12px;margin-top:10px;"></div>
      <div style="border-top:1px solid var(--border);margin-top:12px;padding-top:10px;display:flex;justify-content:space-between;font-size:11px;color:var(--muted);" class="mono">
        <span>${SKILLS.length} SKILLS</span><span>CLICK A ROW TO SEE WHERE I USED IT</span>
      </div>
      <div id="skl-popup"></div>
    `,
    onMount:(el)=>{
      const tableWrap = el.querySelector('#skl-table-wrap');
      const chartWrap = el.querySelector('#skl-chart-wrap');
      const notfound = el.querySelector('#skl-notfound');

      function renderTable(list){
        if(list.length===0){
          tableWrap.innerHTML='';
          notfound.style.display='block';
          notfound.innerHTML = `SKILL NOT FOUND. Add to learning queue? <button class="btn" id="skl-addq" style="margin-left:8px;">Y</button> <button class="btn" id="skl-noq">N</button>`;
          el.querySelector('#skl-addq')?.addEventListener('click', ()=>{ notfound.textContent='> Added to learning queue. 🫡'; });
          el.querySelector('#skl-noq')?.addEventListener('click', ()=>{ notfound.textContent='> Suit yourself.'; });
          return;
        }
        notfound.style.display='none';
        tableWrap.innerHTML = `<table class="skl-table">
          <thead><tr><th>SKILL</th><th>LEVEL</th><th>STATUS</th></tr></thead>
          <tbody>${list.map(s=>{
            const pct = Math.round(s.level/3*100);
            return `<tr data-name="${s.name}"><td>${s.name}</td>
              <td><span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span></td>
              <td>${LEVELS[s.level]}</td></tr>`;
          }).join('')}</tbody>
        </table>`;
        tableWrap.querySelectorAll('tr[data-name]').forEach(tr=>{
          tr.addEventListener('click', ()=>{
            const s = SKILLS.find(x=>x.name===tr.dataset.name);
            el.querySelector('#skl-popup').innerHTML = `
              <div style="margin-top:10px;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);">
                <b>${s.name}</b><br><span style="color:var(--muted);font-size:12px;">${s.detail}</span>
              </div>`;
          });
        });
      }

      function renderChart(){
        const cx=140, cy=140, r=110;
        const n = SKILLS.length;
        const pts = SKILLS.map((s,i)=>{
          const pct = s.level/3;
          const ang = -Math.PI/2 + i*2*Math.PI/n;
          return [cx+Math.cos(ang)*r*pct, cy+Math.sin(ang)*r*pct];
        });
        const axisPts = SKILLS.map((s,i)=>{
          const ang = -Math.PI/2 + i*2*Math.PI/n;
          return [cx+Math.cos(ang)*r, cy+Math.sin(ang)*r, s.name, cx+Math.cos(ang)*(r+18), cy+Math.sin(ang)*(r+18)];
        });
        chartWrap.innerHTML = `<svg width="280" height="280" viewBox="0 0 280 280">
          ${[0.25,0.5,0.75,1].map(f=>`<circle cx="${cx}" cy="${cy}" r="${r*f}" fill="none" stroke="rgba(58,58,92,.6)"/>`).join('')}
          ${axisPts.map(p=>`<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="rgba(58,58,92,.6)"/>`).join('')}
          <polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="rgba(0,212,255,.25)" stroke="var(--accent)" stroke-width="2"
            style="transform-origin:${cx}px ${cy}px;animation:radarGrow 1s ease;"/>
          ${axisPts.map(p=>`<text x="${p[3]}" y="${p[4]}" fill="#e2e8f0" font-size="9" font-family="JetBrains Mono" text-anchor="middle">${p[2]}</text>`).join('')}
        </svg>
        <style>@keyframes radarGrow{from{transform:scale(0);opacity:0;}to{transform:scale(1);opacity:1;}}</style>`;
      }

      renderTable(SKILLS);

      el.querySelectorAll('.skl-tabs .btn[data-view]').forEach(b=>{
        b.addEventListener('click', ()=>{
          el.querySelectorAll('.skl-tabs .btn[data-view]').forEach(x=>x.classList.remove('active'));
          b.classList.add('active');
          if(b.dataset.view==='table'){ tableWrap.style.display='block'; chartWrap.style.display='none'; }
          else { tableWrap.style.display='none'; chartWrap.style.display='block'; renderChart(); }
        });
      });

      el.querySelector('#skl-search').addEventListener('input', (e)=>{
        const q = e.target.value.toLowerCase();
        renderTable(SKILLS.filter(s=>s.name.toLowerCase().includes(q)));
      });
    }
  });
}

/* ---------- PROJECTS LAB ---------- */
const GH = 'https://github.com/hammadmehdi72/';
const PROJECTS = {
  pk_traffic:{
    name:'pk_traffic', title:'PK-Traffic', meta:'Final Year Project',
    readme:`# PK-Traffic\n\nCan AI count the vehicles on Pakistani streets? A benchmark of GPT-4o and Claude against our fine-tuned YOLO26m and Qwen2-VL models.\n\nTeam: Hammad Mehdi, Anique Bhatti\nStack: Python, YOLO26, Qwen2-VL, Streamlit`,
    charts:[
      {title:'Vehicles found, higher is better', max:100, rows:[['Our Qwen2-VL',87.8,'88%',1],['Our YOLO26m',77.2,'77%',1],['Claude',61.2,'61%'],['GPT-4o',59.8,'60%']]},
      {title:'Counting error, lower is better', max:0.6, rows:[['Our YOLO26m',0.452,'0.452',1],['Our Qwen2-VL',0.463,'0.463',1],['Claude',0.509,'0.509'],['GPT-4o',0.519,'0.519']]},
    ],
    log:['1,280 images, 35,879 vehicles labelled by hand','13% lower counting error than GPT-4o (YOLO26m)','88% of vehicles found vs 60% for GPT-4o (Qwen2-VL)'],
    github:GH+'PK-TRAFFIC-FYP', demo:'https://www.kaggle.com/datasets/hammadmehdi12/pk-traffic-1280', demoLabel:'Dataset',
  },
  fabric_defect:{
    name:'fabric_defect', title:'Fabric Defect Inspector', meta:'NIAI Capstone',
    readme:`# Fabric Defect Inspector\n\nFinds, names and counts defects on a moving fabric roll, then grades the roll.\n\nTeam: Hammad Mehdi, Eisha Maqbool\nStack: Python, PyTorch, YOLO11, PatchCore, Streamlit`,
    charts:[{title:'Frames per second, before and after tuning', max:16, rows:[['Before',1.7,'1.7'],['After',15.6,'15.6',1]]}],
    log:['YOLO11s mAP50 0.789, PatchCore AUROC 0.927','speed: 1.7 -> 15.6 fps on a T4 GPU','92.3% of defects found on 140 unseen photos'],
    github:GH+'Fabric-Defect',
  },
  bg_remover:{
    name:'bg_remover', title:'BG Remover', meta:'Live app',
    readme:`# BG Remover\n\nRemoves image backgrounds with an AI model that runs in your browser, then lets you edit the result on a canvas.\n\nStack: React, Tailwind CSS, Fabric.js, Supabase`,
    log:['AI runs in the browser, no server upload','canvas editor with PNG export','user accounts and saved history'],
    github:GH+'bgremover-editor', demo:'https://bgremover.hammadmehdi.site', demoLabel:'Live demo',
  },
  nutritrack:{
    name:'nutritrack', title:'NutriTrack', meta:'Mobile app',
    readme:`# NutriTrack\n\nAn offline-first meal and nutrition tracker that recognises food from photos.\n\nStack: Flutter, Firebase, Gemini Vision API`,
    log:['works offline, syncs when back online','meal photo recognition','daily calorie and macro charts'],
    github:GH+'NutriTrack',
  },
  hammad_os:{
    name:'hammad_os', title:'HAMMAD-OS', meta:'You are here',
    readme:`# HAMMAD-OS\n\nYes, the very site you're standing in.\nA hacking terminal that turns into a desktop, built with no frameworks.\n\nStack: HTML, CSS, JavaScript`,
    log:['frameworks used: 0','window manager: hand-built','easter eggs: keep looking'],
    github:GH+'hacker-os-portfolio',
  },
};

function openProjects(){
  createWindow({
    id:'projects', title:'PROJECTS_LAB/', icon:'fa-flask', width:660, height:520,
    bodyHTML:`
      <div class="fm-path">~/projects_lab/</div>
      <div class="cards">${Object.entries(PROJECTS).map(([key,p])=>`<button class="card" data-key="${key}">
        <canvas data-cover="${key}"></canvas><span class="card-name">${p.title}</span><span class="card-meta">${p.meta}</span></button>`).join('')}</div>
      <div class="fm-grid">
        <div class="fm-item" data-key="ideas"><span class="fi-ic">📄</span><span class="fi-name">ideas.txt</span></div>
        <div class="fm-item" data-key="todo"><span class="fi-ic">📄</span><span class="fi-name">TODO.md</span></div>
      </div>
    `,
    onMount:(el)=>{
      el.querySelectorAll('[data-cover]').forEach(c=> mountCover(c, c.dataset.cover));
      el.querySelectorAll('[data-key]').forEach(node=> node.addEventListener('click', ()=> openProjectItem(node.dataset.key)));
    }
  });
}

function openProjectItem(key){
  if(key==='ideas') return openIdeas();
  if(key==='todo') return openTodo();
  const p = PROJECTS[key];
  createWindow({
    id:'proj-'+key, title:p.name+'/README.md', icon:'fa-folder-open', width:520, height:Math.min(620,window.innerHeight-90),
    x: Math.max(20,Math.min(window.innerWidth-540, 300+Math.random()*160)), y: 20+Math.random()*30,
    bodyHTML:`
      <canvas class="hero" data-cover="${key}"></canvas>
      <pre class="mono" style="white-space:pre-wrap;font-size:12.5px;line-height:1.6;margin:0 0 14px;">${p.readme}</pre>
      ${(p.charts||[]).map(ch=>`<div class="chart"><div class="chart-title">${ch.title}</div>${barsHTML(ch.rows.map(([label,value,text,hot])=>({label,value,text,hot})), ch.max)}</div>`).join('')}
      <div class="term mono" style="height:auto;min-height:90px;border-radius:6px;margin-bottom:14px;" id="proj-term-${key}"></div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <a class="btn" href="${p.github}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a>
        ${key==='pk_traffic'? '<button class="btn" data-game>Play Beat the AI</button>' : ''}
        ${p.demo? `<a class="btn primary" href="${p.demo}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${p.demoLabel}</a>` : ''}
      </div>
    `,
    onMount:(el)=>{
      mountCover(el.querySelector('.hero'), key);
      runBars(el);
      el.querySelector('[data-game]')?.addEventListener('click', openGame);
      const term = el.querySelector(`#proj-term-${key}`);
      const bootLines = ['$ cat results.log', ...p.log];
      let i=0;
      (function step(){
        if(i>=bootLines.length) return;
        const d=document.createElement('div'); d.className='term-line'; d.textContent=bootLines[i];
        term.appendChild(d); i++; setTimeout(step,500);
      })();
    }
  });
}

function openIdeas(){
  createWindow({
    id:'ideas', title:'ideas.txt', icon:'fa-file-lines', width:380, height:400,
    bodyHTML:`<pre class="mono" style="white-space:pre-wrap;font-size:12.5px;line-height:1.7;">
- ai agent that reviews my own code before i embarrass myself
- browser extension that blocks stackoverflow after 2am
- that startup idea from 3am... write it down properly!!
- portfolio but as an OS (doing this now lol)
- rewrite everything in rust just to see
- automate job applications (careful, don't spam)
- second monitor arm - not an idea, just need to buy it
</pre>`
  });
}

function openTodo(){
  const items = [
    {done:true, text:'Graduate from FCCU'},
    {done:true, text:'Get DevOps internship'},
    {done:true, text:'Build insane portfolio'},
    {done:true, text:'Complete AI/ML training at NetSol'},
    {done:false, text:'Land dream job'},
    {done:false, text:'Build startup'},
    {done:false, text:'Sleep more than 5 hours'},
    {done:false, text:'Reply to emails faster'},
  ];
  createWindow({
    id:'todo', title:'TODO.md', icon:'fa-list-check', width:360, height:360,
    bodyHTML:`<div class="mono" style="font-size:13px;line-height:2;">
      ${items.map(i=>`<div>${i.done?'✅':'☐'} ${i.text}</div>`).join('')}
    </div>`
  });
}

/* ---------- CAREER ---------- */
function openCareer(){
  createWindow({
    id:'career', title:'CAREER_HISTORY.pdf', icon:'fa-file-pdf', width:420, height:420,
    bodyHTML:`
      <div style="border-left:2px solid var(--accent);padding-left:14px;margin-bottom:16px;">
        <div style="color:var(--accent);font-weight:700;">NetSol Technologies — AI/ML Trainee &amp; Intern</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">Sep 2026 — Dec 2026</div>
        <div style="font-size:12.5px;margin-top:6px;">12-week AI/ML program at the NetSol Institute of AI (NIAI). Built the Fabric Defect Inspector as a team of two.</div>
      </div>
      <div style="border-left:2px solid var(--border);padding-left:14px;margin-bottom:16px;">
        <div style="font-weight:700;">DaFi Labs — DevOps Intern (Remote)</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">Jul 2026 — Aug 2026</div>
        <div style="font-size:12.5px;margin-top:6px;">Deployed apps on AWS EC2 and Amplify, with Nginx, PM2, HTTPS and Vercel.</div>
      </div>
      <div style="border-left:2px solid var(--border);padding-left:14px;margin-bottom:16px;">
        <div style="font-weight:700;">FCCU — President, Virtual Reality Society</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">Jun 2026 — Present</div>
        <div style="font-size:12.5px;margin-top:6px;">Lead the executive team and oversee society events.</div>
      </div>
      <div style="border-left:2px solid var(--border);padding-left:14px;margin-bottom:16px;">
        <div style="font-weight:700;">FCCU — Lead, Computer Science Society</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">Jul 2024 — Jul 2025</div>
        <div style="font-size:12.5px;margin-top:6px;">Led student volunteers and ran logistics for the university-wide XR Hackathon.</div>
      </div>
      <div style="border-left:2px solid var(--border);padding-left:14px;margin-bottom:16px;">
        <div style="font-weight:700;">FCCU — BS Computer Science</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">2022 — 2026</div>
        <div style="font-size:12.5px;margin-top:6px;">Final Year Project: PK-Traffic, a vision-language model benchmark on Pakistani traffic.</div>
      </div>
      <div style="border-left:2px solid var(--border);padding-left:14px;margin-bottom:16px;">
        <div style="font-weight:700;">Certification</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">Microsoft</div>
        <div style="font-size:12.5px;margin-top:6px;">Azure AI Fundamentals (AI-900)</div>
      </div>
    `
  });
}

/* ---------- INBOX ---------- */
const EMAILS = [
  {from:'Hammad', subj:'Start here', body:'Hi, thanks for breaking in.\n\nOpen PROJECTS_LAB for my work, CAREER_HISTORY for my experience, or RESUME.pdf for the one-page version.\n\n— Hammad'},
  {from:'Hammad', subj:'I am looking for my next role', body:'I am open to AI/ML, computer vision and Python roles, in Lahore or remote.\n\nUse the COMPOSE tab to email me.\n\n— Hammad'},
  {from:'HAMMAD-OS', subj:'There are easter eggs in here', body:'Try the terminal. Type help, then hire me.\n\n— System', egg:true},
];

function openInbox(){
  createWindow({
    id:'inbox', title:'INBOX (3)', icon:'fa-envelope', width:480, height:460,
    bodyHTML:`
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <button class="btn active" data-tab="inbox">📥 INBOX (3)</button>
        <button class="btn" data-tab="sent">📤 SENT</button>
        <button class="btn" data-tab="compose">✏️ COMPOSE</button>
      </div>
      <div id="inbox-list"></div>
      <div id="inbox-reader" style="display:none;"></div>
      <div id="inbox-sent" style="display:none;color:var(--muted);font-size:12px;">No sent messages yet.</div>
      <div id="inbox-compose" style="display:none;">
        <div style="margin-bottom:8px;"><label class="mono" style="font-size:11px;color:var(--muted);">TO</label>
          <input type="text" value="mehdihammad123@gmail.com" disabled></div>
        <div style="margin-bottom:8px;"><label class="mono" style="font-size:11px;color:var(--muted);">SUBJECT</label>
          <input type="text" id="cmp-subj" placeholder="Subject"></div>
        <div style="margin-bottom:8px;"><label class="mono" style="font-size:11px;color:var(--muted);">MESSAGE</label>
          <textarea id="cmp-body" rows="5" placeholder="Say hi..."></textarea></div>
        <button class="btn primary" id="cmp-send">📤 SEND MESSAGE</button>
        <div id="cmp-status" class="mono" style="font-size:12px;color:var(--green);margin-top:8px;"></div>
      </div>
    `,
    onMount:(el)=>{
      const list = el.querySelector('#inbox-list');
      list.innerHTML = EMAILS.map((e,i)=>`<div class="playlist-item" data-i="${i}">📧 <b style="margin:0 8px;">${e.from}</b> "${e.subj}"</div>`).join('');
      const reader = el.querySelector('#inbox-reader');
      list.querySelectorAll('.playlist-item').forEach(row=>{
        row.addEventListener('click', ()=>{
          const e = EMAILS[row.dataset.i];
          reader.style.display='block';
          reader.innerHTML = `<div style="border-top:1px solid var(--border);padding-top:10px;margin-top:6px;">
            <div style="font-weight:700;">${e.subj}</div>
            <div class="mono" style="font-size:11px;color:var(--muted);margin-bottom:8px;">from ${e.from}</div>
            <div style="font-size:12.5px;white-space:pre-wrap;line-height:1.6;">${e.body}</div>
          </div>`;
          if(e.egg) trackEgg('inbox-tip');
        });
      });
      const tabs = el.querySelectorAll('[data-tab]');
      const panes = {inbox:el.querySelector('#inbox-list'), sent:el.querySelector('#inbox-sent'), compose:el.querySelector('#inbox-compose')};
      tabs.forEach(t=>t.addEventListener('click', ()=>{
        tabs.forEach(x=>x.classList.remove('active'));
        t.classList.add('active');
        Object.values(panes).forEach(p=>p.style.display='none');
        reader.style.display='none';
        panes[t.dataset.tab].style.display = t.dataset.tab==='inbox'?'block':'block';
        if(t.dataset.tab==='inbox') reader.style.display = reader.innerHTML? 'block':'none';
      }));
      el.querySelector('#cmp-send').addEventListener('click', ()=>{
        const subj = el.querySelector('#cmp-subj').value.trim();
        const body = el.querySelector('#cmp-body').value.trim();
        const status = el.querySelector('#cmp-status');
        if(!subj && !body){ status.style.color='var(--yellow)'; status.textContent='Write something first!'; return; }
        const mailto = `mailto:mehdihammad123@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        status.style.color='var(--green)';
        status.textContent='Opening your mail client...';
      });
    }
  });
}

/* ---------- MUSIC PLAYER ---------- */
let audioCtx=null, audioNodes=null, playing=false, progressTimer=null, progressPct=0;
function ensureAudio(){
  if(audioCtx) return;
  audioCtx = new (window.AudioContext||window.webkitAudioContext)();
  const master = audioCtx.createGain(); master.gain.value=0.0001; master.connect(audioCtx.destination);
  const filter = audioCtx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=800;
  filter.connect(master);
  const osc1 = audioCtx.createOscillator(); osc1.type='sine'; osc1.frequency.value=220;
  const osc2 = audioCtx.createOscillator(); osc2.type='triangle'; osc2.frequency.value=110;
  osc1.connect(filter); osc2.connect(filter);
  const lfo = audioCtx.createOscillator(); lfo.frequency.value=0.15;
  const lfoGain = audioCtx.createGain(); lfoGain.gain.value=60;
  lfo.connect(lfoGain); lfoGain.connect(filter.frequency);
  osc1.start(); osc2.start(); lfo.start();
  audioNodes = {master, osc1, osc2, lfo, filter};
}
function playMusic(){
  ensureAudio();
  audioNodes.master.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime+0.8);
  playing=true;
}
function pauseMusic(){
  if(!audioCtx) return;
  audioNodes.master.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime+0.4);
  playing=false;
}

const PLAYLIST = ['lo-fi hip hop - coding beats','midnight debugging session','3am commit to main','the refactor','it works on my machine'];

function openMusic(){
  createWindow({
    id:'music', title:'MUSIC PLAYER', icon:'fa-music', width:380, height:480,
    bodyHTML:`
      <div class="mp-card">
        <div class="mono" style="font-size:11px;color:var(--muted);">🎵 LOFI BEATS</div>
        <div style="font-weight:700;margin-bottom:4px;">"coding in lahore"</div>
        <div class="vinyl" id="mp-vinyl"></div>
      </div>
      <div class="mp-progress" id="mp-progress"><div class="fill" id="mp-fill"></div><div class="knob" id="mp-knob"></div></div>
      <div class="mono" style="font-size:11px;color:var(--muted);display:flex;justify-content:space-between;">
        <span id="mp-cur">0:00</span><span>4:20</span>
      </div>
      <div class="mp-controls">
        <i class="fa-solid fa-backward-step"></i>
        <i class="fa-solid fa-backward"></i>
        <i class="fa-solid fa-circle-play play" id="mp-play"></i>
        <i class="fa-solid fa-forward"></i>
        <i class="fa-solid fa-forward-step"></i>
      </div>
      <div style="margin-top:14px;">
        <div class="mono" style="font-size:11px;color:var(--muted);margin-bottom:6px;">PLAYLIST</div>
        ${PLAYLIST.map((p,i)=>`<div class="playlist-item${i===0?' playing':''}" data-i="${i}">♪ ${p}</div>`).join('')}
      </div>
    `,
    onMount:(el)=>{
      const vinyl = el.querySelector('#mp-vinyl');
      const playBtn = el.querySelector('#mp-play');
      const fill = el.querySelector('#mp-fill');
      const knob = el.querySelector('#mp-knob');
      const cur = el.querySelector('#mp-cur');
      const progress = el.querySelector('#mp-progress');
      const total = 260; // seconds (4:20)

      function fmt(s){ return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'); }
      function renderProgress(){
        fill.style.width = progressPct+'%';
        knob.style.left = progressPct+'%';
        cur.textContent = fmt(progressPct/100*total);
      }
      renderProgress();

      function tick(){
        progressPct = Math.min(100, progressPct + (100/total));
        renderProgress();
        if(progressPct>=100){ progressPct=0; }
      }
      function startTimer(){ clearInterval(progressTimer); progressTimer=setInterval(tick,1000); }
      function stopTimer(){ clearInterval(progressTimer); }

      if(playing){ vinyl.classList.add('spin'); playBtn.className='fa-solid fa-circle-pause play'; startTimer(); }

      playBtn.addEventListener('click', ()=>{
        if(!playing){ playMusic(); vinyl.classList.add('spin'); playBtn.className='fa-solid fa-circle-pause play'; startTimer(); }
        else { pauseMusic(); vinyl.classList.remove('spin'); playBtn.className='fa-solid fa-circle-play play'; stopTimer(); }
      });

      let seeking=false;
      progress.addEventListener('pointerdown', e=>{
        seeking=true; seekTo(e);
      });
      window.addEventListener('pointermove', e=>{ if(seeking) seekTo(e); });
      window.addEventListener('pointerup', ()=> seeking=false);
      function seekTo(e){
        const rect = progress.getBoundingClientRect();
        let pct = (e.clientX-rect.left)/rect.width*100;
        pct = Math.max(0, Math.min(100, pct));
        progressPct = pct; renderProgress();
      }

      el.querySelectorAll('.playlist-item').forEach(item=>{
        item.addEventListener('click', ()=>{
          el.querySelectorAll('.playlist-item').forEach(x=>x.classList.remove('playing'));
          item.classList.add('playing');
          progressPct=0; renderProgress();
        });
      });
    }
  });
}

/* ---------- EASTER EGGS ---------- */
function openTrash(){
  trackEgg('trash');
  createWindow({
    id:'trash', title:'TRASH', icon:'fa-trash', width:380, height:320,
    bodyHTML:`
      <p style="font-size:12.5px;">Are you sure? These items are trash.</p>
      <div class="mono" style="font-size:12px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:10px;margin:12px 0;">
        📄 my_social_life.exe <span style="color:var(--muted);">(deleted 2022)</span><br>
        📄 sleep_schedule.bat <span style="color:var(--muted);">(corrupted)</span>
      </div>
      <button class="btn" id="trash-restore">Restore</button>
      <div id="trash-msg" class="mono" style="margin-top:10px;font-size:12px;color:var(--yellow);"></div>
    `,
    onMount:(el)=>{
      el.querySelector('#trash-restore').addEventListener('click', ()=>{
        el.querySelector('#trash-msg').textContent="Just kidding, they're gone.";
      });
    }
  });
}

function openClassified(){
  createWindow({
    id:'classified', title:'CLASSIFIED/', icon:'fa-lock', width:380, height:340,
    bodyHTML:`
      <div class="pw-box">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <div style="font-weight:700;margin-bottom:6px;">RESTRICTED ACCESS</div>
        <div class="mono" style="font-size:11px;color:var(--muted);margin-bottom:14px;">hint: try the obvious</div>
        <input type="password" id="cl-pw" placeholder="password">
        <button class="btn primary" id="cl-submit" style="margin-top:10px;width:100%;">UNLOCK</button>
        <div id="cl-msg" class="mono" style="margin-top:10px;font-size:12px;"></div>
      </div>
    `,
    onMount:(el)=>{
      let attempts=0, locked=false;
      const msg = el.querySelector('#cl-msg');
      const submit = ()=>{
        if(locked) return;
        const val = el.querySelector('#cl-pw').value.trim().toLowerCase();
        if(val==='hammad'){
          trackEgg('classified');
          renderUnlocked(el);
        } else {
          attempts++;
          if(attempts>=3){
            locked=true;
            msg.style.color='var(--red)';
            msg.textContent='TOO MANY ATTEMPTS. LOCKED FOR 10s.';
            setTimeout(()=>{ locked=false; attempts=0; msg.textContent=''; }, 10000);
          } else {
            msg.style.color='var(--red)';
            msg.textContent=`ACCESS DENIED ⛔ (${3-attempts} attempts left)`;
          }
        }
      };
      el.querySelector('#cl-submit').addEventListener('click', submit);
      el.querySelector('#cl-pw').addEventListener('keydown', e=>{ if(e.key==='Enter') submit(); });
    }
  });
}
function renderUnlocked(el){
  const body = el.closest('.win').querySelector('.win-body');
  body.innerHTML = `
    <div class="mono" style="font-size:11px;color:var(--green);margin-bottom:10px;">ACCESS GRANTED ✓</div>
    <div style="font-size:12.5px;line-height:1.8;">
      <b>DOCUMENT 01 — VISION</b><br>Build an AI product used by thousands of developers daily.<br><br>
      <b>DOCUMENT 02 — AMBITION</b><br>Start a company before turning 27.<br><br>
      <b>DOCUMENT 03 — SECRET</b><br>Still googles "how to center a div" sometimes.
    </div>`;
}

function openPhotos(){
  trackEgg('photos');
  createWindow({
    id:'photos', title:'PHOTOS/', icon:'fa-images', width:460, height:380,
    bodyHTML:`<div class="fm-grid" id="photo-grid"></div><div id="photo-view"></div>`,
    onMount:(el)=>{
      const grid = el.querySelector('#photo-grid');
      const items = [
        {ic:'📄', name:'first_program.png'},
        {ic:'📄', name:'graduation.jpg'},
        {ic:'📄', name:'dream_setup.png'},
      ];
      grid.innerHTML = items.map((it,i)=>`<div class="fm-item" data-i="${i}"><span class="fi-ic">${it.ic}</span><span class="fi-name">${it.name}</span></div>`).join('');
      const view = el.querySelector('#photo-view');
      grid.querySelectorAll('.fm-item').forEach(node=>{
        node.addEventListener('click', ()=>{
          const i = +node.dataset.i;
          if(i===0) view.innerHTML = `<pre class="mono" style="background:#0a0a12;padding:14px;border-radius:8px;margin-top:12px;font-size:12px;">print("Hello, World!")\n\n>>> Hello, World!</pre>`;
          if(i===1) view.innerHTML = `<div class="mono" style="text-align:center;padding:30px 0;font-size:16px;color:var(--accent);margin-top:12px;">DEGREE COMPLETE ✓ 2026</div>`;
          if(i===2) view.innerHTML = `<div style="margin-top:12px;display:flex;gap:6px;justify-content:center;">
            ${[1,2,3].map(()=>`<div style="width:60px;height:40px;background:#0a0a12;border:2px solid #444;border-radius:4px;position:relative;">
              <div style="position:absolute;inset:3px;background:var(--accent);opacity:.4;"></div></div>`).join('')}
          </div><div style="text-align:center;color:var(--muted);font-size:11px;margin-top:8px;">the dream battlestation</div>`;
        });
      });
    }
  });
}

function openPasswords(){
  createWindow({
    id:'passwords', title:'passwords.txt', icon:'fa-key', width:380, height:300,
    bodyHTML:`<div id="pw-decrypt" class="mono" style="font-size:12px;"></div>`,
    onMount:(el)=>{
      const wrap = el.querySelector('#pw-decrypt');
      let pct=0;
      wrap.textContent='DECRYPTING... 0%';
      const iv = setInterval(()=>{
        pct += 20;
        wrap.textContent = `DECRYPTING... ${'█'.repeat(pct/10)} ${Math.min(pct,100)}%`;
        if(pct>=100){
          clearInterval(iv);
          trackEgg('passwords');
          wrap.innerHTML = `
gmail_password = "definitely_not_password123"
aws_secret_key = "just kidding please don't hack me"
wifi_password = "ask my mom"
motivation = "stackoverflow + caffeine"`;
        }
      },300);
    }
  });
}

/* ============================================================
   TERMINAL
   ============================================================ */
function openTerminal(){
  createWindow({
    id:'terminal', title:'terminal', icon:'fa-terminal', width:520, height:420,
    bodyHTML:`<div style="height:100%;display:flex;flex-direction:column;">
      <div class="term" id="term-out" style="flex:1;"></div>
      <div id="term-input-row" style="padding:8px 12px;background:#05060a;">
        <span class="term-prompt mono">hammad@hammad-os:~$</span>
        <input type="text" id="term-input" autocomplete="off" spellcheck="false">
      </div>
    </div>`,
    onMount:(el)=>{
      const out = el.querySelector('#term-out');
      const input = el.querySelector('#term-input');
      function printLine(html){
        const d = document.createElement('div');
        d.className='term-line';
        d.innerHTML = html;
        out.appendChild(d);
        out.scrollTop = out.scrollHeight;
      }
      printLine('Welcome to HAMMAD-OS terminal. Type <b>help</b> to get started.');
      input.addEventListener('keydown', (e)=>{
        if(e.key!=='Enter') return;
        const cmd = input.value.trim();
        input.value='';
        if(!cmd) return;
        printLine(`<span class="term-prompt">hammad@hammad-os:~$</span> ${escapeHtml(cmd)}`);
        runTermCommand(cmd, printLine, out, el);
      });
      el.addEventListener('click', ()=> input.focus());
      setTimeout(()=> input.focus(), 50);
    }
  });
}

function escapeHtml(s){
  return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function runTermCommand(raw, printLine, out, winEl){
  const cmd = raw.toLowerCase();
  switch(cmd){
    case 'help':
      printLine(`Available commands:<br>help, whoami, ls, skills, projects, resume, tour, game, contact, github, linkedin,
        hire me, sudo hire, ping, ssh hammad, cat bio.txt, git log, clear, matrix, coffee, neofetch`);
      break;
    case 'whoami':
      printLine('Hammad Mehdi, AI/ML engineer.'); break;
    case 'ls':
      printLine('ABOUT_ME.exe  SKILLS_DATABASE.db  PROJECTS_LAB/  CAREER_HISTORY.pdf  INBOX  now_playing.mp3  TRASH  CLASSIFIED/  PHOTOS/  passwords.txt  RESUME.pdf  BEAT_THE_AI.exe');
      break;
    case 'skills':
      printLine(`<pre class="mono" style="margin:0;">Python
 ├─ FastAPI
 └─ Streamlit
AI/ML
 ├─ PyTorch, TensorFlow
 ├─ YOLO, PatchCore
 └─ Qwen2-VL, QLoRA
Web
 ├─ JavaScript, React
 └─ Node.js, Express
Cloud
 └─ AWS, Linux, Nginx</pre>`);
      break;
    case 'projects':
      printLine(Object.keys(PROJECTS).join(', ')); break;
    case 'tour':
      printLine('Starting the tour...'); setTimeout(startTour,300); break;
    case 'game':
      openGame(); printLine('Launching BEAT_THE_AI.exe...'); break;
    case 'resume':
      openApp('resume'); printLine('Opening resume...'); break;
    case 'contact':
      printLine('📧 mehdihammad123@gmail.com &nbsp; 🐙 github.com/hammadmehdi72 &nbsp; 💼 linkedin.com/in/hammadmehdi'); break;
    case 'github':
      window.open('https://github.com/hammadmehdi72','_blank'); printLine('Opening GitHub...'); break;
    case 'linkedin':
      window.open('https://linkedin.com/in/hammadmehdi','_blank'); printLine('Opening LinkedIn...'); break;
    case 'hire me':
      trackEgg('hireme'); printLine('🎉 Request received! Launching confetti protocol...'); launchConfetti(winEl); break;
    case 'sudo hire':
      trackEgg('sudohire'); printLine('Elevated hiring request noted 😄'); break;
    case 'ping':
      printLine('Pong! Response: 1ms (I\'m fast)'); break;
    case 'ssh hammad':
      printLine('Connection established. Hello! 👋'); break;
    case 'cat bio.txt':
      printLine('Computer Science graduate who fine-tunes vision models and ships them as working apps. When not coding: probably debugging.'); break;
    case 'git log':
      printLine(`<pre class="mono" style="margin:0;">abc1234 fix: stopped the coffee addiction
def5678 feat: added sleep() function
789abcd chore: removed social life (performance)
012cdef init: became a developer</pre>`);
      break;
    case 'clear':
      out.innerHTML=''; break;
    case 'matrix':
      trackEgg('matrix'); runMatrixRain(out); break;
    case 'coffee':
      printLine(`<pre class="mono" style="margin:0;">   ( (
    ) )
  ........
  |      |]
  \\      /
   \`----'</pre>`);
      break;
    case 'neofetch':
      printLine(`<pre class="mono" style="margin:0;">┌──────────────────────────────┐
│  hammad@hammad-os            │
│  ────────────────            │
│  OS:     HAMMAD-OS 2.6       │
│  Host:   Lahore, Pakistan    │
│  Kernel: CS-Graduate-2026    │
│  Shell:  Python + zsh        │
│  DE:     VS Code             │
│  CPU:    Human Brain 3GHz    │
│  Memory: ████░ Coffee/RAM    │
└──────────────────────────────┘</pre>`);
      break;
    default:
      printLine(`bash: ${escapeHtml(raw)}: command not found. Type <b>help</b> for a list.`);
  }
}

function launchConfetti(winEl){
  const colors = ['#00d4ff','#a855f7','#22c55e','#eab308','#ef4444'];
  for(let i=0;i<60;i++){
    const c = document.createElement('div');
    c.style.position='fixed';
    c.style.left = Math.random()*window.innerWidth+'px';
    c.style.top = '-10px';
    c.style.width='8px'; c.style.height='8px';
    c.style.background = colors[i%colors.length];
    c.style.zIndex=9999;
    c.style.borderRadius = Math.random()>0.5?'50%':'0';
    document.body.appendChild(c);
    const dur = 1800+Math.random()*1600;
    const drift = (Math.random()-0.5)*200;
    c.animate([
      {transform:'translate(0,0) rotate(0deg)', opacity:1},
      {transform:`translate(${drift}px, ${window.innerHeight+20}px) rotate(${360+Math.random()*360}deg)`, opacity:0.9}
    ], {duration:dur, easing:'ease-in'});
    setTimeout(()=>c.remove(), dur);
  }
}

function runMatrixRain(out){
  const canvas = document.createElement('canvas');
  canvas.style.width='100%'; canvas.style.height='160px'; canvas.style.display='block';
  canvas.width=480; canvas.height=160;
  out.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const cols = Math.floor(canvas.width/12);
  const ypos = Array(cols).fill(0);
  const chars = 'アイウエオカキクケコ01HAMMAD';
  let frames=0;
  const iv = setInterval(()=>{
    ctx.fillStyle='rgba(5,6,10,0.15)';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#22c55e';
    ctx.font='14px monospace';
    ypos.forEach((y,i)=>{
      const text = chars[Math.floor(Math.random()*chars.length)];
      ctx.fillText(text, i*12, y);
      ypos[i] = (y>canvas.height && Math.random()>0.975) ? 0 : y+14;
    });
    frames++;
    if(frames>90){ clearInterval(iv); canvas.remove(); out.scrollTop=out.scrollHeight; }
  }, 40);
  out.scrollTop = out.scrollHeight;
}

/* ============================================================
   RANDOM SYSTEM EVENTS
   ============================================================ */
function scheduleRandomEvents(){
  scheduleNext();
  function scheduleNext(){
    const delay = 30000 + Math.random()*30000;
    setTimeout(()=>{ fireRandomEvent(); scheduleNext(); }, delay);
  }
}

const EVENT_POOL = [
  ()=> showNotif('📄 Short on time? Click here for my resume.', ()=> openApp('resume')),
  ()=> showNotif('🎮 Think you can count traffic better than GPT-4o? Click to play.', openGame),
  ()=> showBatteryEvent(),
  ()=> showVSCodeEvent(),
  ()=> showNotif('🔬 New in PROJECTS_LAB: pk_traffic', ()=>{ trackEgg('project-notif'); openApp('projects'); }),
  ()=> showUpdateEvent(),
];

function fireRandomEvent(){
  const fn = EVENT_POOL[Math.floor(Math.random()*EVENT_POOL.length)];
  fn();
}

function showNotif(text, onClick){
  const area = document.getElementById('notif-area');
  const n = document.createElement('div');
  n.className='notif mono';
  n.innerHTML = text;
  area.appendChild(n);
  n.addEventListener('click', ()=>{ onClick && onClick(); dismiss(); });
  const timer = setTimeout(dismiss, 8000);
  function dismiss(){
    clearTimeout(timer);
    n.classList.add('out');
    setTimeout(()=>n.remove(), 300);
  }
}

function showBatteryEvent(){
  const area = document.getElementById('notif-area');
  const n = document.createElement('div');
  n.className='notif mono';
  n.innerHTML = `🔋 Hammad's motivation at 15%<br>Connect to coffee to continue.<br>
    <div style="margin-top:8px;display:flex;gap:6px;">
      <button class="btn" id="bat-dismiss" style="padding:4px 8px;font-size:11px;">DISMISS</button>
      <button class="btn primary" id="bat-coffee" style="padding:4px 8px;font-size:11px;">GET COFFEE ☕</button>
    </div>`;
  area.appendChild(n);
  const battery = document.getElementById('tb-battery');
  n.querySelector('#bat-dismiss').addEventListener('click', ()=>close());
  n.querySelector('#bat-coffee').addEventListener('click', ()=>{
    battery.innerHTML = '<i class="fa-solid fa-battery-full"></i> 100%';
    close();
  });
  function close(){ n.classList.add('out'); setTimeout(()=>n.remove(),300); }
  setTimeout(close, 9000);
}

function showVSCodeEvent(){
  showNotif(`💡 Reminder: Push your commits<br>You have 7 uncommitted changes.`, null);
}

function showUpdateEvent(){
  const area = document.getElementById('notif-area');
  const n = document.createElement('div');
  n.className='notif mono';
  n.innerHTML = `🔄 Hammad v2.7 available<br>New features: More coffee, Less bugs.<br>
    <div style="margin-top:8px;display:flex;gap:6px;">
      <button class="btn primary" id="upd-go" style="padding:4px 8px;font-size:11px;">UPDATE</button>
      <button class="btn" id="upd-later" style="padding:4px 8px;font-size:11px;">REMIND ME LATER</button>
    </div>`;
  area.appendChild(n);
  n.querySelector('#upd-later').addEventListener('click', close);
  n.querySelector('#upd-go').addEventListener('click', ()=>{
    trackEgg('update');
    close();
    showNotif('✅ Updated to v2.7 — changelog: fixed bug where developer slept 8 hours by accident.', null);
  });
  function close(){ n.classList.add('out'); setTimeout(()=>n.remove(),300); }
  setTimeout(close, 9000);
}

/* ============================================================
   ENDING / SHUTDOWN
   ============================================================ */
function showEnding(){
  if(STATE.endingShown) return;
  STATE.endingShown = true;
  const minutes = Math.max(1, Math.round((Date.now()-STATE.startedAt)/60000));
  document.getElementById('end-eggs').textContent = STATE.eggs.size;
  document.getElementById('end-time').textContent = minutes;
  document.getElementById('end-files').textContent = STATE.filesOpened;
  document.getElementById('ending').classList.add('on');
}

document.getElementById('end-stay')?.addEventListener('click', ()=>{
  document.getElementById('ending').classList.remove('on');
  STATE.endingShown = false;
});
document.getElementById('end-close')?.addEventListener('click', runShutdown);

function runShutdown(){
  document.getElementById('ending').classList.remove('on');
  const sd = document.getElementById('shutdown');
  const line = document.getElementById('sd-line');
  sd.classList.add('on');
  requestAnimationFrame(()=>{
    line.classList.add('step1');
    setTimeout(()=> line.classList.add('step2'), 500);
    setTimeout(()=> line.classList.add('step3'), 900);
    setTimeout(()=>{
      document.getElementById('sd-final').classList.add('show');
      document.querySelectorAll('#sd-final .links a').forEach((a,i)=>{
        setTimeout(()=> a.classList.add('show'), i*400);
      });
    }, 1400);
  });
}
