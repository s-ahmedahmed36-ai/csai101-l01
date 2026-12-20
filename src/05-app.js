<script>
/* ============ data join ============ */
const QBY = {}; QUESTIONS.forEach(q=>QBY[q.id]=q);
const SECBY = {}; SECTIONS.forEach(s=>SECBY[s.id]=s);
const TYPE_LABEL = {recall:'recall', trace:'trace', error:'spot the error', arith:'arithmetic', combined:'combined'};
const TYPE_AR = {recall:'استرجاع', trace:'تتبّع', error:'اكتشف الغلط', arith:'حساب', combined:'مركّب'};

/* ============ tiny helpers ============ */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ARD='٠١٢٣٤٥٦٧٨٩';
const arn = n => String(n).replace(/[0-9]/g, d => ARD[+d]);
const splitBi = s => { const i = String(s).indexOf('|'); return i<0 ? [String(s),''] : [String(s).slice(0,i), String(s).slice(i+1)]; };
const shuffle = a => { for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };

/* ============ storage ============ */
const KEY='csai101.v1';
const DEF={answers:{},sessions:[],theme:'auto'};
function load(){ try{ const r=JSON.parse(localStorage.getItem(KEY)||'{}'); return Object.assign({},DEF,r,{answers:r.answers||{},sessions:r.sessions||[]}); }catch(e){ return Object.assign({},DEF); } }
function save(st){ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){} }
let STORE = load();

/* ============ theme ============ */
function applyTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  STORE.theme=t; save(STORE);
  const b=$('#themeBtn'); if(b) b.textContent = t==='dark' ? '☀' : (t==='light' ? '◑' : '◐');
}
$('#themeBtn').addEventListener('click',()=>{
  const order=['auto','light','dark'];
  applyTheme(order[(order.indexOf(STORE.theme||'auto')+1)%3]);
});

/* ============ views ============ */
function show(view, push){
  $$('.view').forEach(v=>v.classList.toggle('on', v.id==='view-'+view));
  $$('.tab').forEach(t=>t.setAttribute('aria-selected', String(t.dataset.view===view)));
  if(push && location.hash!=='#'+view) history.replaceState(null,'','#'+view);
  window.scrollTo({top:0,behavior:'instant'});
}
$$('.tab').forEach(t=>t.addEventListener('click',()=>{ show(t.dataset.view,true); if(t.dataset.view==='progress') renderProgress(); if(t.dataset.view==='glossary') renderGlossary(); }));
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.goto,true)));
$('#printBtn').addEventListener('click',()=>window.print());

/* ============ code highlight ============ */
const KW = /\b(import|from|while|for|in|if|elif|else|True|False|None|not|and|or|def|return|break|continue)\b/;
function highlight(el){
  const raw = el.textContent;
  let out = esc(raw);
  out = out.replace(/(#[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")|\b(\d+(?:\.\d+)?)\b|\b(import|from|while|for|in|if|elif|else|True|False|None|not|and|or|def|return)\b|\b(print|input|int|float|str|type)\b|(\bmath\.\w+)/g,
    (m,com,str,num,kw,fn,mathf)=>{
      if(com) return '<span class="c">'+com+'</span>';
      if(str) return '<span class="s">'+str+'</span>';
      if(num) return '<span class="n">'+num+'</span>';
      if(kw) return '<span class="k">'+kw+'</span>';
      if(fn) return '<span class="f">'+fn+'</span>';
      if(mathf) return '<span class="f">'+mathf+'</span>';
      return m;
    });
  el.innerHTML = out;
}

/* ============ side nav active ============ */
function navInit(){
  const links = $$('#sideNav a');
  const map = {};
  links.forEach(a=>{ const el=document.querySelector(a.getAttribute('href')); if(el) map[el.id]=a; });
  const io = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ links.forEach(l=>l.classList.remove('active')); const a=map[e.target.id]; if(a) a.classList.add('active'); } });
  },{rootMargin:'-120px 0px -70% 0px'});
  Object.keys(map).forEach(id=>io.observe(document.getElementById(id)));
}

/* ============ quiz engine ============ */
let S = null; // session

function poolFor(mode, sec, len){
  if(mode==='section'){ return QUESTIONS.filter(q=>q.s===sec); }
  if(mode==='wrong'){ return QUESTIONS.filter(q=>{ const a=STORE.answers[q.id]; return a && a.last==='w'; }); }
  if(mode==='full'){ return QUESTIONS.slice(); }
  return QUESTIONS.slice();
}

