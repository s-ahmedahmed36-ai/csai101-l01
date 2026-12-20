<script>
/* ============ video mode + narration ============ */
(function(){
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  let CUES = {};
  const TRACK = document.documentElement.getAttribute('data-vtrack') || 'ar';
  const A = $('#vxAudio');

  const VX = { i:0, beats:[], steps:[], dur:0, t:0, playing:false, silent:true,
               cues:null, capIdx:-1, lastBeat:-1, lastUpto:-1, raf:0, last:0, totalDur:0, prevDur:0 };

  const chars = el => (el.textContent || '').trim().length;
  const estDur = id => {
    const lines = NARRATION[id] || [];
    const n = lines.join(' ').length;
    return Math.max(14, n / 12.5);
  };

  function beatsOf(id){
    const art = document.getElementById(id);
    if(!art) return [];
    const beats = []; let cur = null;
    [...art.children].forEach(el => {
      if(el.classList.contains('sec-head')) return;
      if(el.tagName === 'H4'){ cur = { head: el, items: [] }; beats.push(cur); return; }
      if(!cur){ cur = { head: null, items: [] }; beats.push(cur); }
      cur.items.push(el);
    });
    return beats.filter(b => b.head || b.items.length);
  }

  function buildSteps(beats, secId){
    const steps = [];
    beats.forEach((b, bi) => {
      if(!b.items.length){ steps.push({ b: bi, ii: -1, w: 60 }); return; }
      b.items.forEach((it, ii) => steps.push({ b: bi, ii, w: Math.max(45, chars(it)) }));
    });
    if(QUESTIONS.some(q => q.s === secId)) steps.push({ quiz: true, b: -1, ii: -1, w: 190 });
    return steps;
  }

  function renderQuiz(secId){
    const st = $('#vxBody');
    const qs = QUESTIONS.filter(q => q.s === secId);
    if(!qs.length) return;
    const q = qs[0];
    const opts = q.o.map((o, i) => {
      const parts = String(o).split('|');
      return { ar: parts[0], en: parts[1] || '', ok: i === q.a };
    });
    st.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'vx-quiz';
    box.innerHTML = '<div class="vx-qtag">اختبر نفسك · slide ' + q.slide + '</div>' +
      '<p class="vx-q">' + q.ar + '</p>' +
      '<div class="vx-opts">' + opts.map((o, i) =>
        '<div class="vx-opt" style="animation-delay:' + (0.15 + i * 0.16).toFixed(2) + 's">' +
        '<b>' + 'ABCD'[i] + '</b><span>' + o.ar + '</span></div>').join('') + '</div>';
    st.appendChild(box);
    $('#vxHead').classList.add('small');
    VX.lastBeat = -3; VX.lastUpto = -3;
    setTimeout(() => {
      const els = [...box.querySelectorAll('.vx-opt')];
      opts.forEach((o, i) => { if(o.ok && els[i]) els[i].classList.add('right'); });
    }, 1500);
  }

  function typeInto(pre){
    const text = pre.textContent;
    pre.textContent = '';
    let i = 0;
    const step = () => {
      pre.textContent += text.slice(i, i + 2); i += 2;
      if(i < text.length) setTimeout(step, 26);
    };
    step();
  }

  function stepEl(it){
    const d = document.createElement('div');
    d.className = 'vx-step';
    d.appendChild(it.cloneNode(true));
    return d;
  }

  function renderStep(bi, ii){
    const st = $('#vxBody');
    const b = VX.beats[bi];
    if(!b) return;
    const sameBeat = bi === VX.lastBeat && st.querySelector('.vx-beat');
    if(sameBeat){
      // same heading: let the new point fade in under the ones already read
      const wrap = st.querySelector('.vx-beat');
      const items = ii < 0 ? [] : (ii >= 0 && VX.lastUpto >= 0 && ii > VX.lastUpto ? b.items.slice(VX.lastUpto + 1, ii + 1) : [b.items[ii]]);
      items.forEach(it => {
        const d = stepEl(it);
        wrap.appendChild(d);
        requestAnimationFrame(() => d.classList.add('on'));
        d.querySelectorAll('pre').forEach(typeInto);
      });
      // keep the stage inside the frame: drop the oldest point when it overflows
      let guard = 0;
      while(wrap.scrollHeight > st.clientHeight - 10 && wrap.children.length > 2 && guard++ < 8){
        const first = wrap.querySelector('.vx-step');
        if(!first) break;
        wrap.removeChild(first);
      }
      VX.lastUpto = ii;
      return;
    }
    // new heading: fade the stage out, swap, fade back in
    st.classList.add('vx-out');
    setTimeout(() => {
      st.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'vx-beat';
      if(b.head){
        const h = document.createElement('div');
        h.className = 'vx-h';
        const raw = b.head.textContent.trim(), bits = raw.split(/\s*·\s*/);
        h.innerHTML = '<span class="h-ar">' + bits[0] + '</span>' + (bits[1] ? '<span class="h-en">' + bits.slice(1).join(' · ') + '</span>' : '');
        wrap.appendChild(h);
      }
      const items = ii < 0 ? b.items : [b.items[ii]];
      items.forEach(it => {
        const d = stepEl(it);
        wrap.appendChild(d);
        requestAnimationFrame(() => d.classList.add('on'));
        d.querySelectorAll('pre').forEach(typeInto);
      });
      st.appendChild(wrap);
      st.classList.remove('vx-out');
      VX.lastBeat = bi; VX.lastUpto = ii;
    }, 520);
    $('#vxHead').classList.add('small');
  }

  function renderSecHead(s){
    const head = $('#vxHead');
    head.classList.remove('small');
    head.innerHTML = '<div class="vx-sec"><span class="n">' + s.n + '</span><span><b>' + s.ar + '</b><i class="en">' + s.en + '</i></span></div>';
    $('#vxBody').innerHTML = '';
  }

  function startSection(i){
    VX.i = i;
    const s = SECTIONS[i];
    if(!s) return finish();
    $('#vxCount').textContent = (i + 1) + ' / ' + SECTIONS.length;
    VX.beats = beatsOf(s.id);
    VX.steps = buildSteps(VX.beats, s.id);
    VX.capIdx = -1; VX.lastBeat = -1; VX.lastUpto = -1;
    VX.baseCues = (CUES[s.id] && CUES[s.id].cues) || null;
    VX.cues = VX.baseCues;
    VX.dur = (CUES[s.id] && CUES[s.id].dur) || estDur(s.id);
    VX.t = 0;
    renderSecHead(s);
    $('#vxCapAr').textContent = ''; $('#vxCapEn').textContent = '';
    $('#vxCapBar').style.width = '0%';

    A.pause();
    A.src = 'audio/' + TRACK + '/' + s.id + '.mp3';
    VX.silent = false;
    A.onloadedmetadata = () => {
      if(!isFinite(A.duration) || A.duration <= 0) return;
      const base = (CUES[s.id] && CUES[s.id].dur) || VX.dur;
      const k = A.duration / base;
      if(VX.baseCues && Math.abs(1 - k) > 0.08){
        VX.cues = VX.baseCues.map(c => ({ ar: c.ar, en: c.en, t0: c.t0 * k, t1: c.t1 * k }));
      }
      VX.dur = A.duration;
    };
    const p = A.play();
    if(p && p.catch) p.catch(() => { VX.silent = true; });
    VX.playing = true;
    $('#vxPlay').textContent = '❚❚';
    cancelAnimationFrame(VX.raf);
    VX.last = performance.now();
    VX.raf = requestAnimationFrame(tick);
  }

  function tick(){
    if(!VX.playing) return;
    const now = performance.now();
    if(VX.silent){
      VX.t += (now - VX.last) / 1000;
      if(VX.t >= VX.dur) return nextSection();
    } else {
      if(A.ended) return nextSection();
      VX.t = A.currentTime;
    }
    VX.last = now;
    paint();
    VX.raf = requestAnimationFrame(tick);
  }

  function paint(){
    const t = VX.t, d = VX.dur;
    const total = VX.steps.reduce((a, s) => a + s.w, 0) || 1;
    let acc = 0, active = VX.steps.length - 1;
    for(let k = 0; k < VX.steps.length; k++){
      const st = VX.steps[k];
      if(t / d <= (acc + st.w) / total){ active = k; break; }
      acc += st.w;
    }
    if(t < Math.min(2.4, d * 0.14)){
      if(VX.lastBeat !== -2){ renderSecHead(SECTIONS[VX.i]); VX.lastBeat = -2; VX.lastUpto = -2; }
    } else {
      const cur = VX.steps[active] || { b: 0, ii: -1 };
      if(cur.quiz){ if(VX.lastBeat !== -3) renderQuiz(SECTIONS[VX.i].id); }
      else if(cur.b !== VX.lastBeat || cur.ii !== VX.lastUpto) renderStep(cur.b, cur.ii);
    }
    if(VX.cues){
      let ci = -1;
      for(let k = 0; k < VX.cues.length; k++){ if(t >= VX.cues[k].t0) ci = k; }
      if(ci !== VX.capIdx){
        VX.capIdx = ci;
        const c = VX.cues[ci];
        $('#vxCapAr').innerHTML = c ? c.ar.replace(/([A-Za-z][A-Za-z0-9_.()]*)/g, '<b class="vx-kw">$1</b>') : '';
        $('#vxCapEn').textContent = c ? (c.en || '') : '';
      }
      const c = VX.cues[VX.capIdx];
      if(c && c.t1 > c.t0){
        const p = Math.max(0, Math.min(1, (t - c.t0) / (c.t1 - c.t0)));
        $('#vxCapBar').style.width = (p * 100).toFixed(1) + '%';
      }
    }
    $('#vxProg').style.width = ((((VX.prevDur || 0) + Math.min(t, d)) / (VX.totalDur || 1)) * 100).toFixed(2) + '%';
  }

  let CHANGING = false;
  function nextSection(){
    if(CHANGING) return;
    VX.prevDur = (VX.prevDur || 0) + VX.dur;
    if(VX.i + 1 >= SECTIONS.length) return finish();
    CHANGING = true;
    VX.playing = false;
    cancelAnimationFrame(VX.raf);
    $('#vxBody').classList.add('vx-out');
    setTimeout(() => {
      CHANGING = false;
      $('#vxBody').classList.remove('vx-out');
      startSection(VX.i + 1);
    }, 1500);
  }
  function prevSection(){
    VX.prevDur = Math.max(0, (VX.prevDur || 0) - (VX.dur || 0));
    startSection(Math.max(0, VX.i - 1));
  }
  function finish(){
    VX.playing = false; cancelAnimationFrame(VX.raf); A.pause();
    $('#vxBody').innerHTML = '<div class="vx-end"><b>CSAI 101 · Lecture 01 · First Program</b><span>Ahmed Gamaa</span></div>';
    $('#vxProg').style.width = '100%';
    $('#vxCapAr').textContent = ''; $('#vxCapEn').textContent = '';
  }

  function open(from){
    VX.prevDur = 0;
    VX.totalDur = SECTIONS.reduce((a, s) => a + ((CUES[s.id] && CUES[s.id].dur) || estDur(s.id)), 0);
    const el = $('#vx'); el.hidden = false; el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('vxing');
    if(!from) return showTitle();
    startSection(from || 0);
  }

  window.__vxGo = () => startSection(0);
  function showTitle(){
    VX.playing = false;
    $('#vxCount').textContent = '';
    $('#vxCapAr').textContent = ''; $('#vxCapEn').textContent = '';
    $('#vxHead').innerHTML = '';
    $('#vxBody').innerHTML =
      '<div class="vx-title">' +
        '<figure class="cover-photo portrait"><img src="assets/portrait.jpg" alt="Ahmed Gamaa" width="1200" height="1500">' +
        '<span class="tone" aria-hidden="true"></span><span class="vignette" aria-hidden="true"></span>' +
        '<figcaption class="cover-cap"><b>Ahmed Gamaa</b><span>CSAI 101 &middot; Zewail City</span></figcaption></figure>' +
      '</div>';
    setTimeout(() => { if(!document.querySelector('#vx').hidden) startSection(0); }, 4000);
  }
  function close(){
    VX.playing = false; cancelAnimationFrame(VX.raf); A.pause();
    const el = $('#vx'); el.hidden = true; el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('vxing');
    if(document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }

  function toggle(){
    VX.playing = !VX.playing;
    $('#vxPlay').textContent = VX.playing ? '❚❚' : '▶';
    if(VX.playing){
      VX.last = performance.now();
      if(!VX.silent) A.play().catch(() => { VX.silent = true; });
      VX.raf = requestAnimationFrame(tick);
    } else {
      if(!VX.silent) A.pause();
      cancelAnimationFrame(VX.raf);
    }
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-vx]'); if(!b) return;
    const k = b.dataset.vx;
    if(k === 'play') toggle();
    if(k === 'next') nextSection();
    if(k === 'prev') prevSection();
    if(k === 'fs'){
      const el = $('#vx');
      if(document.fullscreenElement) document.exitFullscreen();
      else if(el.requestFullscreen) el.requestFullscreen();
    }
    if(k === 'close') close();
  });

  let ctlTimer = 0;
  document.addEventListener('mousemove', () => {
    const el = $('#vx'); if(!el || el.hidden) return;
    el.classList.add('ctl-on');
    clearTimeout(ctlTimer);
    ctlTimer = setTimeout(() => el.classList.remove('ctl-on'), 2200);
  });
  document.addEventListener('keydown', e => {
    if($('#vx').hidden) return;
    if(e.code === 'Space'){ e.preventDefault(); toggle(); }
    if(e.code === 'ArrowLeft') nextSection();
    if(e.code === 'ArrowRight') prevSection();
    if(e.key === 'Escape') close();
    if(e.key === 'f' || e.key === 'F'){
      const el = $('#vx');
      if(document.fullscreenElement) document.exitFullscreen();
      else if(el.requestFullscreen) el.requestFullscreen();
    }
  });

  const heroBtn = $('#heroVideo');
  if(heroBtn) heroBtn.addEventListener('click', () => open(0));
  if(/[?&]render=1/.test(location.search)){ setTimeout(() => open(0), 300); }
  const startBtn = $('#vxStart');
  if(startBtn) startBtn.addEventListener('click', () => {
    const sel = $('#vxFrom');
    open(sel ? (parseInt(sel.value, 10) || 0) : 0);
  });


  document.addEventListener('click', e => {
    const b = e.target.closest('.sc-copy'); if(!b) return;
    const txt = (NARRATION[b.dataset.sec] || []).join('\n');
    navigator.clipboard.writeText(txt).then(() => {
      const old = b.textContent; b.textContent = 'اتنسخ';
      setTimeout(() => { b.textContent = old; }, 1400);
    }).catch(() => {});
  });

  const sel = $('#vxFrom');
  if(sel) sel.innerHTML = SECTIONS.map((s, i) => '<option value="' + i + '">' + s.n + ' — ' + s.ar + '</option>').join('');

  fetch('audio/' + TRACK + '/cues.json').then(r => r.ok ? r.json() : {}).then(j => {
    CUES = j || {};
    VX.totalDur = SECTIONS.reduce((a, s) => a + ((CUES[s.id] && CUES[s.id].dur) || estDur(s.id)), 0);
  }).catch(() => {});

  window.VXMODE = { open, close };
})();
</script>
