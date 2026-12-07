/* =====================================================================
   ClickSPCeans: SITE BEHAVIOUR
   ---------------------------------------------------------------------
   You normally don't need to edit this file. Links and text live in
   js/data.js, and the look lives in css/style.css.

   CONTENTS
    1. Helpers ................ link builder, icons, text helpers
    2. Intro .................. warp → particle logo → portal reveal
    3. Announcement bar
    4. Hero ................... animated title, typewriter
    5. Rendering .............. headings, quick links, directory cards, hero badges
    6. Copy & share
    7. Search & filters ....... hero dropdown, tabs, grid/list view
    8. FAQ accordion
    9. Pointer effects ........ card tilt, magnetic buttons, cursor
   10. Scroll ................. reveal-on-scroll, nav, progress, tab bar
   11. Community board ........ Reddit-style posts, votes, comments
   12. The team ............... member cards (data: TEAM in js/data.js)
   ===================================================================== */

/* =====================================================================
   1. HELPERS
   ===================================================================== */
const TYPE_LABEL = { dept:'College', office:'Office', org:'Organization' };
const fbSearch = q => 'https://www.facebook.com/search/pages/?q=' + encodeURIComponent(q);
/* the link a card opens: website url → Facebook page → Facebook search (fallback) */
const linkFor = it => it.url || it.fb || fbSearch(it.search || it.name || it.title);
const isOfficial = it => !!(it.url || it.fb);
/* performance ("lite") mode, decided by the script in index.html <head> */
const LITE = document.documentElement.classList.contains('lite');

/* ---------- SVG icon set ---------- */
const P = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
  down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  school:'<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5M12 5V2l3 1.5-3 1.5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8a5 5 0 0 1 0 8M7 14l1.5 5h2.5l-1-4.5"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  book:'<path d="M2 5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v14c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z"/><path d="M12 6v14"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  pulse:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/>',
  library:'<path d="M4 4v16M9 4v16M14 5l4 15M3 20h18"/>',
  plus:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2M6 6l9-3 1 3"/>',
  news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h6v4H7zM16 8h1M16 12h1M7 16h10"/>',
  pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  pointer:'<path d="M5 3l14 7-6 2-2 6z"/><path d="M13 12l6 6"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  check:'<path d="M5 12l5 5L20 7"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  chevup:'<path d="M6 15l6-6 6 6"/>',
  flame:'<path d="M12 3c.6 3 4.5 5 4.5 10a4.5 4.5 0 0 1-9 0c0-2.4 1.2-3.8 2.4-4.8.1 1.8.9 2.8 1.9 3.3-.4-3.2.2-5.6.2-8.5z"/>',
  sparkle:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6M10 17h4"/>',
  chevdown:'<path d="M6 9l6 6 6-6"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.8.7 3 2.4 3.5 5.2"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list:'<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  ext:'<path d="M7 17L17 7M9 7h8v8"/>',
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
const fbIcon = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>';
const hydrateIcons = (root=document) => root.querySelectorAll('[data-icon]').forEach(el=>{ el.innerHTML = icon(el.dataset.icon); });
const esc = s => s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hlText = (s,q) => { if(!q) return esc(s); const i = s.toLowerCase().indexOf(q); return i<0 ? esc(s) : esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length)); };
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches && !reduce;
const EASE = 'cubic-bezier(.2,.8,.2,1)';

/* ---------- Text scramble (intro tagline + nav hovers) ---------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*+';
function scramble(el, text, dur=800){
  const st = performance.now();
  cancelAnimationFrame(el._scr);
  (function f(now){
    const p = Math.min(1,(now-st)/dur), n = Math.floor(p*text.length);
    let out = text.slice(0,n);
    for(let i=n;i<text.length;i++) out += text[i]===' ' ? ' ' : GLYPHS[Math.random()*GLYPHS.length|0];
    el.textContent = out;
    if(p<1) el._scr = requestAnimationFrame(f);
  })(st);
}

/* =========================================================
   2. INTRO (cinematic)
   warp-speed starfield → particles spiral into the logo →
   tagline decodes → logo implodes → portal tears open
   ========================================================= */
const introEl = document.getElementById('intro');
const playIntro = !document.documentElement.classList.contains('no-intro');
if(!playIntro){ introEl.remove(); document.body.classList.remove('intro-active'); }
else runIntro();

/*  INTRO TIMELINE (ms)
    0     CRT power-on line
    400   hyperspace jump (coloured warp streaks)
    1300  ~4k particles spiral into the logo
    3150  LOCK: shockwave + glitch + shake (+ haptic tap on phones)
    3250  tagline decodes, light sweep across the logo
    4550  logo implodes into a singularity
    4850  BURST: particles + flash, a portal tears open and the site zooms out of it */