function buildSession(mode, sec, len){
  let pool = poolFor(mode, sec, len);
  if(!pool.length){ alert('القسم ده ملخّص للمحاضرة ومفيش عليه أسئلة. اختار قسم من الأقسام اللي عليها أسئلة.'); return; }
  if(mode==='wrong'){ shuffle(pool); pool = pool.slice(0,20); }
  else if(mode==='full'){ shuffle(pool); }
  else { shuffle(pool); pool = pool.slice(0, len||25); }
  S = {
    mode, sec,
    items: pool.map(q=>({q, opts: shuffle(q.o.map(t=>{const [ar,en]=splitBi(t); return {ar,en,ok:false};})).map(o=>o)})),
    i:0, results: [], answered: false, chosen: null
  };
  // mark correct option by index in original array BEFORE shuffle:
  S.items.forEach((it,k)=>{
    const q = it.q;
    // rebuild with correctness preserved
    const raw = q.o.map((t,idx)=>{ const [ar,en]=splitBi(t); return {ar,en,ok: idx===q.a}; });
    it.opts = shuffle(raw);
  });
  $('#quizHome').style.display='none';
  $('#quizDone').style.display='none';
  $('#quizRun').style.display='block';
  renderQ();
}

function renderQ(){
  const it = S.items[S.i], q = it.q;
  $('#qProg').textContent = (S.i+1)+' / '+S.items.length;
  $('#qType').textContent = TYPE_AR[q.t]||q.t;
  $('#qSlide').textContent = 'slide '+q.slide;
  $('#qSec').textContent = (SECBY[q.s]? (SECBY[q.s].n+'. '+SECBY[q.s].ar) : q.s);
  $('#qBar').style.width = (S.i/S.items.length*100)+'%';
  $('#qText').innerHTML = q.ar;
  $('#qEn').textContent = q.en;
  const cw = $('#qCodeWrap');
  if(q.code){ cw.innerHTML = '<div class="code"><div class="code-bar"><span class="dot"></span><span class="name">python</span></div><pre><code></code></pre></div>'; const c=cw.querySelector('code'); c.textContent=q.code; highlight(c); }
  else cw.innerHTML='';
  const box = $('#qOpts'); box.innerHTML='';
  const letters=['A','B','C','D','E'];
  it.opts.forEach((o,idx)=>{
    const b=document.createElement('button');
    b.className='opt'; b.type='button';
    const enLine = (o.en && o.en!==o.ar) ? '<span class="en2">'+esc(o.en)+'</span>' : '';
    b.innerHTML = '<span class="letter">'+letters[idx]+'</span><span class="txt">'+esc(o.ar)+enLine+'</span>';
    b.addEventListener('click',()=>answer(idx));
    box.appendChild(b);
  });
  $('#qVerdict').innerHTML='';
  $('#qNext').disabled = true;
  $('#qNext').textContent = (S.i===S.items.length-1) ? 'خلاص، صحّح' : 'التالي';
  const right = S.results.filter(r=>r.ok).length, wrong = S.results.filter(r=>!r.ok).length;
  $('#qScore').textContent = right+' ✓ / '+wrong+' ✗';
  S.answered=false;
}

function answer(idx){
  if(S.answered) return;
  S.answered=true;
  const it=S.items[S.i], q=it.q;
  const ok = it.opts[idx].ok;
  S.chosen = idx;
  const btns = $$('#qOpts .opt');
  btns.forEach((b,k)=>{
    b.classList.add('locked');
    if(it.opts[k].ok) b.classList.add('correct');
    else if(k===idx) b.classList.add('wrong');
  });
  const [whyAr, whyEn] = splitBi(q.why);
  const v = $('#qVerdict');
  v.innerHTML = '<div class="verdict '+(ok?'ok':'no')+'">'+
    '<div class="vt">'+(ok?'صح ✓':'مش صح ✗')+'</div>'+
    '<div class="bi"><p class="ar">'+whyAr+'</p>'+(whyEn?'<p class="en">'+esc(whyEn)+'</p>':'')+'</div>'+
    '<div class="meta-row" style="margin-top:8px"><span class="pill t-slide">slide '+q.slide+'</span></div>'+
    '</div>';
  S.results.push({id:q.id, ok, chosen:idx, correct:it.opts.findIndex(o=>o.ok)});
  // persist per-question
  const a = STORE.answers[q.id] || {n:0,right:0,wrong:0};
  a.n++; a.last = ok?'r':'w'; if(ok) a.right++; else a.wrong++;
  a.ts = Date.now();
  STORE.answers[q.id]=a; save(STORE);
  const right = S.results.filter(r=>r.ok).length, wrong = S.results.filter(r=>!r.ok).length;
  $('#qScore').textContent = right+' ✓ / '+wrong+' ✗';
  $('#qNext').disabled=false;
}

