/* Engine: navigation, lessons, interactives, answer boxes, mark schemes, next step.
   Content lives in data-*.js files that push into window.SUBS. */
window.TOPICS = [
  {k:'f', name:'Forces and Motion'},
  {k:'e', name:'Electricity'},
  {k:'w', name:'Waves'},
  {k:'n', name:'Energy Resources and Transfers'},
  {k:'s', name:'Solids, Liquids and Gases'},
  {k:'m', name:'Magnetism and Electromagnetism'},
  {k:'r', name:'Radioactivity and Particles'},
  {k:'a', name:'Astrophysics'}
];
window.SUBS = window.SUBS || [];
window.PDF_URL = window.PDF_URL || '';   // paste the link to the Paper 1P PDF here when you have it
let cur = 0;

const $ = (s, r = document) => r.querySelector(s);

function init(){
  const counts = {};
  SUBS.forEach(s => { counts[s.t] = (counts[s.t] || 0) + 1; s.id = s.t + counts[s.t]; });
  if (window.EXTRA_Q) SUBS.forEach(s => { s.questions = s.questions.concat(EXTRA_Q[s.id] || []); });
  if (window.EXTRA_Q2) SUBS.forEach(s => { s.questions = s.questions.concat(EXTRA_Q2[s.id] || []); });
  if (window.EXTRA_Q3) SUBS.forEach(s => { s.questions = s.questions.concat(EXTRA_Q3[s.id] || []); });
  if (window.EXTRA_Q4) SUBS.forEach(s => { s.questions = s.questions.concat(EXTRA_Q4[s.id] || []); });
  if (window.FIX_MARKS) SUBS.forEach(s => s.questions.forEach(q => {
    const f = FIX_MARKS.find(x => x[0] === s.id && q.q.indexOf(x[1]) === 0);
    if (f) { q.m = f[2]; q.pts = f[3]; if (f[4]) q.notes = f[4]; }
  }));
  if (window.FORMULA_WORDS) SUBS.forEach(s => { s.formulas = s.formulas.map(f => FORMULA_WORDS[f] || f); });
  if (window.CONTENT_ADD) SUBS.forEach(s => {
    const c = CONTENT_ADD[s.id]; if (!c) return;
    if (c.steps) s.steps = s.steps.concat(c.steps);
    if (c.keys) s.keys = s.keys.concat(c.keys);
  });
  const saved = parseInt(localStorage.getItem('phys-cur') || '0', 10);
  cur = isNaN(saved) || saved < 0 || saved >= SUBS.length ? 0 : saved;
  render();
}

function go(i){
  cur = Math.max(0, Math.min(SUBS.length - 1, i));
  subView = 'home';
  try { localStorage.setItem('phys-cur', String(cur)); } catch(e) {}
  render();
  window.scrollTo({top:0});
}

function renderNav(){
  const nav = $('#list');
  nav.innerHTML = '';
  TOPICS.forEach(T => {
    const items = SUBS.map((s,i) => ({s,i})).filter(x => x.s.t === T.k);
    if(!items.length) return;
    const d = document.createElement('details');
    d.open = SUBS[cur] && SUBS[cur].t === T.k;
    d.innerHTML = '<summary>' + T.name + '</summary>';
    items.forEach(({s,i}) => {
      const b = document.createElement('button');
      b.className = 'sub' + (i === cur ? ' on' : '');
      b.textContent = s.title;
      b.addEventListener('click', () => go(i));
      d.appendChild(b);
    });
    nav.appendChild(d);
  });
}

