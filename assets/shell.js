/* IGCSE Revision Studio: shell logic.
   The subject content lives untouched in /subjects/* and is shown inside frames. */
(function () {
  'use strict';

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ------------------------------------------------------------------ data */
  var SUBJECTS = [
    { id: 'biology', name: 'Biology', mono: 'Bi', code: 'Edexcel IGCSE 4SD0 · Double Award', blurb: 'Weak topics: revê, depois responde',
      a: '#34d399', b: '#22d3ee',
      res: [{ label: 'Weak topics', src: 'subjects/biology/index.html' }], past: 'biology' },
    { id: 'chemistry', name: 'Chemistry', mono: 'Ch', code: 'Edexcel IGCSE 4SD0 · Paper 1C', blurb: 'Animações passo a passo e simuladores',
      a: '#a78bfa', b: '#f472b6',
      res: [{ label: 'Revision', src: 'subjects/chemistry/index.html' }], past: null },
    { id: 'physics', name: 'Physics', mono: 'Ph', code: 'Edexcel IGCSE 4PH1 · Paper 1P', blurb: '8 tópicos, interativos e mark schemes',
      a: '#60a5fa', b: '#22d3ee',
      res: [{ label: 'Revision', src: 'subjects/physics/index.html', enter: function (w) { w.showView('v-topics'); } }, { label: 'Concepts explained', src: 'subjects/physics-concepts/index.html' }], past: 'physics' },
    { id: 'computer-science', name: 'Computer Science', mono: 'CS', code: 'Cambridge IGCSE 0478', blurb: 'Revision lab com 10 tópicos e laboratórios',
      a: '#fbbf24', b: '#fb7185',
      res: [{ label: 'Revision lab', src: 'subjects/computer-science/index.html#t1' }], past: 'cs' },
    { id: 'business', name: 'Business Studies', mono: 'Bs', code: 'Cambridge IGCSE · Chapters 1–29', blurb: 'Capítulos, key concepts e exam practice',
      a: '#818cf8', b: '#c084fc',
      res: [{ label: 'Revision', src: 'subjects/business/index.html' }], past: 'business' },
    { id: 'history', name: 'History', mono: 'Hi', code: 'Cambridge IGCSE 0470 · Paper 1', blurb: 'Timelines e quiz de Paper 1',
      a: '#f5c451', b: '#fb923c',
      res: [{ label: 'Timelines', src: 'subjects/history-timelines/index.html' }, { label: 'Paper 1 quiz', src: 'subjects/history-quiz/index.html' }], past: null },
    { id: 'english', name: 'English', mono: 'En', code: 'English Lit Paper 1 · Language Reading', blurb: 'Poemas, romance, método e phrase bank',
      a: '#fb7185', b: '#f0abfc',
      res: [{ label: 'Literature and Reading', src: 'subjects/english/index.html' }], past: null }
  ];
  var BY = {}; SUBJECTS.forEach(function (s) { BY[s.id] = s; });

  var TABS = ['topics', 'past', 'weak', 'tutor'];

  /* ------------------------------------------------------------ past papers */
  var PAST = {
    biology: function () {
      return group('Edexcel 4SD0, Biology Paper 1B', [
        row('Mark scheme · 21 Aug 2025', '4SD0 Paper 1B', [['Mark scheme (PDF)', 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Science-(Double-Award)/2017/Exam-materials/4sd0-1b-rms-20250821.pdf']]),
        row('Especificação oficial', 'Pearson Double Award', [['Specification (PDF)', 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Science%20(Double%20Award)/2017/specification-and-sample-assessments/international-gcse-science-double-award-2017-specification1.pdf']]),
        row('Save My Exams', 'Edexcel IGCSE Biology', [['Abrir', 'https://www.savemyexams.com/learning-hub/exam-specifications/igcse/biology/edexcel/']])
      ]);
    },
    physics: function () {
      var BASE = 'https://pmt.physicsandmathstutor.com/download/Physics/GCSE/Past-Papers/Edexcel-IGCSE/';
      var SESSIONS = ['June 2025', 'June 2024', 'June 2023', 'January 2023'];
      var PAPERS = [
        { code: '4PH1/1P', name: 'Paper 1P', folder: 'New-Spec-Paper-1', marks: 110, sme: 'https://www.savemyexams.com/igcse/physics/edexcel/past-papers/paper-1p' },
        { code: '4PH1/2P', name: 'Paper 2P', folder: 'New-Spec-Paper-2', marks: 70, sme: 'https://www.savemyexams.com/igcse/physics/edexcel/past-papers/paper-2p' }
      ];
      var PCODE = { 'June 2025|4PH1/1P': 'P78954A', 'June 2025|4PH1/2P': 'P78955A', 'June 2024|4PH1/1P': 'P75826A', 'June 2024|4PH1/2P': 'P75828A', 'June 2023|4PH1/1P': 'P71955A', 'June 2023|4PH1/2P': 'P71957A', 'January 2023|4PH1/1P': 'P71896A', 'January 2023|4PH1/2P': 'P71898A' };
      return PAPERS.map(function (p) {
        var rows = SESSIONS.map(function (s) {
          var pc = PCODE[s + '|' + p.code];
          var btns = [['QP', BASE + p.folder + '/QP/' + encodeURIComponent(s + ' QP') + '.pdf'], ['MS', BASE + p.folder + '/MS/' + encodeURIComponent(s + ' MS') + '.pdf']];
          if (s === 'June 2025' && p.code === '4PH1/1P') btns.push(['Mark scheme (Pearson)', 'https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Science-(Double-Award)/2017/Exam-materials/4sd0-1p-rms-20250821.pdf']);
          return row(p.code + ' · ' + s + (pc ? ' · ' + pc : ''), p.name + ' · ' + p.marks + ' marks', btns);
        });
        return group(p.name + ' · ' + p.code + ' · ' + p.marks + ' marks', rows, ['Save My Exams', p.sme]);
      }).join('');
    },
    cs: function () {
      var U = 'https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_';
      var MON = { w24: 'November 2024', m24: 'March 2024', w23: 'November 2023' };
      function rows(list) {
        return list.map(function (x) {
          return row(MON[x[0]] + ' · Paper ' + x[1], 'Cambridge 0478', [['Question paper', U + x[0] + '_qp_' + x[1] + '.pdf'], ['Mark scheme', U + x[0] + '_ms_' + x[1] + '.pdf']]);
        });
      }
      return group('Official Cambridge', [row('0478 Syllabus 2023–2025', 'Cambridge International', [['Syllabus (PDF)', 'https://www.cambridgeinternational.org/Images/595424-2023-2025-syllabus.pdf']])]) +
        group('Paper 1 · Computer systems (tópicos 1 a 6)', rows([['w24', 11], ['w24', 12], ['w24', 13], ['m24', 12], ['w23', 11], ['w23', 12], ['w23', 13]])) +
        group('Paper 2 · Algorithms, programming and logic (tópicos 7, 9 e 10)', rows([['w24', 21], ['w24', 22], ['w24', 23], ['m24', 22], ['w23', 21], ['w23', 22], ['w23', 23]]));
    },
    business: function () {
      return group('Cambridge IGCSE Business', [
        row('Official Cambridge 0264 past papers', 'Specimen papers e mark schemes', [['Abrir', 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-business-0264/past-papers/']]),
        row('Lista completa de papers 0450', 'Está dentro de Topics → Past papers', [])
      ]);
    }
  };
  function row(title, sub, btns) {
    return '<div class="row" style="--i:__I__"><div><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div><div class="btns">' +
      btns.map(function (b) { return '<a class="lnk" href="' + esc(b[1]) + '" target="_blank" rel="noopener">' + esc(b[0]) + '</a>'; }).join('') + '</div></div>';
  }
  function group(title, rows, link) {
    var i = 0;
    var inner = rows.map(function (r) { return r.replace('__I__', i++); }).join('');
    return '<h3 class="group-h">' + esc(title) + (link ? ' · <a class="lnk" style="margin-left:6px" target="_blank" rel="noopener" href="' + esc(link[1]) + '">' + esc(link[0]) + '</a>' : '') + '</h3><div class="rows">' + inner + '</div>';
  }

  /* ------------------------------------------------------------------- hub */
  function buildHub() {
    var h1 = $('#hubTitle'), words = h1.dataset.text.split(' ');
    h1.innerHTML = words.map(function (w, i) {
      var g = i >= words.length - 2 ? ' grad' : '';
      return '<span class="w' + g + '"><span style="--i:' + i + '">' + esc(w) + '</span></span> ';
    }).join('');

    $('#cards').innerHTML = SUBJECTS.map(function (s, i) {
      return '<button class="card" type="button" data-id="' + s.id + '" style="--i:' + i + '">' +
        '<span class="c-num" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="c-mono">' + esc(s.mono) + '</span>' +
        '<span class="c-body"><h3>' + esc(s.name) + '</h3><p>' + esc(s.code) + '</p><p style="margin-top:6px">' + esc(s.blurb) + '</p>' +
        '<span class="c-go">Abrir <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span></button>';
    }).join('');

    $$('.card').forEach(function (c) {
      c.addEventListener('click', function () { go('#/' + c.dataset.id + '/topics'); });
      if (reduce) return;
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.classList.remove('leave');
        c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%');
        c.style.setProperty('--ry', ((x - .5) * 12) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 12) + 'deg');
      });
      c.addEventListener('pointerleave', function () {
        c.classList.add('leave'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* --------------------------------------------------------------- subject */
  var cur = null, curTab = 'topics';

  function setTheme(s) {
    /* one palette for every subject: nothing to change per subject */
  }

  function moveInd() {
    var b = $('#tabs [aria-selected="true"]'), ind = $('#ind');
    if (!b) return;
    ind.style.width = b.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + b.offsetLeft + 'px)';
  }

  function renderTab(tab) {
    var s = cur, p = $('#panel'), html = '';
    $$('#tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false'); });
    moveInd();

    if (tab === 'topics') {
      var pills = s.res.length > 1 ? '<div class="pills" id="pills">' + s.res.map(function (r, i) {
        return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(r.label) + '</button>';
      }).join('') + '</div>' : '';
      html = '<div class="pane topics">' + pills + '<div class="frame" id="frame"><div class="load" id="load"><span>A carregar ' + esc(s.name) + '</span></div></div>' +
        '<a class="open-ext" id="ext" target="_blank" rel="noopener">Abrir em ecrã inteiro ↗</a></div>';
      p.innerHTML = html;
      openRes(0);
      $$('#pills button').forEach(function (b) { b.addEventListener('click', function () {
        $$('#pills button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        openRes(+b.dataset.i);
      }); });
    } else if (tab === 'past') {
      var fn = s.past && PAST[s.past];
      html = '<div class="pane glass"><h3>Past papers</h3><p class="sub">' + esc(s.name) + ' · ' + esc(s.code) + '</p>' +
        (fn ? fn() : '<div class="empty"><h3>Ainda sem links</h3><p>Os artefactos de ' + esc(s.name) + ' não trazem lista de past papers. Diz-me quais queres e eu junto aqui.</p></div>') + '</div>';
      p.innerHTML = html;
    } else if (tab === 'weak') {
      p.innerHTML = '<div class="pane glass"><div class="empty"><div class="radar"><i></i><i></i><i></i><span class="sw"></span><span class="pt"></span><span class="pt"></span><span class="pt"></span></div>' +
        '<h3>Ainda sem dados</h3><p>Responde a perguntas em Topics e os teus pontos fracos de ' + esc(s.name) + ' aparecem aqui.</p></div></div>';
    } else {
      p.innerHTML = tutorHtml(s);
      wireTutor(s);
    }
  }

  function openRes(i) {
    var r = cur.res[i], f = $('#frame'), load = $('#load');
    $$('#frame iframe').forEach(function (x) { x.remove(); });
    load.classList.remove('done');
    var ifr = document.createElement('iframe');
    ifr.title = cur.name + ' · ' + r.label; ifr.src = r.src; ifr.setAttribute('allow', 'clipboard-write');
    ifr.addEventListener('load', function () {
      try { if (r.enter) r.enter(ifr.contentWindow); } catch (e) {}
      try {
        var d = ifr.contentDocument, st = d.createElement('style');
        st.textContent = ':root{--accent:#6b7cff}@media (prefers-color-scheme:dark){:root{--accent:#8f9dff}}';
        d.head.appendChild(st);
      } catch (e) {}
      ifr.classList.add('on'); load.classList.add('done');
    });
    f.appendChild(ifr);
    $('#ext').href = r.src;
  }

  /* ------------------------------------------------------------------ tutor */
  function tutorHtml(s) {
    return '<div class="pane glass chat"><div class="msgs" id="msgs"></div><div>' +
      '<div class="chips" id="chips"><button type="button">Explica-me um tópico de ' + esc(s.name) + '</button><button type="button">Faz-me 3 perguntas de exame</button><button type="button">Corrige a minha resposta</button></div>' +
      '<form class="compose" id="compose"><input id="q" type="text" placeholder="Pergunta ao tutor de ' + esc(s.name) + '…" autocomplete="off" aria-label="Pergunta ao tutor"><button type="submit">Enviar</button></form>' +
      '<p class="note">Protótipo: o ecrã do tutor está feito, falta ligar a chave de API no fim.</p></div></div>';
  }
  function wireTutor(s) {
    var box = $('#msgs');
    function add(cls, html) { var d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; box.appendChild(d); d.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); return d; }
    function bot(text) {
      var t = add('bot', '<span class="typing"><i></i><i></i><i></i></span>');
      setTimeout(function () { t.textContent = text; }, reduce ? 0 : 1100);
    }
    bot('Olá! Sou o teu tutor de ' + s.name + '. Escolhe uma sugestão ou escreve a tua dúvida.');
    function ask(text) {
      if (!text.trim()) return;
      add('me', esc(text));
      bot('Ainda não estou ligado à API. Quando ligares a chave, respondo aqui com base nos teus Topics e Past papers de ' + s.name + '.');
    }
    $$('#chips button').forEach(function (b) { b.addEventListener('click', function () { ask(b.textContent); }); });
    $('#compose').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#q'); ask(i.value); i.value = ''; });
  }

  /* ---------------------------------------------------------------- routing */
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

  function swap(fn) {
    if (!reduce && document.startViewTransition) document.startViewTransition(fn); else fn();
  }

  function show(id) {
    ['hub', 'subject'].forEach(function (v) {
      var el = $('#' + v); el.hidden = v !== id;
      if (v === id) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
    });
    window.scrollTo(0, 0);
  }

  function route() {
    var m = (location.hash || '').match(/^#\/([a-z-]+)(?:\/([a-z]+))?/);
    var s = m && BY[m[1]];
    if (!s) { cur = null; swap(function () { setTheme(null); show('hub'); document.title = 'IGCSE Revision Studio'; }); return; }
    var tab = TABS.indexOf(m[2]) >= 0 ? m[2] : 'topics';
    swap(function () {
      var changed = cur !== s;
      cur = s; curTab = tab; setTheme(s);
      if (changed || $('#subject').hidden) {
        $('#sMono').textContent = s.mono; $('#sName').textContent = s.name; $('#sCode').textContent = s.code;
        show('subject');
      }
      document.title = s.name + ' · IGCSE Revision Studio';
      renderTab(tab);
    });
  }

  /* -------------------------------------------------------------------- init */
  buildHub();
  $('#backBtn').addEventListener('click', function () { go('#/'); });
  $$('#tabs button').forEach(function (b) { b.addEventListener('click', function () { go('#/' + cur.id + '/' + b.dataset.tab); }); });
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', moveInd);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);

  if (!reduce) {
    var spot = $('#spot'), tx = 0, ty = 0, raf = 0;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; spot.style.opacity = 1;
      if (!raf) raf = requestAnimationFrame(function () { spot.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)'; raf = 0; });
    }, { passive: true });
    document.addEventListener('pointerleave', function () { spot.style.opacity = 0; });
  }

  route();
})();