$('#qNext').addEventListener('click',()=>{
  if(S.i < S.items.length-1){ S.i++; renderQ(); window.scrollTo({top:0,behavior:'instant'}); }
  else finish();
});
$('#quitBtn').addEventListener('click',()=>{ if(confirm('تخرج من الجلسة؟ الإجابات اللي جاوبتها اتحفظت.')) { S=null; $('#quizRun').style.display='none'; $('#quizHome').style.display='block'; } });

function finish(){
  const total=S.results.length, right=S.results.filter(r=>r.ok).length;
  const pct = total? Math.round(right/total*100) : 0;
  const bySec={};
  S.results.forEach(r=>{ const q=QBY[r.id]; const s=q.s; bySec[s]=bySec[s]||{n:0,r:0}; bySec[s].n++; if(r.ok) bySec[s].r++; });
  STORE.sessions.unshift({ts:Date.now(), mode:S.mode, sec:S.sec||null, total, right, bySec});
  STORE.sessions = STORE.sessions.slice(0,30);
  save(STORE);
  renderResults(total,right,pct,bySec);
}

function renderResults(total,right,pct,bySec){
  $('#quizRun').style.display='none';
  $('#quizDone').style.display='block';
  $('#donut').style.setProperty('--p', pct);
  $('#scorePct').textContent = pct+'%';
  $('#scoreFrac').textContent = right+' / '+total;
  const line = pct>=90?'ممتاز — جاهز':(pct>=75?'كويس، محتاج مراجعة سريعة':(pct>=50?'محتاج تشتغل على الأقسام الضعيفة':'لسه بدري — ابدأ من المحاضرة'));
  $('#verdictLine').textContent = line;
  const weakest = Object.keys(bySec).sort((a,b)=>(bySec[a].r/bySec[a].n)-(bySec[b].r/bySec[b].n))[0];
  $('#verdictSub').textContent = total? ('أضعف قسم في الجلسة: '+(SECBY[weakest]?SECBY[weakest].ar:weakest)) : '';
  const brk=$('#brk'); brk.innerHTML='';
  Object.keys(bySec).forEach(s=>{
    const d=bySec[s], p=Math.round(d.r/d.n*100);
    const row=document.createElement('div');
    row.className='brk-row'+(p<60?' weak':'');
    row.innerHTML='<span class="nm">'+(SECBY[s]?SECBY[s].n+'. '+SECBY[s].ar:s)+'</span><span class="pc">'+d.r+'/'+d.n+' · '+p+'%</span><span class="bar"><i style="width:'+p+'%"></i></span>';
    brk.appendChild(row);
  });
  const wrongs = S.results.filter(r=>!r.ok);
  $('#wrongCount').textContent = arn(wrongs.length);
  const list=$('#reviewList'); list.innerHTML='';
  if(!wrongs.length){ list.innerHTML='<div class="empty">مفيش ولا غلطة. جرّب جلسة أكبر أو قسم تاني.</div>'; }
  wrongs.forEach(r=>{
    const q=QBY[r.id];
    const [whyAr,whyEn]=splitBi(q.why);
    const chosen = splitBi(q.o[r.chosen!==undefined?r.chosen:0]);
    const div=document.createElement('div'); div.className='rv';
    div.innerHTML='<p class="rq">'+q.ar+'<span class="en">'+esc(q.en)+'</span></p>'+
      '<p class="yours">إجابتك: '+esc(chosen[0])+'</p>'+
      '<p class="ans"><b>الصح: '+esc(splitBi(q.o[q.a])[0])+'</b></p>'+
      '<p class="why">'+whyAr+(whyEn?'<span class="en">'+esc(whyEn)+'</span>':'')+'</p>'+
      '<div class="meta-row" style="margin-top:6px"><span class="pill t-slide">slide '+q.slide+'</span><span class="pill">'+(SECBY[q.s]?SECBY[q.s].ar:q.s)+'</span></div>';
    list.appendChild(div);
  });
  window.scrollTo({top:0,behavior:'instant'});
}