function qHtml(q, i){
  const pts = q.pts.map((p, j) =>
    '<label class="pt"><input type="checkbox" data-q="' + i + '" data-j="' + j + '"> <span>' + p + '</span>' +
    (q.notes && q.notes[j] ? ' <small class="note">' + q.notes[j] + '</small>' : '') + '</label>').join('');
  return '<div class="q">' +
    '<div><span class="badge">' + q.m + ' marks</span> ' +
    '<span class="tag ' + (q.src ? 'past' : 'prac') + '">' + (q.src || 'Practice') + '</span></div>' +
    '<p>' + (i + 1) + '. ' + q.q + '</p>' +
    '<textarea class="ans" rows="3" placeholder="Write your answer here before you check..."></textarea>' +
    '<button class="btn ghost" data-ms="' + i + '">Show mark scheme</button>' +
    '<div class="ms" id="ms' + i + '" hidden>' +
      '<p class="hint">Tick each point you included in your answer:</p>' + pts +
      '<p class="score" id="sc' + i + '">Score: 0 / ' + q.m + '</p>' +
      '<p><b>Model answer:</b> ' + q.model + '</p>' +
    '</div></div>';
}

function ixHtml(s){
  const ix = s.interactive;
  if(!ix) return '<p class="hint">No interactive for this subtopic.</p>';
  const sliders = ix.params.map(p =>
    '<label>' + p.label + ': <b id="v_' + p.id + '"></b> ' + (p.unit || '') +
    '<input type="range" id="p_' + p.id + '" min="' + p.min + '" max="' + p.max + '" step="' + p.step + '" value="' + p.value + '"></label>').join('');
  return '<p>' + ix.task + '</p>' +
    '<p class="hint">Predict first. Type what you think will happen, then move the sliders:</p>' +
    '<textarea class="ans" rows="2" placeholder="My prediction..."></textarea>' +
    '<div class="ctrl">' + sliders + '</div><div id="ixo"></div>';
}

function wireIx(s){
  const ix = s.interactive;
  if(!ix) return;
  const upd = () => {
    const v = {};
    ix.params.forEach(p => {
      v[p.id] = +$('#p_' + p.id).value;
      $('#v_' + p.id).textContent = v[p.id];
    });
    const r = ix.run(v);
    $('#ixo').innerHTML = (r.svg ? '<svg class="graph" viewBox="0 0 340 200" role="img" aria-label="Diagram">' + r.svg + '</svg>' : '') +
      '<div class="out">' + r.lines.join('<br>') + '</div>';
  };
  document.querySelectorAll('#ix-card input[type=range]').forEach(e => e.addEventListener('input', upd));
  upd();
}

const qSet = {};
const SET_SIZE = 2;
function setBar(s){
  const n = Math.ceil(s.questions.length / SET_SIZE), cur = qSet[s.id] || 0;
  let b = '<div class="sets">';
  for (let k = 0; k < n; k++) b += '<button class="setbtn' + (k === cur ? ' on' : '') + '" data-set="' + k + '">' + (k + 1) + '</button>';
  const a = cur * SET_SIZE + 1, z = Math.min(s.questions.length, cur * SET_SIZE + SET_SIZE);
  return b + '</div><p class="hint">Set ' + (cur + 1) + ' of ' + n + ' · questions ' + a + '–' + z + ' of ' + s.questions.length + '</p>';
}
function sliceQ(s){
  const cur = qSet[s.id] || 0, st = cur * SET_SIZE;
  return s.questions.slice(st, st + SET_SIZE).map((q, k) => qHtml(q, st + k)).join('');
}