function runIntro(){
  scrollTo(0,0);
  const stage = document.getElementById('introStage');
  const cv = document.getElementById('introCanvas'), ctx = cv.getContext('2d');
  const countEl = document.getElementById('introCount'), barEl = document.getElementById('introBar');
  const statusEls = [...document.querySelectorAll('#introStatus span')], tagEl = document.getElementById('introTag');
  const whiteEl = document.getElementById('introWhite');
  const T = { warpOn:400, assemble:1300, aDur:1200, lock:3150, tag:3250, sweepA:3350, sweepB:4250, implode:4550, burst:4850, portal:1250 };
  let W, H, cx, cy, dpr, mobile, maxR;
  function size(){
    W = innerWidth; H = innerHeight; cx = W/2; cy = H/2; mobile = W < 640;
    dpr = Math.min(devicePixelRatio||1, LITE ? 1 : mobile ? 1.5 : 2); maxR = Math.hypot(W,H)/2;
    cv.width = W*dpr; cv.height = H*dpr; cv.style.width = W+'px'; cv.style.height = H+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  size();

  const STAR_COLORS = ['rgba(124,92,255,A)','rgba(255,90,95,A)','rgba(33,212,253,A)','rgba(255,204,51,A)','rgba(225,228,255,A)'];
  const stars = Array.from({length: Math.round(Math.min(LITE ? 200 : mobile ? 280 : 600, W*H/2200))}, ()=>({
    x:Math.random()*2-1, y:Math.random()*2-1, z:Math.random()*.9+.1, c: Math.random()<.55 ? 4 : Math.random()*4|0 }));
  let parts = [], fs = 0;

  function buildTargets(){
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const c = off.getContext('2d', {willReadFrequently:true});
    const lines = (mobile && H > W) ? ['Click','SPCeans'] : ['ClickSPCeans'];
    c.font = '700 100px "Space Grotesk", system-ui, sans-serif';
    const widest = Math.max(...lines.map(l=>c.measureText(l).width));
    fs = Math.min(lines.length > 1 ? 150 : 170, W*(mobile ? .86 : .8)/widest*100); // always fits the screen
    const lh = fs*.98, hl = [0,5,6,7];
    c.font = `700 ${fs}px "Space Grotesk", system-ui, sans-serif`; c.textBaseline = 'middle';
    let g = 0;
    lines.forEach((line, li)=>{
      const y = cy + (li - (lines.length-1)/2)*lh;
      let x = cx - c.measureText(line).width/2;
      for(const ch of line){ c.fillStyle = hl.includes(g) ? '#ff0000' : '#00ff00'; c.fillText(ch, x, y); x += c.measureText(ch).width; g++; }
    });
    const img = c.getImageData(0,0,W,H).data, pts = [];
    const cap = LITE ? (mobile ? 1500 : 2200) : (mobile ? 2600 : 4300);
    let gap = Math.max(mobile ? 2 : 3, Math.round(fs/34));
    const scan = gg => { pts.length = 0; for(let y=0;y<H;y+=gg) for(let x=0;x<W;x+=gg){ const i=(y*W+x)*4; if(img[i+3]>140) pts.push([x,y,img[i]>img[i+1]]); } };
    scan(gap); while(pts.length > cap){ gap++; scan(gap); }
    const R = Math.hypot(W,H)*.55;
    parts = pts.map(([tx,ty,h])=>{
      const dx = tx-cx, dy = ty-cy, rt = Math.hypot(dx,dy), at = Math.atan2(dy,dx);
      const r0 = R*(.45+Math.random()*.7), a0 = at + Math.PI*(1.1+Math.random()*1.3);
      return { tx, ty, h, rt, at, r0, a0, d: Math.random()*400 + (tx/W)*220,
        x: cx+Math.cos(a0)*r0, y: cy+Math.sin(a0)*r0, ix:0, iy:0, ox:0, oy:0, vx:0, vy:0, al:0,
        s: (Math.random()*.9+1.1) * (mobile ? .9 : 1), ph: Math.random()*6.28, hot:false };
    });
    tagEl.style.top = (cy + lines.length*lh/2 + fs*.08) + 'px';
  }

  const mouse = { x:-9999, y:-9999 };
  const onMove = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
  const onUp = e => { if(e.pointerType !== 'mouse'){ mouse.x = mouse.y = -9999; } };
  addEventListener('pointermove', onMove); addEventListener('pointerdown', onMove); addEventListener('pointerup', onUp);

  let start = 0, raf = 0, statusIdx = -1, locked = false, imploding = false, burst = false, ended = false, portalStart = 0;
  const waves = [];
  const timers = [];
  const ease4 = k => 1 - Math.pow(1-k, 4);
  const easeIO = k => k<.5 ? 4*k*k*k : 1-Math.pow(-2*k+2,3)/2;

  function lock(){
    if(locked) return; locked = true;
    waves.push({r: fs*.6, v: 16, life: 1, w: 3, c:'255,204,51'}, {r: fs*.3, v: 10, life: .8, w: 2, c:'124,92,255'});
    stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake');
    cv.classList.add('glitch'); setTimeout(()=>cv.classList.remove('glitch'), 450);
    introEl.classList.add('locked');
  }
  function doBurst(){
    if(burst) return; burst = true; locked = true;
    for(const p of parts){
      const dx = p.x-cx, dy = p.y-cy, d = Math.hypot(dx,dy);
      const ang = d > 6 ? Math.atan2(dy,dx) : p.at + (Math.random()-.5)*.6;
      const sp = (imploding ? 10 : 6) + Math.random()*(imploding ? 30 : 18);
      p.vx = Math.cos(ang)*sp; p.vy = Math.sin(ang)*sp;
    }
    waves.push({r: 10, v: 34, life: 1, w: 6, c:'255,255,255'}, {r: 4, v: 22, life: 1, w: 3, c:'255,90,95'});
    whiteEl.classList.add('on');
    stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake');
    try{ sessionStorage.setItem('cs-intro','1'); }catch(e){}
    portalStart = performance.now();
    introEl.classList.add('portal');
    document.body.classList.remove('intro-active');
    setTimeout(movePill, 60);
  }
  function cleanup(){
    if(ended) return; ended = true;
    cancelAnimationFrame(raf); timers.forEach(clearTimeout);
    removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onMove); removeEventListener('pointerup', onUp);
    removeEventListener('keydown', onKey, true); removeEventListener('resize', onResize);
    introEl.remove();
  }
  function skip(){ if(!burst){ timers.forEach(clearTimeout); if(!start) start = performance.now(); doBurst(); if(!raf) raf = requestAnimationFrame(frame); } }

  function frame(now){
    const t = now - start;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = `rgba(0,0,0,${burst ? .22 : .3})`; ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation = 'lighter';

    /* ---- hyperspace ---- */
    let sp = 0;
    if(t > T.warpOn) sp = t < 1000 ? .05*((t-T.warpOn)/600) : t < 1600 ? .05 : Math.max(0, .05 - (t-1600)/1000*.05);
    const starA = burst ? 0 : Math.max(0, 1 - Math.max(0, t-2000)/800);
    if(starA > 0 && t > T.warpOn){
      ctx.lineWidth = mobile ? 1.1 : 1.4;
      for(let ci=0; ci<5; ci++){
        ctx.strokeStyle = STAR_COLORS[ci].replace('A', (ci===4 ? .8 : .9)*starA);
        ctx.beginPath();
        for(const s of stars){
          if(s.c !== ci) continue;
          const px = cx + s.x/s.z*cx, py = cy + s.y/s.z*cy;
          s.z -= sp;
          if(s.z <= .03){ s.x = Math.random()*2-1; s.y = Math.random()*2-1; s.z = 1; continue; }
          const nx = cx + s.x/s.z*cx, ny = cy + s.y/s.z*cy;
          ctx.moveTo(px,py); ctx.lineTo(nx+.5, ny+.5);
        }
        ctx.stroke();
      }
      // tunnel glow in the centre while at full speed
      const ga = Math.min(1, sp/.05) * .35 * starA;
      if(ga > .01){
        const gr = ctx.createRadialGradient(cx,cy,0,cx,cy,Math.min(W,H)*.35);
        gr.addColorStop(0, `rgba(160,140,255,${ga})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gr; ctx.fillRect(0,0,W,H);
      }
    }

    /* ---- particles ---- */
    if(t > T.assemble || burst){
      const ta = t - T.assemble;
      const sweepX = t > T.sweepA && t < T.sweepB ? -W*.1 + (t-T.sweepA)/(T.sweepB-T.sweepA)*W*1.2 : -1e5;
      if(!imploding && !burst && t >= T.implode){ imploding = true; for(const p of parts){ p.ix = p.x; p.iy = p.y; } }
      for(const p of parts){
        p.hot = false;
        if(burst){
          p.x += p.vx; p.y += p.vy; p.vx *= .955; p.vy *= .955; p.al -= .014;
        } else if(imploding){
          const k = Math.min(1, (t - T.implode)/300), e = k*k*k;
          const a = Math.atan2(p.iy-cy, p.ix-cx) + e*1.2, r = Math.hypot(p.ix-cx, p.iy-cy)*(1-e*.97);
          p.x = cx + Math.cos(a)*r; p.y = cy + Math.sin(a)*r; p.al = 1;
        } else {
          const k = Math.min(1, Math.max(0, (ta - p.d)/T.aDur));
          if(k <= 0) continue;
          const e = ease4(k);
          const r = p.r0 + (p.rt - p.r0)*e, a = p.a0 + (p.at - p.a0)*e;
          let x = cx + Math.cos(a)*r, y = cy + Math.sin(a)*r;
          if(k === 1){
            const dx = x - mouse.x, dy = y - mouse.y, d2 = dx*dx + dy*dy, R = mobile ? 70 : 95;
            if(d2 < R*R){ const d = Math.sqrt(d2)||1, f = (R-d)/R*7; p.ox += dx/d*f; p.oy += dy/d*f; }
            p.ox *= .86; p.oy *= .86;
            x += p.ox + Math.sin(now*.003 + p.ph)*.5; y += p.oy + Math.cos(now*.003 + p.ph)*.5;
            if(Math.abs(x - sweepX - (y-cy)*.4) < 34) p.hot = true;
          }
          p.x = x; p.y = y; p.al = Math.min(1, k*2.5);
        }
      }
      if(!locked && t >= T.lock) lock();
      for(const pass of [true,false]){
        ctx.fillStyle = pass ? '#ffcc33' : '#e9e8ff';
        for(const p of parts){
          if(p.h !== pass || p.al <= 0 || p.hot) continue;
          ctx.globalAlpha = p.al * (pass ? 1 : .88);
          ctx.fillRect(p.x, p.y, p.s, p.s);
        }
      }
      ctx.fillStyle = '#fff'; ctx.globalAlpha = 1;
      for(const p of parts) if(p.hot) ctx.fillRect(p.x-.6, p.y-.6, p.s+1.4, p.s+1.4);
    }

    /* ---- shockwaves ---- */
    for(let i=waves.length-1;i>=0;i--){
      const w = waves[i];
      w.r += w.v; w.v *= .97; w.life -= .022;
      if(w.life <= 0){ waves.splice(i,1); continue; }
      ctx.globalAlpha = w.life; ctx.strokeStyle = `rgb(${w.c})`; ctx.lineWidth = w.w*w.life + .5;
      ctx.beginPath(); ctx.arc(cx, cy, w.r, 0, Math.PI*2); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    /* ---- portal ---- */
    if(burst){
      const k = Math.min(1, (now - portalStart)/T.portal), e = easeIO(k);
      const r = e * (maxR + 90);
      introEl.style.setProperty('--r', r + 'px');
      if(r > 2){
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,204,51,.9)';
        ctx.beginPath(); ctx.arc(cx, cy, r + 40, 0, Math.PI*2); ctx.stroke();
        ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(124,92,255,.35)';
        ctx.beginPath(); ctx.arc(cx, cy, r + 52, 0, Math.PI*2); ctx.stroke();
      }
      if(k >= 1){ cleanup(); return; }
    }

    /* ---- HUD ---- */
    if(!burst){
      const ck = Math.min(1, t/T.lock), ce = easeIO(ck);
      countEl.textContent = String(Math.round(ce*100)).padStart(3,'0');
      barEl.style.transform = `scaleX(${ce})`;
      const si = ce >= 1 ? statusEls.length-1 : Math.min(statusEls.length-2, Math.floor(ce*(statusEls.length-1)));
      if(si !== statusIdx){ statusIdx = si; statusEls.forEach((s,i)=>{ s.classList.toggle('on', i===si); s.classList.toggle('done', i<si); }); }
    }
    raf = requestAnimationFrame(frame);
  }

  const onKey = e => { if(['Escape','Enter',' '].includes(e.key)){ e.preventDefault(); e.stopPropagation(); skip(); } };
  addEventListener('keydown', onKey, true);
  document.getElementById('skipIntro').addEventListener('click', skip);
  const startW = innerWidth;
  const onResize = () => { if(Math.abs(innerWidth - startW) > 60) skip(); }; // rotation / big resize: just open the portal
  addEventListener('resize', onResize);

  const fontReady = document.fonts ? Promise.race([document.fonts.load('700 100px "Space Grotesk"'), new Promise(r=>setTimeout(r,1200))]) : Promise.resolve();
  fontReady.catch(()=>{}).then(()=>{
    if(burst) return;
    buildTargets();
    start = performance.now();
    raf = requestAnimationFrame(frame);
    timers.push(setTimeout(()=>{ tagEl.classList.add('on'); scramble(tagEl, 'YOUR SHORTCUT TO EVERYTHING CSPC', 1000); }, T.tag));
    timers.push(setTimeout(doBurst, T.burst));
  });
  // safety net: never trap the user behind the intro
  setTimeout(()=>{ if(!burst){ start = start || performance.now(); if(!raf) raf = requestAnimationFrame(frame); doBurst(); } }, 9000);
  setTimeout(cleanup, 12000);
}

/* =====================================================================
   3. ANNOUNCEMENT BAR (content comes from js/data.js)
   ===================================================================== */
/* ---------- Announcement bar ---------- */
const annEl = document.getElementById('announce');
let abH = 0, navTopNow = -1;
(function initAnnouncement(){
  const A = ANNOUNCEMENT;
  let dismissed = false; try{ dismissed = localStorage.getItem('cs-ann-closed') === A.id; }catch(e){}
  if(!A.show || !A.text || dismissed){ annEl.remove(); return; }
  annEl.className = 'announce on ' + (['alert','success'].includes(A.type) ? A.type : 'info');
  annEl.innerHTML = `<span class="ab-label"><span class="ab-dot"></span>${esc(A.label || 'Notice')}</span>`
    + `<span class="ab-msg"><span class="ab-mdot"></span><span class="ab-text">${esc(A.text)}</span>`
    + (A.link ? ` <a class="ab-link" href="${esc(A.link)}"${/^https?:/.test(A.link) ? ' target="_blank" rel="noopener"' : ''}>${esc(A.linkText || 'Learn more')} ${icon('arrow')}</a>` : '')
    + `</span>`
    + `<button class="ab-close" aria-label="Dismiss announcement">${icon('x')}</button>`;
  document.body.classList.add('has-announce');
  const measure = ()=>{ if(!annEl.isConnected) return; abH = annEl.offsetHeight; document.documentElement.style.setProperty('--ab-h', abH+'px'); placeNav(); };
  measure(); addEventListener('resize', measure);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(measure);
  annEl.querySelector('.ab-close').addEventListener('click', ()=>{
    try{ localStorage.setItem('cs-ann-closed', A.id); }catch(e){}
    annEl.classList.add('bye');
    const nv = document.getElementById('nav'); nv.classList.add('settle');
    abH = 0; placeNav();
    setTimeout(()=>{ annEl.remove(); document.body.classList.remove('has-announce'); nv.classList.remove('settle'); }, 700);
  });
})();
/* nav sits under the bar at the top of the page, then slides up to its normal spot as you scroll */
function placeNav(){
  const t = Math.max(16, abH + 12 - scrollY);
  if(t !== navTopNow){ navTopNow = t; document.getElementById('nav').style.top = t + 'px'; }
}
addEventListener('scroll', placeNav, {passive:true});

/* =====================================================================
   4. HERO
   ===================================================================== */
/* ---------- Animated title ---------- */
const title = document.getElementById('title');
'ClickSPCeans'.split('').forEach((ch,i)=>{
  const s = document.createElement('span');
  s.textContent = ch; s.style.setProperty('--i', i);
  s.className = 'letter' + ([0,5,6,7].includes(i) ? ' hl' : '');
  s.setAttribute('aria-hidden','true');
  title.appendChild(s);
});

/* ---------- Typewriter ---------- */
const words = ['department page.','Registrar.','Guidance office.','Student Council.','Library.','way around CSPC.'];
const typedEl = document.getElementById('typed');
let wi=0, ci=0, del=false;
(function type(){
  if(document.body.classList.contains('intro-active')) return setTimeout(type, 200);
  const w = words[wi];
  typedEl.textContent = w.slice(0, ci);
  if(!del && ci < w.length){ ci++; setTimeout(type, 70); }
  else if(!del){ del=true; setTimeout(type, 1600); }
  else if(ci > 0){ ci--; setTimeout(type, 35); }
  else { del=false; wi=(wi+1)%words.length; setTimeout(type, 300); }
})();

/* =====================================================================
   5. RENDERING
   ===================================================================== */
/* ---------- Word-split headings ---------- */
document.querySelectorAll('h2.split').forEach(h=>{
  let d = 0;
  const wrap = node => { const w = document.createElement('span'); w.className = 'w'; const inner = document.createElement('span'); inner.style.setProperty('--d', d++); w.appendChild(inner); inner.appendChild(node); return w; };
  [...h.childNodes].forEach(n=>{
    if(n.nodeType === 3){
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part=>{
        if(!part) return;
        frag.appendChild(/^\s+$/.test(part) ? document.createTextNode(part) : wrap(document.createTextNode(part)));
      });
      h.replaceChild(frag, n);
    } else {
      const ph = document.createTextNode(''); h.replaceChild(ph, n); h.replaceChild(wrap(n), ph);
    }
  });
  if(!h.closest('.reveal')) h.classList.add('reveal');
});

/* ---------- Render bento ---------- */
document.getElementById('bento').innerHTML = QUICK.map(q=>`
  <a class="card glass rim reveal ${q.size||''}" href="${linkFor(q)}" target="_blank" rel="noopener" style="--c:${q.color}">
    ${q.size==='big' ? '<span class="wm">CSPC</span>' : ''}
    <div class="ico">${icon(q.icon)}</div>
    <h3>${esc(q.title)}</h3>
    <p>${esc(q.desc)}</p>
    <span class="arrow">${icon('arrow')}</span>
  </a>`).join('');

/* ---------- Render directory ---------- */
ITEMS.forEach(it=>{ it._s = (it.name+' '+it.tag+' '+it.desc+' '+(it.keywords||'')).toLowerCase(); });
const grid = document.getElementById('grid');
grid.innerHTML = ITEMS.map((it,i)=>`
  <article class="card glass rim reveal" data-i="${i}" data-type="${it.type}" style="--c:${it.color}">
    <div class="card-top"><div class="ico">${icon(it.icon)}</div><span class="tag">${it.tag}</span></div>
    <div class="cbody">
      <span class="ctype"><span class="ct-tag">${it.tag} ·</span>${TYPE_LABEL[it.type]}${isOfficial(it) ? '<span class="verified" title="Official page link added">✓</span>' : ''}</span>
      <h3>${esc(it.name)}</h3>
      <p>${esc(it.desc)}</p>
    </div>
    <div class="links">
      <a class="btn btn-fb" href="${linkFor(it)}" target="_blank" rel="noopener" aria-label="${isOfficial(it) ? 'Open' : 'Search Facebook for'} the ${esc(it.name)} page">${fbIcon}<span class="lbl">${isOfficial(it) ? 'Open page' : 'Find on FB'}</span><span class="go">${icon('ext')}</span></a>
      <button class="btn btn-ghost copy" data-url="${linkFor(it)}" aria-label="Copy link to ${esc(it.name)}">${icon('copy')}</button>
    </div>
  </article>`).join('');
const cards = [...grid.children];
/* floating college badges in the hero */
document.getElementById('orbit').innerHTML = ITEMS.filter(it=>it.type==='dept').map((it,i)=>`
  <button class="cbadge p${i}" style="--c:${it.color};--i:${i}" data-tag="${it.tag}" aria-label="Show ${esc(it.name)}">
    <span class="bob glass"><span class="bi">${icon(it.icon)}</span>${it.tag}</span>
  </button>`).join('');
// tab counts
document.querySelectorAll('.tab').forEach(t=>{ const f=t.dataset.f; t.insertAdjacentHTML('beforeend', `<sup>${f==='all'?ITEMS.length:ITEMS.filter(i=>i.type===f).length}</sup>`); });
hydrateIcons();

/* =====================================================================
   6. COPY & SHARE
   ===================================================================== */
/* ---------- Toast + copy/share ---------- */
const toast = document.getElementById('toast'), toastMsg = document.getElementById('toastMsg');
let tt;
function showToast(msg){ toastMsg.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>toast.classList.remove('show'), 2200); }
async function copy(text){
  try{ await navigator.clipboard.writeText(text); return true; }
  catch{ const t=document.createElement('textarea'); t.value=text; document.body.appendChild(t); t.select(); const ok=document.execCommand('copy'); t.remove(); return ok; }
}
grid.addEventListener('click', async e=>{
  const b = e.target.closest('.copy'); if(!b) return;
  if(await copy(b.dataset.url)){ b.classList.add('done'); b.innerHTML = icon('check'); showToast('Link copied to clipboard');
    setTimeout(()=>{ b.classList.remove('done'); b.innerHTML = icon('copy'); }, 1800); }
});
document.getElementById('shareBtn').addEventListener('click', async ()=>{
  const data = { title:'ClickSPCeans', text:'Find any CSPC official page in one click.', url:location.href };
  if(navigator.share){ try{ await navigator.share(data); }catch{} }
  else if(await copy(location.href)) showToast('Site link copied. Share it with your blockmates!');
});

/* ---------- Count-up (eased) ---------- */
function countUp(el, to, dur=1200){
  const st = performance.now();
  (function f(now){ const p = Math.min(1,(now-st)/dur); el.textContent = Math.round((1-Math.pow(1-p,3))*to); if(p<1) requestAnimationFrame(f); })(st);
}

/* =====================================================================
   7. SEARCH & FILTERS
   ===================================================================== */
/* ---------- Search + filter (with FLIP layout animation) ---------- */
const search = document.getElementById('search'), dirSearch = document.getElementById('dirSearch');
const searchBox = document.getElementById('searchBox'), results = document.getElementById('results');
const empty = document.getElementById('empty'), countEl = document.getElementById('count');
let filter = 'all', query = '', lastShown = -1;

function apply(animate = true){
  const q = query;
  const first = animate && !reduce ? new Map(cards.map(c=>[c, c.classList.contains('hide') ? null : c.getBoundingClientRect()])) : null;
  let shown = 0;
  cards.forEach(c=>{
    const it = ITEMS[c.dataset.i];
    const ok = (filter==='all' || it.type===filter) && (!q || it._s.includes(q));
    c.classList.toggle('hide', !ok);
    c.querySelector('h3').innerHTML = hlText(it.name, q);
    if(ok){ shown++; if(animate) c.classList.add('in'); }
  });
  if(first){
    let n = 0;
    cards.forEach(c=>{
      if(c.classList.contains('hide')) return;
      const f = first.get(c), l = c.getBoundingClientRect();
      if(!f){ c.animate([{opacity:0, transform:'translateY(24px) scale(.94)', filter:'blur(6px)'},{opacity:1, transform:'none', filter:'blur(0)'}], {duration:550, easing:EASE, delay:n++*35, fill:'backwards'}); }
      else { const dx = f.left-l.left, dy = f.top-l.top; if(dx||dy) c.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}], {duration:600, easing:EASE}); }
    });
  }
  empty.classList.toggle('show', shown===0);
  document.getElementById('emptyQ').textContent = q || TYPE_LABEL[filter] || '';
  countEl.innerHTML = `Showing <b>${shown}</b> of ${ITEMS.length}`;
  if(lastShown !== -1 && lastShown !== shown){ const b = countEl.querySelector('b'); b.classList.add('bump'); }
  lastShown = shown;
}

function setQuery(v, from){
  query = v.trim().toLowerCase();
  if(from !== search) search.value = v;
  if(from !== dirSearch) dirSearch.value = v;
  searchBox.classList.toggle('has-q', !!v);
  apply();
}

/* hero dropdown with keyboard navigation */
let active = -1;
function renderResults(){
  const q = query;
  if(!q || document.activeElement !== search){ results.classList.remove('open'); search.setAttribute('aria-expanded','false'); return; }
  const score = it => it.tag.toLowerCase()===q ? 0 : it.name.toLowerCase().startsWith(q) ? 1 : it.name.toLowerCase().includes(q) ? 2 : 3;
  const m = ITEMS.filter(it=>it._s.includes(q)).sort((a,b)=>score(a)-score(b));
  active = m.length ? 0 : -1;
  results.innerHTML = (m.length ? m.slice(0,5).map((it,i)=>`
    <a class="res${i===0?' act':''}" role="option" href="${linkFor(it)}" target="_blank" rel="noopener" style="--c:${it.color};--i:${i}">
      <span class="ri">${icon(it.icon)}</span>
      <span class="rt"><b>${hlText(it.name,q)}</b><small>${it.tag} · ${TYPE_LABEL[it.type]}</small></span>
      <span class="go">${icon('arrow')}</span>
    </a>`).join('') : `<div class="res-none">No matches for “${esc(q)}”</div>`)
    + `<button class="res-all" type="button">See ${m.length ? 'all '+m.length+' result'+(m.length>1?'s':'') : 'the full directory'} ${icon('down')}</button>`
    + `<div class="res-hint"><span><kbd>↑</kbd><kbd>↓</kbd>navigate</span><span><kbd>↵</kbd>open</span><span><kbd>esc</kbd>close</span></div>`;
  results.classList.add('open'); search.setAttribute('aria-expanded','true');
}
const opts = () => [...results.querySelectorAll('.res,.res-all')];
function setActive(i){ const o = opts(); if(!o.length) return; active = (i + o.length) % o.length; o.forEach((el,k)=>el.classList.toggle('act', k===active)); }
const toDir = ()=>{ results.classList.remove('open'); document.getElementById('directory').scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}); };

search.addEventListener('input', ()=>{ setQuery(search.value, search); renderResults(); });
search.addEventListener('focus', renderResults);
search.addEventListener('keydown', e=>{
  if(!results.classList.contains('open')){ if(e.key==='Enter' && query) toDir(); return; }
  if(e.key==='ArrowDown'){ e.preventDefault(); setActive(active+1); }
  else if(e.key==='ArrowUp'){ e.preventDefault(); setActive(active-1); }
  else if(e.key==='Enter'){ e.preventDefault(); const o = opts()[active]; o ? o.click() : toDir(); }
});
results.addEventListener('click', e=>{ if(e.target.closest('.res-all')){ search.blur(); toDir(); } });
document.addEventListener('pointerdown', e=>{ if(!searchBox.contains(e.target)) results.classList.remove('open'); });
document.getElementById('clearSearch').addEventListener('click', ()=>{ setQuery('', null); search.focus(); renderResults(); });
dirSearch.addEventListener('input', ()=>setQuery(dirSearch.value, dirSearch));
document.getElementById('resetBtn').addEventListener('click', ()=>{ setQuery('', null); setFilter('all'); });

const pill = document.getElementById('pill');
function movePill(){
  const a = document.querySelector('.tab.active');
  pill.style.width = a.offsetWidth+'px';
  pill.style.transform = `translate(${a.offsetLeft-5}px,${a.offsetTop-5}px)`;
}
function setFilter(f){
  filter = f;
  document.querySelectorAll('.tab').forEach(t=>{ t.classList.toggle('active', t.dataset.f===f); t.setAttribute('aria-selected', t.dataset.f===f); });
  movePill(); apply();
}
document.querySelectorAll('.chip').forEach(ch=>ch.addEventListener('click',()=>{ setFilter('all'); setQuery(ch.dataset.q, null); toDir(); }));
document.querySelectorAll('.cbadge').forEach(b=>b.addEventListener('click',()=>{ setFilter('all'); setQuery(b.dataset.tag.toLowerCase(), null); toDir(); }));
document.querySelectorAll('[data-filter]').forEach(a=>a.addEventListener('click',()=>{ setQuery('', null); setFilter(a.dataset.filter); }));

/* grid / list view (list by default on phones, choice remembered) */
const viewBtns = [...document.querySelectorAll('.vt')];
function setView(v, anim = true){
  grid.classList.toggle('list', v==='list');
  viewBtns.forEach(b=>{ b.classList.toggle('on', b.dataset.v===v); b.setAttribute('aria-pressed', b.dataset.v===v); });
  try{ localStorage.setItem('cs-view', v); }catch(e){}
  if(anim && !reduce) cards.filter(c=>!c.classList.contains('hide')).forEach((c,i)=>c.animate(
    [{opacity:0, transform:'translateY(16px) scale(.97)'},{opacity:1, transform:'none'}], {duration:450, easing:EASE, delay:i*25, fill:'backwards'}));
}
let savedView = null; try{ savedView = localStorage.getItem('cs-view'); }catch(e){}
setView(savedView || (innerWidth < 640 ? 'list' : 'grid'), false);
viewBtns.forEach(b=>b.addEventListener('click',()=>setView(b.dataset.v)));
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>setFilter(t.dataset.f)));
addEventListener('resize', movePill);
document.addEventListener('keydown', e=>{
  const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if(e.key==='/' && !typing){ e.preventDefault(); scrollTo({top:0,behavior:reduce?'auto':'smooth'}); search.focus({preventScroll:true}); }
  if(e.key==='Escape'){ if(results.classList.contains('open')){ results.classList.remove('open'); } else { setQuery('', null); } document.activeElement.blur(); }
});
apply(false);
(document.fonts ? document.fonts.ready : Promise.resolve()).then(movePill);

/* =====================================================================
   8. FAQ ACCORDION
   ===================================================================== */
/* ---------- Smooth FAQ accordion ---------- */
document.querySelectorAll('details').forEach(d=>{
  const s = d.querySelector('summary'), body = d.querySelector('.ans');
  s.addEventListener('click', e=>{
    if(reduce) return;
    e.preventDefault();
    if(d._anim) d._anim.cancel();
    if(d.open){
      d._anim = body.animate([{height: body.offsetHeight+'px', opacity:1},{height:'0px', opacity:0}], {duration:380, easing:EASE});
      d._anim.onfinish = ()=>{ d.open = false; d._anim = null; };
    } else {
      d.open = true;
      d._anim = body.animate([{height:'0px', opacity:0, transform:'translateY(-6px)'},{height: body.offsetHeight+'px', opacity:1, transform:'none'}], {duration:480, easing:EASE});
      d._anim.onfinish = ()=>{ d._anim = null; };
    }
  });
});

/* =====================================================================
   9. POINTER EFFECTS
   ===================================================================== */
/* ---------- Pointer effects ---------- */
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('pointermove', e=>{
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', x+'px'); card.style.setProperty('--my', y+'px');
    if(fine && !card.closest('.list')){ card.classList.add('tilting'); card.style.transform = `perspective(900px) rotateX(${((y/r.height)-.5)*-8}deg) rotateY(${((x/r.width)-.5)*8}deg) translateY(-4px)`; }
  });
  card.addEventListener('pointerleave', ()=>{ card.classList.remove('tilting'); card.style.transform=''; });
});
const glow = document.getElementById('glow'), cursor = document.getElementById('cursor');
if(fine){
  document.querySelectorAll('.magnetic').forEach(m=>{
    m.addEventListener('pointermove', e=>{
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;
    });
    m.addEventListener('pointerleave', ()=>{ m.style.transform=''; });
  });
  /* nav link scramble on hover */
  document.querySelectorAll('.nav ul a').forEach(a=>a.addEventListener('mouseenter', ()=>scramble(a, a.dataset.t, 380)));

  /* lerped cursor ring + glow + hero parallax, one rAF loop */
  const shapes = [...document.querySelectorAll('.cbadge')];
  let mx = innerWidth/2, my = innerHeight/3, rx = mx, ry = my, gx = mx, gy = my;
  let looping = false;
  const wake = ()=>{ if(!looping){ looping = true; requestAnimationFrame(loop); } };
  addEventListener('pointermove', e=>{ mx = e.clientX; my = e.clientY; cursor.classList.add('on'); wake(); });
  document.addEventListener('pointerleave', ()=>cursor.classList.remove('on'));
  addEventListener('pointerdown', ()=>cursor.classList.add('down'));
  addEventListener('pointerup', ()=>cursor.classList.remove('down'));
  document.addEventListener('pointerover', e=>cursor.classList.toggle('hover', !!e.target.closest('a,button,summary,.chip,input')));
  function loop(){
    rx += (mx-rx)*.2; ry += (my-ry)*.2; gx += (mx-gx)*.08; gy += (my-gy)*.08;
    cursor.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    glow.style.transform = `translate3d(${gx-230}px,${gy-230}px,0)`;
    const dx = gx/innerWidth-.5, dy = gy/innerHeight-.5;
    if(scrollY < innerHeight) shapes.forEach((s,i)=>{ const d=(i+1)*14; s.style.translate = `${dx*d}px ${dy*d}px`; });
    // stop when everything has caught up with the mouse; the next move wakes it again
    if(Math.abs(mx-gx) + Math.abs(my-gy) > .5) requestAnimationFrame(loop); else looping = false;
  }
  wake();
} else { glow.style.display='none'; cursor.remove(); }

/* =====================================================================
   10. SCROLL
   ===================================================================== */
/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const sibs = [...en.target.parentElement.children].filter(x=>x.classList.contains('reveal'));
    en.target.style.transitionDelay = (Math.max(0,sibs.indexOf(en.target)) % 6) * 80 + 'ms';
    en.target.classList.add('in'); io.unobserve(en.target);
    setTimeout(()=>{ en.target.style.transitionDelay=''; }, 1400);
    if(en.target.classList.contains('stats')){
      countUp(document.getElementById('statDept'), ITEMS.filter(i=>i.type==='dept').length);
      countUp(document.getElementById('statOff'), ITEMS.filter(i=>i.type==='office').length);
    }
  });
},{threshold:.12, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ---------- Scroll: nav state, progress, hero parallax, marquee skew ---------- */
const nav = document.getElementById('nav'), prog = document.getElementById('progress'), toTop = document.getElementById('toTop');
const heroInner = document.getElementById('heroInner'), marquee = document.getElementById('marquee'), menu = document.getElementById('menu'), menuBtn = document.getElementById('menuBtn');
const navLinks = [...document.querySelectorAll('.nav ul a')];
const toolbar = document.querySelector('.toolbar'), dirSec = document.getElementById('directory');
const tabbar = document.getElementById('tabbar'), tbItems = [...tabbar.querySelectorAll('[data-sec]')];
const blobLayer = document.querySelector('.blob-layer');
const phoneMQ = matchMedia('(max-width:760px)');
const navTargets = navLinks.map(a=>document.querySelector(a.getAttribute('href')));
const secQuick = document.getElementById('quick'), secHow = document.getElementById('how'), secFaq = document.getElementById('faq'), secComm = document.getElementById('community'), secTeam = document.getElementById('team');
document.getElementById('tbSearch').addEventListener('click', ()=>{
  dirSec.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
  setTimeout(()=>dirSearch.focus({preventScroll:true}), reduce ? 0 : 650);
});
let lastY = scrollY, ticking = false, skewT;
function onScroll(){
  ticking = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight, p = h>0 ? y/h : 0;
  nav.classList.toggle('scrolled', y>40);
  if(!menu.classList.contains('open')) nav.classList.toggle('away', y>lastY && y>420);
  document.body.classList.toggle('nav-away', nav.classList.contains('away'));
  const tr = toolbar.getBoundingClientRect(), dr = dirSec.getBoundingClientRect();
  toolbar.classList.toggle('stuck', !phoneMQ.matches && tr.top < 100 && dr.bottom > tr.height + 140);
  tabbar.classList.toggle('show', y > 160);
  const line = innerHeight*.45;
  let sec = 'top';
  if(secQuick.getBoundingClientRect().top < line) sec = '';
  if(dr.top < line) sec = 'directory';
  if(secHow.getBoundingClientRect().top < line) sec = '';
  if(secFaq.getBoundingClientRect().top < line) sec = 'faq';
  if(secComm.getBoundingClientRect().top < line) sec = 'community';
  if(secTeam.getBoundingClientRect().top < line) sec = '';
  tbItems.forEach(a=>a.classList.toggle('on', a.dataset.sec===sec));
  prog.style.transform = `scaleX(${p})`;
  toTop.classList.toggle('show', y>600); toTop.style.setProperty('--p', p);
  if(!reduce){
    const k = Math.min(1, y/(innerHeight*.9));
    if(k < 1 || lastY < innerHeight){   // hero is off screen after this: stop updating it
      heroInner.style.transform = `translateY(${y*.3}px) scale(${1-k*.08})`;
      heroInner.style.opacity = k>0 ? Math.max(0,1 - k*1.1) : '';
    }
    if(!LITE) blobLayer.style.transform = `translate3d(0,${(-p*10).toFixed(2)}%,0)`;
    const v = Math.max(-6, Math.min(6, (y-lastY)*.25));
    marquee.style.setProperty('--skew', v+'deg');
    clearTimeout(skewT); skewT = setTimeout(()=>marquee.style.setProperty('--skew','0deg'), 120);
  }
  let cur = null;
  navLinks.forEach((a,i)=>{ const s = navTargets[i]; if(s && s.getBoundingClientRect().top < innerHeight*.4) cur=a; });
  navLinks.forEach(a=>a.classList.toggle('active', a===cur));
  lastY = y;
}
addEventListener('scroll', ()=>{ if(!ticking){ ticking = true; requestAnimationFrame(onScroll); } }, {passive:true});
onScroll();
toTop.onclick = ()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
menuBtn.onclick = ()=>{ const o = menu.classList.toggle('open'); menuBtn.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); };
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{ menu.classList.remove('open'); menuBtn.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }));
/* lite mode switch in the footer (remembered on this device) */
/* lite mode switches (nav + footer), remembered on this device */
document.getElementById('liteBtn').textContent = '⚡ Lite mode: ' + (LITE ? 'On' : 'Off');
document.querySelectorAll('[data-lite-toggle]').forEach(b=>{
  b.setAttribute('aria-pressed', LITE);
  const st = b.querySelector('.lt-state'); if(st) st.textContent = LITE ? 'On' : 'Off';
  b.addEventListener('click', ()=>{
    try{ localStorage.setItem('cs-lite', LITE ? '0' : '1'); sessionStorage.setItem('cs-lite-msg', '1'); }catch(e){}
    location.reload();
  });
});
/* after switching, say what changed */
try{
  if(sessionStorage.getItem('cs-lite-msg')){
    sessionStorage.removeItem('cs-lite-msg');
    setTimeout(()=>showToast(LITE ? 'Lite mode on: faster, lighter effects' : 'Lite mode off: full effects'), 600);
  }
}catch(e){}
document.getElementById('replay').onclick = ()=>{ try{ sessionStorage.removeItem('cs-intro'); }catch(e){} scrollTo(0,0); location.reload(); };

/* =====================================================================
   11. COMMUNITY BOARD (Reddit-style)
   Settings, rules and pinned posts come from BOARD in js/data.js.
   DEMO STORAGE: posts, comments and votes are saved in this browser only
   (localStorage key 'cs-board-v1'). To make it shared between everyone,
   swap load()/save() for a database such as Firebase or Supabase.
   ===================================================================== */
(function communityBoard(){
  const feed = document.getElementById('feed');
  if(!feed || typeof BOARD === 'undefined') return;

  /* ---------- storage ---------- */
  const KEY = 'cs-board-v1';
  const ANON = 'Anonymous CSPCean';
  let S = null;
  try{ S = JSON.parse(localStorage.getItem(KEY)); }catch(e){}
  if(!S || !Array.isArray(S.posts)) S = { posts:[], comments:{}, votes:{}, name:'' };
  S.comments = S.comments || {}; S.votes = S.votes || {};
  const save = ()=>{ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ showToast('Could not save: storage is full or blocked'); } };
  const uid = ()=> Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---------- helpers ---------- */
  const FLAIRS = Object.fromEntries(BOARD.flairs.map(f=>[f.id, f]));
  const PINNED = (BOARD.pinned || []).map((p,i)=>({
    id:'pin-'+i, pinned:true, author:p.author || 'ClickSPCeans', title:p.title, body:p.body || '',
    flair:p.flair, created:Date.parse(p.date || '') || Date.now() }));
  const score = id => 1 + (S.votes[id] || 0);
  const hot = p => score(p.id) / Math.pow((Date.now() - p.created)/36e5 + 2, 1.5);
  const textHTML = t => esc(t).replace(/\n/g, '<br>');
  const PHONE = /(\+?63|\b0)9\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/;   // PH mobile numbers
  function ago(t){
    const s = Math.max(0, (Date.now() - t)/1000);
    if(s < 60) return 'just now';
    if(s < 3600) return Math.floor(s/60) + 'm ago';
    if(s < 86400) return Math.floor(s/3600) + 'h ago';
    if(s < 2592000) return Math.floor(s/86400) + 'd ago';
    return new Date(t).toLocaleDateString(undefined, {month:'short', day:'numeric', year:'numeric'});
  }
  const flairTag = id => { const f = FLAIRS[id]; return f ? `<span class="flair" style="--fc:${f.color}">${esc(f.label)}</span>` : ''; };
  const voteHTML = (id, small) => { const v = S.votes[id] || 0; return `
    <div class="vote${small ? ' small' : ''}" data-vid="${id}">
      <button class="vb up${v===1 ? ' on' : ''}" aria-label="Upvote" aria-pressed="${v===1}">${icon('chevup')}</button>
      <b class="score">${score(id)}</b>
      <button class="vb down${v===-1 ? ' on' : ''}" aria-label="Downvote" aria-pressed="${v===-1}">${icon('chevdown')}</button>
    </div>`; };

  /* ---------- render ---------- */
  let sort = 'hot', filter = 'all';
  const open = new Set();
  function postHTML(p){
    const cm = S.comments[p.id] || [];
    const isOpen = open.has(p.id);
    return `<article class="post glass${p.pinned ? ' pinned' : ''}" data-id="${p.id}">
      ${voteHTML(p.id)}
      <div class="pbody">
        <div class="pmeta">${p.pinned ? `<span class="pin">${icon('pin')} Pinned</span>` : ''}${flairTag(p.flair)}
          <span class="${p.mine ? 'you' : ''}">u/${esc(p.author)}${p.mine ? ' (you)' : ''}</span><span>·</span><time>${ago(p.created)}</time></div>
        <h3 class="ptitle">${esc(p.title)}</h3>
        ${p.body ? `<p class="ptext" title="Tap to expand">${textHTML(p.body)}</p>` : ''}
        <div class="pactions">
          <button class="pa act-cm" aria-expanded="${isOpen}">${icon('chat')} ${cm.length} ${cm.length === 1 ? 'Comment' : 'Comments'}</button>
          <button class="pa act-share">${icon('share')} Share</button>
          ${p.mine ? `<button class="pa act-del">${icon('trash')} Delete</button>` : ''}
        </div>
        <div class="comments"${isOpen ? '' : ' hidden'}>
          ${cm.length ? cm.map(c=>`
            <div class="cmt">
              <div class="cmeta"><b>u/${esc(c.author)}</b> · ${ago(c.created)}</div>
              <p>${textHTML(c.body)}</p>
              ${voteHTML(c.id, true)}
            </div>`).join('') : '<p class="cnone">No comments yet. Be the first!</p>'}
          <form class="cform">
            <input class="field" name="c" maxlength="500" placeholder="Add a comment…" aria-label="Add a comment" autocomplete="off">
            <button class="btn bpost" type="submit">Reply</button>
          </form>
        </div>
      </div>
    </article>`;
  }
  function render(){
    const posts = S.posts.filter(p=>filter === 'all' || p.flair === filter);
    posts.sort(sort === 'new' ? (a,b)=>b.created - a.created
             : sort === 'top' ? (a,b)=>score(b.id) - score(a.id) || b.created - a.created
             : (a,b)=>hot(b) - hot(a));
    const list = [...PINNED.filter(p=>filter === 'all' || p.flair === filter), ...posts];
    feed.innerHTML = list.length ? list.map(postHTML).join('')
      : `<div class="board-empty glass">No posts${filter !== 'all' ? ' with this flair' : ''} yet. Start the conversation!<br>
         <button class="btn bpost act-create" type="button">${icon('plus')} Create post</button></div>`;
    document.getElementById('bPosts').textContent = S.posts.length + PINNED.length;
    document.getElementById('bComments').textContent = Object.values(S.comments).reduce((n,a)=>n + a.length, 0);
  }

  /* ---------- sidebar + filters ---------- */
  document.getElementById('bName').textContent = BOARD.name;
  document.getElementById('bTag').textContent = BOARD.tagline;
  document.getElementById('bRules').innerHTML = BOARD.rules.map(r=>`<li>${esc(r)}</li>`).join('');
  const bFlairs = document.getElementById('bFlairs');
  bFlairs.innerHTML = `<button class="fchip on" data-f="all" style="--fc:var(--text)">All</button>`
    + BOARD.flairs.map(f=>`<button class="fchip" data-f="${f.id}" style="--fc:${f.color}">${esc(f.label)}</button>`).join('');
  bFlairs.addEventListener('click', e=>{
    const b = e.target.closest('.fchip'); if(!b) return;
    filter = b.dataset.f;
    bFlairs.querySelectorAll('.fchip').forEach(x=>x.classList.toggle('on', x===b));
    render();
  });
  document.querySelectorAll('.sortbtn').forEach(b=>b.addEventListener('click', ()=>{
    sort = b.dataset.sort;
    document.querySelectorAll('.sortbtn').forEach(x=>x.classList.toggle('on', x===b));
    render();
  }));

  /* ---------- create post ---------- */
  const comp = document.getElementById('composer'), form = document.getElementById('cForm');
  const cName = document.getElementById('cName'), cTitle = document.getElementById('cTitle'), cBody = document.getElementById('cBody');
  const cPost = document.getElementById('cPost'), cMsg = document.getElementById('cMsg'), cCount = document.getElementById('cCount');
  const cFlairs = document.getElementById('cFlairs');
  let newFlair = BOARD.flairs[0].id;
  cFlairs.innerHTML = BOARD.flairs.map(f=>`<button type="button" class="fchip${f.id === newFlair ? ' on' : ''}" role="radio" aria-checked="${f.id === newFlair}" data-f="${f.id}" style="--fc:${f.color}">${esc(f.label)}</button>`).join('');
  cFlairs.addEventListener('click', e=>{
    const b = e.target.closest('.fchip'); if(!b) return;
    newFlair = b.dataset.f;
    cFlairs.querySelectorAll('.fchip').forEach(x=>{ x.classList.toggle('on', x===b); x.setAttribute('aria-checked', x===b); });
  });
  cName.value = S.name || '';
  const openComposer = ()=>{
    comp.classList.add('open');
    comp.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'center'});
    setTimeout(()=>cTitle.focus({preventScroll:true}), reduce ? 0 : 350);
  };
  const closeComposer = ()=>{ comp.classList.remove('open'); cMsg.textContent = ''; };
  document.getElementById('cOpen').addEventListener('click', openComposer);
  document.getElementById('bCreate').addEventListener('click', openComposer);
  document.getElementById('cCancel').addEventListener('click', closeComposer);
  cTitle.addEventListener('input', ()=>{
    cCount.textContent = cTitle.value.length + '/120';
    cPost.disabled = cTitle.value.trim().length < 3;
  });
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const title = cTitle.value.trim(), body = cBody.value.trim(), name = cName.value.trim().slice(0, 24);
    if(title.length < 3){ cMsg.textContent = 'Give your post a title (at least 3 characters).'; return; }
    if(PHONE.test(title + ' ' + body)){ cMsg.textContent = 'Please remove the phone number. Never post personal info.'; return; }
    const p = { id:uid(), title, body, flair:newFlair, author:name || ANON, created:Date.now(), mine:true };
    S.posts.push(p); S.name = name; save();
    form.reset(); cName.value = name; cCount.textContent = '0/120'; cPost.disabled = true;
    closeComposer();
    sort = 'new'; filter = 'all';
    document.querySelectorAll('.sortbtn').forEach(x=>x.classList.toggle('on', x.dataset.sort === 'new'));
    bFlairs.querySelectorAll('.fchip').forEach(x=>x.classList.toggle('on', x.dataset.f === 'all'));
    render();
    const el = feed.querySelector(`[data-id="${p.id}"]`);
    if(el && !reduce) el.animate([{opacity:0, transform:'translateY(-14px) scale(.98)'},{opacity:1, transform:'none'}], {duration:500, easing:EASE});
    showToast('Posted to ' + BOARD.name);
  });

  /* ---------- votes, comments, share, delete ---------- */
  feed.addEventListener('click', async e=>{
    const t = e.target;
    const vb = t.closest('.vb');
    if(vb){
      const box = vb.closest('.vote'), id = box.dataset.vid, dir = vb.classList.contains('up') ? 1 : -1;
      S.votes[id] = (S.votes[id] || 0) === dir ? 0 : dir; save();
      const v = S.votes[id];
      box.querySelector('.up').classList.toggle('on', v === 1);   box.querySelector('.up').setAttribute('aria-pressed', v === 1);
      box.querySelector('.down').classList.toggle('on', v === -1); box.querySelector('.down').setAttribute('aria-pressed', v === -1);
      const sc = box.querySelector('.score'); sc.textContent = score(id);
      sc.classList.remove('bump'); void sc.offsetWidth; sc.classList.add('bump');
      return;
    }
    if(t.closest('.act-create')) return openComposer();
    const post = t.closest('.post'); if(!post) return;
    const id = post.dataset.id;
    if(t.closest('.act-cm')){
      const box = post.querySelector('.comments'), show = box.hidden;
      box.hidden = !show; show ? open.add(id) : open.delete(id);
      t.closest('.act-cm').setAttribute('aria-expanded', show);
      if(show) box.querySelector('input').focus({preventScroll:true});
    } else if(t.closest('.act-share')){
      if(await copy(location.href.split('#')[0] + '#community')) showToast('Board link copied. Share it with your blockmates!');
    } else if(t.closest('.act-del')){
      if(!confirm('Delete this post? This can\'t be undone.')) return;
      S.posts = S.posts.filter(p=>p.id !== id);
      (S.comments[id] || []).forEach(c=>delete S.votes[c.id]);
      delete S.comments[id]; delete S.votes[id]; open.delete(id); save();
      const done = ()=>render();
      if(reduce) done(); else post.animate([{opacity:1},{opacity:0, transform:'scale(.97)'}], {duration:250}).onfinish = done;
      showToast('Post deleted');
    } else if(t.closest('.ptext')){
      t.closest('.ptext').classList.toggle('full');
    }
  });
  feed.addEventListener('submit', e=>{
    const f = e.target.closest('.cform'); if(!f) return;
    e.preventDefault();
    const input = f.querySelector('input'), body = input.value.trim(), id = f.closest('.post').dataset.id;
    if(!body) return;
    if(PHONE.test(body)){ showToast('Please remove the phone number. Never post personal info.'); return; }
    (S.comments[id] = S.comments[id] || []).push({ id:uid(), author:S.name || ANON, body, created:Date.now() });
    save(); open.add(id); render();
    const box = feed.querySelector(`[data-id="${id}"] .comments`);
    if(box){ const last = box.querySelectorAll('.cmt'); const c = last[last.length-1]; if(c && !reduce) c.animate([{opacity:0, transform:'translateX(-8px)'},{opacity:1, transform:'none'}], {duration:400, easing:EASE}); box.querySelector('input').focus({preventScroll:true}); }
  });

  render();
  setInterval(()=>{ if(!document.hidden && !feed.contains(document.activeElement)) render(); }, 60000);   // keep "5m ago" fresh
})();

/* =====================================================================
   12. THE TEAM. Names, roles and photos come from TEAM in js/data.js
   ===================================================================== */
(function teamSection(){
  const grid = document.getElementById('teamGrid');
  if(!grid || typeof TEAM === 'undefined') return;
  document.getElementById('teamName').textContent = TEAM.name;
  document.getElementById('teamMeta').textContent = `${TEAM.members.length} members · ${TEAM.subject} · ${TEAM.section}`;
  document.getElementById('teamLead').textContent = `Designed, built and tested by Team ${TEAM.name} as a project for ${TEAM.subject}.`;

  grid.innerHTML = TEAM.members.map((m, i)=>{
    const n = String(i + 1).padStart(2, '0');
    return `
    <article class="member reveal" tabindex="0" style="--c:${esc(m.color)};--i:${i}" aria-label="${esc(m.name)}, ${esc(m.roles.join(' and '))}">
      <div class="m-stage">
        <div class="m-bg"><span class="m-grid"></span><span class="m-num" aria-hidden="true">${n}</span><span class="m-ring"></span></div>
        <span class="m-initials" aria-hidden="true">${esc(m.name.split(/\s+/).filter(w=>/^[A-Za-z]/.test(w) && !/\.$/.test(w)).map(w=>w[0]).filter((_,k,a)=>k===0||k===a.length-1).join(''))}</span>
        <div class="m-photo-wrap"><img class="m-photo" src="${esc(m.photo)}" alt="Photo of ${esc(m.name)}" width="720" height="640" loading="lazy" decoding="async"></div>
        <div class="m-fx" aria-hidden="true"><span class="m-scan"></span>
          <span class="m-corner a"></span><span class="m-corner b"></span><span class="m-corner c"></span><span class="m-corner d"></span></div>
      </div>
      <div class="m-info">
        <span class="m-id">${esc(TEAM.name)}<i>//</i>Member ${n}</span>
        <h3 class="m-name">${esc(m.name)}</h3>
        <div class="m-roles">${m.roles.map(r=>`<span>${esc(r)}</span>`).join('')}</div>
        <div class="m-foot"><span>${esc(m.course)}</span><span class="m-code" aria-hidden="true"></span></div>
      </div>
    </article>`;
  }).join('');

  // if a photo file is missing, show the member's initials instead of a broken image
  grid.querySelectorAll('.m-photo').forEach(img=>{
    const fail = ()=>{ img.closest('.member').classList.add('noimg');
      console.warn('Team photo not found: "' + img.getAttribute('src') + '". Check that the file is in the images/team/ folder with exactly this name.'); };
    img.addEventListener('error', fail);
    if(img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
  });

  // reveal on scroll (the observer from section 10 was set up before these cards existed)
  grid.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // gentle 3D tilt on mouse devices
  if(fine && !LITE) grid.querySelectorAll('.member').forEach(card=>{
    card.addEventListener('pointermove', e=>{
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
      card.classList.add('tilting');
      card.style.transform = `perspective(900px) rotateX(${y * -7}deg) rotateY(${x * 9}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', ()=>{ card.classList.remove('tilting'); card.style.transform = ''; });
  });
})();