/* ---- mode pickers ---- */
$('#lenBtns').innerHTML = [25,50,150].map(n=>'<button data-len="'+n+'"><span class="n">'+n+'</span><span class="lbl">سؤال<span class="en">questions</span></span></button>').join('');
$$('.mode').forEach(b=>b.addEventListener('click',()=>{
  const mode=b.dataset.mode;
  if(mode==='section'){ $('#secPick').style.display='block'; $('#lenPick').style.display='none'; $('#secPick').scrollIntoView({behavior:'instant',block:'center'}); return; }
  if(mode==='wrong'){ const n=QUESTIONS.filter(q=>{const a=STORE.answers[q.id];return a&&a.last==='w';}).length; if(!n){ alert('مفيش أسئلة غلطت فيها لسه. ابدأ بجلسة تدريب.'); return; } buildSession('wrong'); return; }
  if(mode==='full'){ buildSession('full'); return; }
  $('#lenPick').style.display='block'; $('#secPick').style.display='none'; $('#lenPick').scrollIntoView({behavior:'instant',block:'center'});
}));
$('#lenBtns').addEventListener('click',e=>{ const b=e.target.closest('[data-len]'); if(b) buildSession('mixed', null, +b.dataset.len); });
$('#secBtns').innerHTML = SECTIONS.map(s=>{
  const n = QUESTIONS.filter(q=>q.s===s.id).length;
  if(!n) return '<button data-sec="'+s.id+'" class="off" disabled aria-disabled="true"><span class="n">'+s.n+'</span><span class="lbl">'+s.ar+'<small>'+s.en+'</small></span><span class="cnt">مفيش أسئلة</span></button>';
  return '<button data-sec="'+s.id+'"><span class="n">'+s.n+'</span><span class="lbl">'+s.ar+'<small>'+s.en+'</small></span><span class="cnt">'+arn(n)+' سؤال</span></button>';
}).join('');
$('#secBtns').addEventListener('click',e=>{ const b=e.target.closest('[data-sec]'); if(b) buildSession('section', b.dataset.sec); });
$('#againBtn').addEventListener('click',()=>{ $('#quizDone').style.display='none'; $('#quizHome').style.display='block'; window.scrollTo({top:0,behavior:'instant'}); });
$('#homeBtn').addEventListener('click',()=>{ $('#quizDone').style.display='none'; $('#quizHome').style.display='block'; window.scrollTo({top:0,behavior:'instant'}); });

/* ============ progress view ============ */
function renderProgress(){
  const ans=STORE.answers, ids=Object.keys(ans);
  let right=0,wrong=0;
  ids.forEach(id=>{ right+=ans[id].right||0; wrong+=ans[id].wrong||0; });
  const answered = ids.length;
  const acc = (right+wrong)? Math.round(right/(right+wrong)*100) : 0;
  $('#stAnswered').textContent = answered;
  $('#stAccuracy').textContent = (right+wrong)? acc+'%' : '—';
  $('#stSessions').textContent = STORE.sessions.length;
  // section bars
  const bySec={};
  SECTIONS.forEach(s=>bySec[s.id]={n:0,r:0,seen:0,total:QUESTIONS.filter(q=>q.s===s.id).length});
  ids.forEach(id=>{ const q=QBY[id]; if(!q) return; const a=ans[id]; bySec[q.s].seen++; bySec[q.s].r+=a.right||0; bySec[q.s].n+=(a.right||0)+(a.wrong||0); });
  const brk=$('#brkProgress'); brk.innerHTML='';
  let weakest=null, wv=2;
  SECTIONS.forEach(s=>{
    const d=bySec[s.id]; const p=d.n? Math.round(d.r/d.n*100):0;
    if(d.n && (d.r/d.n)<wv){ wv=d.r/d.n; weakest=s; }
    const row=document.createElement('div');
    row.className='brk-row'+(d.n&&p<60?' weak':'');
    row.innerHTML='<span class="nm">'+s.n+'. '+s.ar+'</span><span class="pc">'+(d.n? d.r+'/'+d.n+' · '+p+'%' : 'لسه')+'</span><span class="bar"><i style="width:'+p+'%"></i></span>';
    brk.appendChild(row);
  });
  $('#stWeak').textContent = weakest? weakest.ar : '—';
  const hist=$('#histList'); hist.innerHTML='';
  if(!STORE.sessions.length){ hist.innerHTML='<li class="d">مفيش جلسات لسه.</li>'; }
  STORE.sessions.slice(0,10).forEach(s=>{
    const d=new Date(s.ts);
    const li=document.createElement('li');
    li.innerHTML='<span class="d">'+d.toLocaleDateString('ar-EG')+' · '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})+'</span><span class="s">'+s.right+'/'+s.total+'</span>';
    hist.appendChild(li);
  });
  const wl=$('#weakList'); wl.innerHTML='';
  const weakQ = ids.map(id=>QBY[id]).filter(q=>q && (ans[q.id].wrong||0)>0).sort((a,b)=>ans[b.id].wrong-ans[a.id].wrong).slice(0,8);
  if(!weakQ.length){ wl.innerHTML='<div class="empty">مفيش أسئلة غلطت فيها لسه.</div>'; }
  weakQ.forEach(q=>{
    const div=document.createElement('div'); div.className='rv';
    div.innerHTML='<p class="rq">'+q.ar+'<span class="en">'+esc(q.en)+'</span></p><div class="meta-row"><span class="pill t-slide">slide '+q.slide+'</span><span class="pill">'+ans[q.id].wrong+' ✗</span></div>';
    wl.appendChild(div);
  });
}
$('#resetBtn').addEventListener('click',()=>{ if(confirm('هتمسح كل التقدم على الجهاز ده. متأكد؟')){ STORE={answers:{},sessions:[],theme:STORE.theme}; save(STORE); renderProgress(); } });