let subView = 'home';   // which part of the subtopic is open: home | learn | practice | past | weak
function render(){
  renderNav();
  const s = SUBS[cur];
  const T = TOPICS.find(x => x.k === s.t);
  const X = (window.EXTRA && EXTRA[s.id]) || {sym:[], diagrams:[]};
  const crumb = '<div class="crumb">' + T.name + ' › subtopic ' + (cur + 1) + ' of ' + SUBS.length + '</div>';
  const head = '<div class="card"><h2>' + s.title + '</h2><p class="sub-title">' + s.sub + '</p></div>';
  const learn =
       '<div class="card"><h3>1 · Learn it</h3><div class="steps">' +
       s.steps.map(x => '<p class="step">' + x + '</p>').join('') + '</div></div>' +
       '<div class="card"><h3>2 · Key ideas and formulas</h3><p>' + s.what + '</p>' +
       X.diagrams.map(d => '<h3 class="dg">' + d.title + '</h3><div class="dgw">' + d.svg + '</div>').join('') +
       (X.sym.length ? '<h3 class="dg">What each symbol means</h3><dl class="keys">' + X.sym.map(k => '<dt>' + k[0] + '</dt><dd>' + k[1] + '</dd>').join('') + '</dl>' : '') +
       '<h3 class="dg">Formulas</h3>' +
       '<div class="formulas">' + s.formulas.map(f => '<div>' + f + '</div>').join('') + '</div>' +
       '<dl class="keys">' + s.keys.map(k => '<dt>' + k[0] + '</dt><dd>' + k[1] + '</dd>').join('') + '</dl></div>' +
       '<div class="card" id="ix-card"><h3>3 · Try it yourself</h3>' + ixHtml(s) + '</div>' +
       '<div class="card ex"><h3>4 · Worked example</h3><p>' + s.example.q + '</p><ol>' +
       s.example.s.map(x => '<li>' + x + '</li>').join('') + '</ol></div>';
  const nx = cur < SUBS.length - 1 ? SUBS[cur + 1] : null;
  const next = '<div class="card next"><h3>Next step</h3>' +
       (nx
         ? '<p>Next: <b>' + nx.title + '</b>. Before you go, answer question 1 above from memory, then check the mark scheme.</p>' +
           '<div class="row"><button class="btn" id="nxt">Go to ' + nx.title + ' →</button></div>'
         : '<p>You have reached the last subtopic. Go back to your weakest subtopic and do a full timed paper.</p>') +
       '</div>';
  const practice = '<div class="card"><h3>5 · Exam-style questions</h3>' +
       '<p class="hint">Write your answer in the box first. Then open the mark scheme and tick each point you included.</p>' +
       setBar(s) + sliceQ(s) + '</div>' + next;
  const past = '<div class="card"><h3>Past papers: ' + s.title + '</h3>' +
       '<p class="hint">Past paper questions that test this subtopic. Links are added when they are ready.</p>' +
       (PDF_URL ? '<div class="row"><a class="btn ghost" href="' + PDF_URL + '" target="_blank" rel="noopener">Open the Paper 1P PDF</a></div>' : '<p class="empty">No links yet for this subtopic.</p>') + '</div>';
  const weak = '<div class="card"><h3>Weak points: ' + s.title + '</h3>' +
       '<p class="empty">Ainda sem dados: responde a perguntas neste subtópico para começar</p></div>';
  const cards = '<div class="sub-grid">' + [
       ['learn', 'Learn it', 'Steps, key ideas, diagrams, the try-it box and a worked example'],
       ['practice', 'Exam questions', '8 questions in 4 sets, with tick-box mark schemes'],
       ['past', 'Past papers', 'Past paper questions for this subtopic'],
       ['weak', 'Weak points', 'Where you lose marks in this subtopic']
     ].map(c => '<button class="sub-card" data-sub="' + c[0] + '"><b>' + c[1] + '</b><span>' + c[2] + '</span></button>').join('') + '</div>';
  const body = learn + practice;
  $('#main').innerHTML = crumb + head + body +
       '<div class="navbtns"><button class="btn ghost" id="prv"' + (cur === 0 ? ' disabled' : '') + '>← Previous topic</button></div>';

  wireIx(s);
  document.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => {
    const box = document.getElementById('ms' + b.dataset.ms);
    box.hidden = !box.hidden;
    b.textContent = box.hidden ? 'Show mark scheme' : 'Hide mark scheme';
  }));
  document.querySelectorAll('input[data-q]').forEach(cb => cb.addEventListener('change', () => {
    const i = +cb.dataset.q, q = s.questions[i];
    const n = document.querySelectorAll('input[data-q="' + i + '"]:checked').length;
    $('#sc' + i).textContent = 'Score: ' + Math.min(n, q.m) + ' / ' + q.m;
  }));
  document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { qSet[s.id] = +b.dataset.set; render(); }));
  const nb = document.getElementById('nxt');
  if(nb) nb.addEventListener('click', () => go(cur + 1));
  const pv = document.getElementById('prv');
  if(pv) pv.addEventListener('click', () => go(cur - 1));
}
