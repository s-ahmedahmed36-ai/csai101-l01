#!/usr/bin/env node
/* Build the printable study guide (PDF) from the same sources as the site. */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = __dirname;
const src = f => fs.readFileSync(path.join(root, 'src', f), 'utf8');

/* ---------- content ---------- */
const site = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const siteCSS = site.match(/<style>([\s\S]*?)<\/style>/)[1];

const articles = [...site.matchAll(/<article class="sec" id="s\d+">[\s\S]*?<\/article>/g)].map(m => m[0]);
const notesSrc = fs.readFileSync(path.join(root, 'src', '10-deck-notes.html'), 'utf8');
const notesArticle = (notesSrc.match(/<article class="sec" id="s9">[\s\S]*?<\/article>/) || [''])[0];
if (notesArticle) articles.push(notesArticle);

/* use the normalised data that build.js writes, so bilingual option pairs match the site */
const dataCode = src('04-data.gen.js').replace(/<\/?script>/g, '');
const box = {};
new Function('box', dataCode + '\n;box.SECTIONS=SECTIONS;box.QUESTIONS=QUESTIONS;')(box);
const SECTIONS = box.SECTIONS, Q = box.QUESTIONS;
const badQ = Q.filter(q => q.o.length !== 4);
if (badQ.length) { console.error('OPTION COUNT PROBLEM:', badQ.map(q=>q.id+' ('+q.o.length+')').join(', ')); }

const gCode = src('04f-glossary.js').replace(/<\/?script>/g, '');
const gbox = {};
new Function('gbox', gCode + '\n;gbox.GGROUPS=GGROUPS;gbox.GLOSSARY=GLOSSARY;')(gbox);
const GGROUPS = gbox.GGROUPS, GLOSSARY = gbox.GLOSSARY;