/* ============ glossary ============ */
let G_STATE = {q:'', g:'all'};
function renderGlossary(){
  const body = $('#gBody'); if(!body) return;
  $('#gCount').textContent = arn(GLOSSARY.length) + ' مصطلح';
  if(!$('#gChips').childElementCount){
    const mk = (id,label)=>'<button class="gchip" data-g="'+id+'" aria-pressed="'+(id==='all')+'">'+label+'</button>';
    $('#gChips').innerHTML = mk('all','الكل') + GGROUPS.map(g=>mk(g.id,g.ar)).join('');
    $('#gChips').addEventListener('click',e=>{
      const b=e.target.closest('[data-g]'); if(!b) return;
      G_STATE.g=b.dataset.g;
      $$('#gChips .gchip').forEach(c=>c.setAttribute('aria-pressed', String(c.dataset.g===G_STATE.g)));
      renderGlossary();
    });
    $('#gSearch').addEventListener('input',e=>{ G_STATE.q=e.target.value.trim().toLowerCase(); renderGlossary(); });
  }
  const q=G_STATE.q;
  const match = t => !q || (t.en+' '+t.ar+' '+t.da+' '+t.de).toLowerCase().includes(q);
  const groups = GGROUPS.filter(g=>G_STATE.g==='all'||g.id===G_STATE.g);
  let html='', total=0;
  groups.forEach(g=>{
    const items = GLOSSARY.filter(t=>t.g===g.id && match(t));
    if(!items.length) return;
    total += items.length;
    html += '<div class="ghead"><span>'+g.ar+'</span><span class="en">'+g.en+'</span><span class="sl">slides '+g.slides+'</span></div><div class="glist">';
    items.forEach(t=>{
      html += '<div class="gitem"><div class="gtop"><span class="gen">'+esc(t.en)+'</span><span class="gar">'+esc(t.ar)+'</span><span class="gs">slide '+t.s+'</span></div>'+
              '<p class="gd">'+esc(t.da)+'</p><p class="gd en2">'+esc(t.de)+'</p></div>';
    });
    html += '</div>';
  });
  body.innerHTML = total ? html : '<div class="empty">مفيش مصطلح بالكلمة دي. جرّب كلمة تانية.</div>';
  if(q) $('#gCount').textContent = arn(total) + ' من ' + arn(GLOSSARY.length);
}

/* ============ boot ============ */
applyTheme(STORE.theme||'auto');
$('#bankCount').textContent = arn(QUESTIONS.length)+' سؤال';
$$('pre code.py').forEach(highlight);
navInit();
const h=(location.hash||'').replace('#','');
if(['quiz','progress','lecture','glossary'].includes(h)){ show(h,false); if(h==='glossary') renderGlossary(); }
else if(h){ show('lecture',false); setTimeout(()=>{ const el=document.getElementById(h); if(el) el.scrollIntoView(); },60); }
if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
</script>
</body>
</html>
