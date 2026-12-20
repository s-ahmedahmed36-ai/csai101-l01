#!/usr/bin/env node
// Build: concatenate source parts into index.html, normalising bilingual option pairs.
const fs = require('fs');
const path = require('path');
const root = __dirname;
const src = p => fs.readFileSync(path.join(root, 'src', p), 'utf8');

const dataFiles = ['04a-data.js','04b-data.js','04c-data.js','04d-data.js','04e-data.js'];
const dataCode = dataFiles.map(f => src(f).replace(/<\/?script>/g, '')).join('\n');
const box = {};
new Function('box', dataCode + '\n;box.SECTIONS=SECTIONS;box.Q=[].concat(Q1,Q2,Q3,Q4,Q5);')(box);

const hasAr = s => /[\u0600-\u06FF]/.test(s);
function norm(o){
  if (o.length <= 4) return o;
  const out = [];
  for (let i = 0; i < o.length; i++) {
    const a = o[i];
    if (a.indexOf('|') >= 0) { out.push(a); continue; }
    const b = o[i+1];
    if (b !== undefined && b.indexOf('|') < 0) {
      out.push(a === b ? a : a + '|' + b);
      i++;
    } else out.push(a);
  }
  return out;
}
const Q = box.Q.map(q => Object.assign({}, q, {o: norm(q.o)}));
const bad = Q.filter(q => q.o.length !== 4).map(q => q.id + ' (' + q.o.length + ')');
if (bad.length) { console.error('OPTION COUNT PROBLEM:', bad.join(', ')); }

const gen = '<script>\nconst SECTIONS = ' + JSON.stringify(box.SECTIONS, null, 1) +
  ';\nconst QUESTIONS = ' + JSON.stringify(Q, null, 1) + ';\n</script>\n';
fs.writeFileSync(path.join(root, 'src', '04-data.gen.js'), gen, 'utf8');

const parts = ['01-head.html','02a-lecture.html','02b-lecture.html','02c-lecture.html',
  '02d-glossary.html','02e-video.html','03-narration.js','04-data.gen.js','04f-glossary.js',
  '05-app.js','06-video.js','06-tail.html'].filter(f => fs.existsSync(path.join(root,'src',f)));
let html = parts.map(src).join('\n');
// tag python code blocks for highlighting (skip numbered recipes / Step pseudocode)
html = html.replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/g, (m, body) => {
  const txt = body.replace(/<[^>]+>/g, '');
  const pseudo = /^\s*\d+\.\s/.test(txt) || /^\s*Step \d/.test(txt) || /e \*\* sqrt/.test(txt);
  return pseudo ? m : '<pre><code class="py">' + body + '</code></pre>';
});
fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');
console.log('built index.html', (html.length/1024).toFixed(1)+' KB', '| questions:', Q.length, '| parts:', parts.join(','));