const splitBi = s => { const i = String(s).indexOf('|'); return i < 0 ? [String(s), ''] : [String(s).slice(0, i), String(s).slice(i + 1)]; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const secOf = id => SECTIONS.find(s => s.id === id);

/* ---------- question markup ---------- */
function questionHTML(q, n) {
  const s = secOf(q.s);
  const opts = q.o.map((o, i) => {
    const [ar, en] = splitBi(o);
    const ok = i === q.a;
    return `<li class="${ok ? 'ok' : ''}">${ok ? '<b>✓</b> ' : ''}<span class="oa">${esc(ar)}</span>${en ? `<span class="oe">${esc(en)}</span>` : ''}</li>`;
  }).join('');
  const [whyAr, whyEn] = splitBi(q.why);
  return `<div class="pq">
  <div class="pq-h"><span class="pq-n">${n}</span><span class="pq-meta">${esc(s ? s.ar : '')} · slide ${q.slide}</span></div>
  <p class="pq-q">${q.ar}</p>
  <p class="pq-e">${esc(q.en)}</p>
  <ul class="pq-o">${opts}</ul>
  <p class="pq-w">${whyAr}</p>
  <p class="pq-w e">${esc(whyEn)}</p>
</div>`;
}

let qn = 0;
const questionsHTML = SECTIONS.map(s => {
  const qs = Q.filter(q => q.s === s.id);
  const body = qs.map(q => questionHTML(q, ++qn)).join('\n');
  return `<section class="p-sec"><h2 class="ph">${s.n}. ${esc(s.ar)} <span class="ph-en">${esc(s.en)}</span></h2>
  <p class="ph-sub">${qs.length} سؤال · slides ${s.slides}</p>${body}</section>`;
}).join('\n');

/* ---------- glossary markup ---------- */
const glossaryHTML = GGROUPS.map(g => {
  const items = GLOSSARY.filter(t => t.g === g.id);
  return `<section class="p-sec"><h2 class="ph">${esc(g.ar)} <span class="ph-en">${esc(g.en)}</span></h2>
  <p class="ph-sub">slides ${g.slides}</p>
  <table class="gt">
  ${items.map(t => `<tr><td class="gt-term"><b dir="ltr">${esc(t.en)}</b><br><span>${esc(t.ar)}</span></td><td class="gt-def"><p>${esc(t.da)}</p><p class="e">${esc(t.de)}</p><span class="gt-s">slide ${t.s}</span></td></tr>`).join('\n')}
  </table></section>`;
}).join('\n');

/* ---------- contents ---------- */
const contents = SECTIONS.map(s => `<tr><td class="tc-n">${s.n}</td><td class="tc-t">${esc(s.ar)}<br><span>${esc(s.en)}</span></td><td class="tc-p">slides ${s.slides}</td><td class="tc-p">${Q.filter(q => q.s === s.id).length} سؤال</td></tr>`).join('');

/* ---------- page ---------- */
const css = `
${siteCSS}
/* ---------- print overrides ---------- */
@page { size: A4; margin: 15mm 13mm 16mm; }
@page :first { margin: 0; }
html,body{background:#fff !important;color:#14130f}
body{font-size:10.4pt;line-height:1.62}
.topbar,.tabs,.actionbar,.side,.view:not(.on){display:none !important}
.wrap{max-width:none;padding:0}
.view{display:block !important}
.hero{display:none !important}
#view-quiz,#view-progress,#view-glossary{display:none !important}
.sec{border:0 !important;box-shadow:none !important;padding:0 !important;margin:0 0 6mm !important;border-radius:0 !important;page-break-inside:auto}
.sec-head{margin-bottom:2mm}
.sec h2{font-size:15pt}
.sec-num{width:9mm;height:9mm;border-radius:3mm;font-size:10pt}
.sec-slides{font-size:8pt;margin:0 0 3mm}
.sec h4{font-size:11pt;margin:5mm 0 2mm;page-break-after:avoid}
.bi{margin:0 0 2.6mm}
.bi .ar{font-size:10.2pt;line-height:1.7}
.bi .en{font-size:8.8pt;line-height:1.45;color:#4a4640;border-left:1.5pt solid #ddd8cc;padding-left:2.5mm}
.points>li{padding:2mm 0}
.code{margin:2mm 0 3mm;page-break-inside:avoid;border-radius:2mm;background:#f4f2ec !important;border:0.4pt solid #ded9cc}
.code-bar{background:#eae6dc;color:#5d5850;padding:1mm 3mm;font-size:7pt;border-bottom:0.4pt solid #ded9cc}
.code pre{color:#14130f !important;font-size:8.2pt;line-height:1.5;padding:2.5mm 3mm;background:transparent}
.code pre .k{color:#8a3d10 !important;font-weight:700}
.code pre .s{color:#2f6b2a !important}
.code pre .n{color:#1d5b8a !important}
.code pre .c{color:#6b6b6b !important;font-style:italic}
.code pre .f{color:#7a4b00 !important}
.code-out{background:#fbfaf6 !important;color:#3b3833 !important;border-top:0.4pt solid #ded9cc;font-size:8pt;padding:2mm 3mm}
.code-out b{color:#14130f !important}
.callout{page-break-inside:avoid;border-radius:2mm;padding:2.5mm 3mm;margin:2.5mm 0}
.callout.trap{background:#fdf4e4 !important;border:0.4pt solid #ecd9b4 !important}
.callout.note{background:#eef5f2 !important;border:0.4pt solid #d5e5df !important}
.callout.deck{background:#f7f5f0 !important;border:0.4pt solid #e0dbd0 !important}
.callout .ct{font-size:9pt;margin-bottom:1mm}
.fig{page-break-inside:avoid;border:0.4pt solid #e0dbd0;background:#faf8f3;border-radius:2mm;padding:3mm}
.fig figcaption{font-size:8pt;margin-top:2mm}
.tbl{font-size:9pt}
.tbl th{background:#f2efe7}
.tbl th,.tbl td{padding:1.6mm 2mm}
h2.ph{font-size:15pt;margin:0 0 1mm;padding-bottom:2mm;border-bottom:1.5pt solid #0b6b5f}
h2.ph .ph-en{font-family:var(--font-en);font-size:9pt;font-weight:500;color:#6d6873;display:block;direction:ltr;text-align:right}
.ph-sub{font-size:8pt;color:#6d6873;margin:1.5mm 0 4mm}
.p-sec{page-break-before:always}
.p-sec:first-of-type{page-break-before:auto}

/* cover */
.cover-page{width:210mm;height:297mm;display:flex;flex-direction:column;page-break-after:always;position:relative}
.cover-img{width:210mm;height:158mm;object-fit:cover;object-position:50% 26%;display:block}
.cover-body{padding:14mm 18mm 0;display:flex;flex-direction:column;flex:1}
.cover-eyebrow{font-family:var(--font-en);font-size:8.5pt;letter-spacing:.18em;text-transform:uppercase;color:#0b6b5f;font-weight:700;margin:0 0 6mm}
.cover-title{font-size:31pt;line-height:1.25;margin:0 0 3mm;font-weight:800;letter-spacing:-.3pt}
.cover-sub{font-family:var(--font-en);direction:ltr;text-align:right;font-size:10pt;color:#5d5850;margin:0 0 8mm}
.cover-rule{height:0;border-top:0.6pt solid #d8d2c4;margin:0 0 5mm}
.cover-name{font-family:var(--font-en);font-size:13pt;font-weight:700;letter-spacing:.02em;margin:0 0 1mm}
.cover-name-ar{font-size:10pt;color:#5d5850;margin:0}
.cover-foot{margin-top:auto;padding:0 0 12mm;display:flex;justify-content:space-between;align-items:baseline;font-size:8.5pt;color:#6d6873}
.cover-foot .r{font-family:var(--font-en);direction:ltr}
.cover-badge{position:absolute;top:12mm;right:14mm;background:rgba(255,255,255,.92);color:#0b6b5f;font-family:var(--font-en);font-size:7.5pt;letter-spacing:.14em;text-transform:uppercase;padding:2mm 3.5mm;border-radius:99px;font-weight:700}

/* contents */
.toc h1{font-size:20pt;margin:0 0 2mm}
.toc .lead{font-size:10pt;color:#4a4640;margin:0 0 6mm;max-width:150mm}
table.toc-t{width:100%;border-collapse:collapse;font-size:10pt}
table.toc-t td{padding:2.6mm 0;border-bottom:0.4pt solid #e6e1d6;vertical-align:top}
.tc-n{width:9mm;font-family:var(--font-en);font-weight:800;color:#0b6b5f}
.tc-t span{font-family:var(--font-en);font-size:8.5pt;color:#6d6873;direction:ltr;display:inline-block}
.tc-p{width:26mm;font-family:var(--font-en);font-size:8.5pt;color:#6d6873;text-align:left}
.toc-note{margin-top:8mm;font-size:8.5pt;color:#6d6873;line-height:1.6}

/* questions */
.pq{page-break-inside:avoid;padding:0 0 3.2mm;margin:0 0 3.2mm;border-bottom:0.4pt solid #eae5da}
.pq-h{display:flex;align-items:baseline;gap:2mm;margin-bottom:1mm}
.pq-n{font-family:var(--font-en);font-size:9pt;font-weight:800;color:#0b6b5f;min-width:8mm}
.pq-meta{font-size:7.8pt;color:#6d6873}
.pq-q{font-size:10.4pt;font-weight:700;margin:0 0 1mm;line-height:1.55}
.pq-e{font-family:var(--font-en);direction:ltr;text-align:left;font-size:8.4pt;color:#5d5850;margin:0 0 1.5mm}
.pq-o{list-style:none;margin:0 0 1.5mm;padding:0;font-size:9.4pt}
.pq-o li{padding:0.5mm 0 0.5mm 0;margin:0}
.pq-o li.ok{font-weight:700}
.pq-o li.ok b{color:#0b6b5f}
.pq-o li{text-align:right;line-height:1.5}
.pq-o .oa{display:block}
.pq-o .oe{display:block;text-align:left;font-family:var(--font-en);font-size:8.2pt;color:#6d6873;direction:ltr;margin-top:0.2mm}
.pq-w{font-size:9pt;color:#33302b;margin:0 0 0.5mm}
.pq-w.e{font-family:var(--font-en);direction:ltr;text-align:left;font-size:8pt;color:#6d6873}

/* glossary table */
table.gt{width:100%;border-collapse:collapse;font-size:9pt}
table.gt td{padding:2.2mm 0;border-bottom:0.4pt solid #e6e1d6;vertical-align:top}
.gt-term{width:46mm;padding-left:4mm !important}
.gt-term b{font-family:var(--font-mono);font-size:8.6pt;color:#0b6b5f}
.gt-term span{font-size:9pt;color:#33302b}
.gt-def p{margin:0 0 1mm}
.gt-def p.e{font-family:var(--font-en);direction:ltr;text-align:left;font-size:8pt;color:#6d6873}
.gt-s{font-family:var(--font-en);font-size:7.5pt;color:#8b867c}
.rtl-note{font-size:8pt;color:#6d6873}
`;

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>CSAI 101 L01 — دليل مذاكرة</title><style>${css}</style></head>
<body>
<div class="cover-page">
  <span class="cover-badge">Zewail City</span>
  <img class="cover-img" src="../assets/cover-print.jpg" alt="">
  <div class="cover-body">
    <p class="cover-eyebrow">CSAI 101 · Lecture 01</p>
    <h1 class="cover-title">المحاضرة 01: أول برنامج</h1>
    <p class="cover-sub">Fundamentals of Programming and Computer Science — First Program</p>
    <div class="cover-rule"></div>
    <p class="cover-name">Ahmed Gamaa</p>
    <p class="cover-name-ar">دليل مذاكرة شخصي · مبني على شرائح المحاضرة</p>
    <div class="cover-foot">
      <span>٣٩ شريحة · ٩ أقسام · ١٥٠ سؤال · معجم مصطلحات</span>
      <span class="r">CSAI 101 L01</span>
    </div>
  </div>
</div>

<section class="toc">
  <h1>المحتويات</h1>
  <p class="lead">الدليل ده مبني بالكامل على شرائح المحاضرة الأولى: الأقسام، النقاط، الكود زي ما هو في الشرائح، المصايد، وبعدها الـ١٥٠ سؤال بأجوبتهم وشرحهم، وفي الآخر معجم المصطلحات. كل نقطة مربوطة برقم الشريحة اللي جاية منها.</p>
  <table class="toc-t">${contents}</table>
  <p class="toc-note">
    ملاحظة: الشرائح بتكتب علامات التنصيص بشكل مطبعي ‘ ’؛ الكود هنا مكتوب بعلامات عادية عشان يشتغل لو نسخته. وقايمة العمليات في الشريحة 30 مافيهاش %، مع إن الشريحة 39 بتستخدمه — الاتنين متسجلين في قسم «ملاحظات على الشرائح».
    <br><span class="rtl-note" dir="ltr" style="display:block;text-align:left;font-family:var(--font-en);margin-top:2mm">The slides use typographic quotes; the code here uses straight quotes so it runs. Slide 30's operator list omits %, which slide 39 uses.</span>
  </p>
</section>

<section class="p-sec"><h2 class="ph">المحاضرة<span class="ph-en">The lecture, section by section</span></h2>
<p class="ph-sub">كل الأقسام، النقاط، الرسومات، الكود والمصايد — من الشرائح 1 إلى 39.</p></section>

${articles.join('\n')}

<section class="p-sec"><h2 class="ph">الأسئلة والأجوبة<span class="ph-en">150 questions with answers</span></h2>
<p class="ph-sub">الإجابة الصح معلمة بـ ✓، وتحتها شرح مختصر والشريحة اللي السؤال جاي منها.</p></section>
${questionsHTML}

<section class="p-sec"><h2 class="ph">المعجم<span class="ph-en">Glossary</span></h2>
<p class="ph-sub">${GLOSSARY.length} مصطلح، بالعربي والإنجليزي، وتعريفه من الشرائح.</p></section>
${glossaryHTML}
</body></html>`;

fs.writeFileSync(path.join(root, 'src', 'print.html'), html, 'utf8');

/* ---------- render ---------- */
const out = path.join(root, 'csai101-l01-study-guide.pdf');
execFileSync('/usr/bin/google-chrome', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--no-pdf-header-footer',
  '--virtual-time-budget=8000',
  '--print-to-pdf=' + out,
  'file://' + path.join(root, 'src', 'print.html')
], { stdio: 'inherit' });
const kb = (fs.statSync(out).size / 1024).toFixed(0);
console.log('PDF written:', out, kb + ' KB', '| questions:', Q.length, '| terms:', GLOSSARY.length, '| articles:', articles.length);
