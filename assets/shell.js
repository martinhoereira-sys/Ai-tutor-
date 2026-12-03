/* CS Revision Studio: login, plans and the Computer Science page.
   The Computer Science content itself is the original artifact, untouched, in /subjects/computer-science. */
(function () {
  'use strict';

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------------------------------------------------------------- storage */
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  var mem = { user: null, plan: null }; // fallback when storage is blocked
  function user() { return get('cs_user') || mem.user; }
  function plan() { return get('cs_plan') || mem.plan; }

  /* ------------------------------------------------------------------ plans */
  var PLANS = [
    { id: 'free', name: 'Free', price: '0 €', per: 'para sempre', desc: 'Só os past papers.',
      feats: ['Past papers de Computer Science', 'Mark schemes', 'Sem cartão'], cta: 'Continuar grátis' },
    { id: 'pro', name: 'Computer Science', price: '5 €', per: 'por mês', desc: 'A página completa de Computer Science.', hot: true,
      feats: ['10 tópicos com key words', 'Laboratórios interativos', 'Banco de perguntas com respostas', 'Past papers incluídos'], cta: 'Escolher por 5 €' }
  ];

  /* ------------------------------------------------------------ past papers */
  function row(title, sub, btns, i) {
    return '<div class="row" style="--i:' + i + '"><div><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div><div class="btns">' +
      btns.map(function (b) { return '<a class="lnk" href="' + esc(b[1]) + '" target="_blank" rel="noopener">' + esc(b[0]) + '</a>'; }).join('') + '</div></div>';
  }
  function pastHtml() {
    var U = 'https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0478_';
    var MON = { w24: 'November 2024', m24: 'March 2024', w23: 'November 2023' };
    function rows(list) {
      return '<div class="rows">' + list.map(function (x, i) {
        return row(MON[x[0]] + ' · Paper ' + x[1], 'Cambridge 0478', [['Question paper', U + x[0] + '_qp_' + x[1] + '.pdf'], ['Mark scheme', U + x[0] + '_ms_' + x[1] + '.pdf']], i);
      }).join('') + '</div>';
    }
    return '<div class="pane glass"><h3>Past papers</h3><p class="sub">Computer Science · Cambridge IGCSE 0478</p>' +
      '<h3 class="group-h">Official Cambridge</h3><div class="rows">' +
      row('0478 Syllabus 2023–2025', 'Cambridge International', [['Syllabus (PDF)', 'https://www.cambridgeinternational.org/Images/595424-2023-2025-syllabus.pdf']], 0) + '</div>' +
      '<h3 class="group-h">Paper 1 · Computer systems (tópicos 1 a 6)</h3>' + rows([['w24', 11], ['w24', 12], ['w24', 13], ['m24', 12], ['w23', 11], ['w23', 12], ['w23', 13]]) +
      '<h3 class="group-h">Paper 2 · Algorithms, programming and logic (tópicos 7, 9 e 10)</h3>' + rows([['w24', 21], ['w24', 22], ['w24', 23], ['m24', 22], ['w23', 21], ['w23', 22], ['w23', 23]]) +
      '</div>';
  }

  /* --------------------------------------------------------------- the site */
  var curTab = 'topics';

  function moveInd() {
    var b = $('#tabs [aria-selected="true"]'), ind = $('#ind');
    if (!b) return;
    ind.style.width = b.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + b.offsetLeft + 'px)';
  }

  function renderTab(tab) {
    var pro = plan() === 'pro', p = $('#panel');
    $$('#tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false'); });
    $('#lockIc').hidden = pro;
    $('#planPill').textContent = pro ? 'Plano 5 €' : 'Plano Free';
    moveInd();

    if (tab === 'topics' && pro) {
      p.innerHTML = '<div class="pane topics"><div class="frame" id="frame"><div class="load" id="load"><span>A carregar Computer Science</span></div></div>' +
        '<a class="open-ext" href="subjects/computer-science/index.html" target="_blank" rel="noopener">Abrir em ecrã inteiro ↗</a></div>';
      var ifr = document.createElement('iframe');
      ifr.title = 'Computer Science'; ifr.src = 'subjects/computer-science/index.html#t1';
      ifr.addEventListener('load', function () {
        try {
          var d = ifr.contentDocument, st = d.createElement('style');
          st.textContent = ':root{--accent:#6b7cff}@media (prefers-color-scheme:dark){:root{--accent:#8f9dff}}';
          d.head.appendChild(st);
        } catch (e) {}
        ifr.classList.add('on'); $('#load').classList.add('done');
      });
      $('#frame').appendChild(ifr);
    } else if (tab === 'topics') {
      p.innerHTML = '<div class="pane glass"><div class="empty"><div class="lockbig">🔒</div><h3>Computer Science está no plano de 5 €</h3>' +
        '<p>Tópicos, laboratórios interativos e banco de perguntas. No plano Free tens os past papers.</p>' +
        '<button class="cta" type="button" id="upsell">Ver planos</button></div></div>';
      $('#upsell').addEventListener('click', function () { go('plans'); });
    } else {
      p.innerHTML = pastHtml();
    }
  }

  /* ------------------------------------------------------------------ plans */
  function buildPlans() {
    var h1 = $('#plansTitle'), words = h1.dataset.text.split(' ');
    h1.innerHTML = words.map(function (w, i) {
      return '<span class="w' + (i === words.length - 1 ? ' grad' : '') + '"><span style="--i:' + i + '">' + esc(w) + '</span></span> ';
    }).join('');
    $('#plansLede').textContent = 'Sessão iniciada como ' + (user() || '') + '.';
    $('#planGrid').innerHTML = PLANS.map(function (pl, i) {
      var cur = plan() === pl.id;
      return '<article class="plan' + (pl.hot ? ' hot' : '') + '" style="--i:' + i + '">' +
        (pl.hot ? '<span class="badge-top">Mais completo</span>' : '') +
        '<h3>' + esc(pl.name) + '</h3><p class="pdesc">' + esc(pl.desc) + '</p>' +
        '<p class="price"><b>' + esc(pl.price) + '</b><span>' + esc(pl.per) + '</span></p>' +
        '<ul>' + pl.feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<button class="cta' + (pl.hot ? '' : ' ghost') + '" type="button" data-plan="' + pl.id + '">' + (cur ? 'Plano atual · abrir' : esc(pl.cta)) + '</button></article>';
    }).join('');
    $$('#planGrid [data-plan]').forEach(function (b) {
      b.addEventListener('click', function () {
        set('cs_plan', b.dataset.plan); mem.plan = b.dataset.plan;
        go(b.dataset.plan === 'pro' ? 'cs' : 'papers');
      });
    });
  }

  /* ------------------------------------------------------------------ login */
  var signup = false;
  function setMode(s) {
    signup = s;
    $('#authTitle').textContent = s ? 'Cria a tua conta' : 'Entra para estudar';
    $('#authBtn').textContent = s ? 'Criar conta' : 'Entrar';
    $('#authAsk').textContent = s ? 'Já tens conta?' : 'Ainda não tens conta?';
    $('#authSwap').textContent = s ? 'Entrar' : 'Criar conta';
    $('#pass').autocomplete = s ? 'new-password' : 'current-password';
    $('#authErr').hidden = true;
  }
  function wireLogin() {
    $('#authSwap').addEventListener('click', function () { setMode(!signup); });
    $('#authForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var em = $('#email').value.trim(), pw = $('#pass').value, err = $('#authErr');
      var msg = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) ? 'Escreve um email válido.' : pw.length < 6 ? 'A palavra-passe precisa de pelo menos 6 caracteres.' : '';
      if (msg) { err.textContent = msg; err.hidden = false; return; }
      set('cs_user', em); mem.user = em;
      go('plans');
    });
  }
  function logout() { set('cs_user', null); set('cs_plan', null); mem.user = null; mem.plan = null; go('home'); }

  /* ---------------------------------------------------------------- routing */
  function go(h) { var t = '#' + h; if (location.hash === t) route(); else location.hash = t; }
  function swap(fn) { if (!reduce && document.startViewTransition) document.startViewTransition(fn); else fn(); }
  function show(id) {
    ['home', 'login', 'plans', 'subject'].forEach(function (v) {
      var el = $('#' + v); el.hidden = v !== id;
      if (v === id) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
    });
    window.scrollTo(0, 0);
  }
  function route() {
    var h = (location.hash || '').replace('#', '');
    var u = user();
    if (!u) { if (['home', 'login', 'signup'].indexOf(h) < 0) h = 'home'; }
    else {
      if (!h) h = 'plans';
      if (h === 'login' || h === 'signup') h = 'plans';
      if ((h === 'cs' || h === 'papers') && !plan()) h = 'plans';
    }
    swap(function () {
      if (h === 'home') { buildHome(); show('home'); document.title = 'CS Revision Studio'; }
      else if (h === 'login' || h === 'signup') { setMode(h === 'signup'); show('login'); document.title = (h === 'signup' ? 'Sign up' : 'Log in') + ' · CS Revision Studio'; }
      else if (h === 'plans') { buildPlans(); show('plans'); document.title = 'Planos · CS Revision Studio'; }
      else { show('subject'); document.title = 'Computer Science · CS Revision Studio'; renderTab(h === 'cs' ? 'topics' : 'past'); }
    });
  }

  /* ------------------------------------------------------------------- home */
  var bitsTimer = null;
  function buildHome() {
    var h1 = $('#landTitle');
    if (!h1.dataset.done) {
      var words = h1.dataset.text.split(' ');
      h1.innerHTML = words.map(function (w, i) {
        return '<span class="w' + (i >= words.length - 2 ? ' grad' : '') + '"><span style="--i:' + i + '">' + esc(w) + '</span></span> ';
      }).join('');
      h1.dataset.done = '1';
    }
    var li = !!user();
    $('#navLogin').textContent = li ? 'Os meus planos' : 'Log in';
    $('#navLogin').dataset.go = li ? 'plans' : 'login';
    $('#navSignup').hidden = li;
    // animated register in the mock window
    var box = $('#mockBits');
    if (!box.children.length) {
      for (var i = 0; i < 8; i++) { var b = document.createElement('span'); b.textContent = '0'; box.appendChild(b); }
    }
    var bits = $$('#mockBits span'), val = 77;
    function paint() {
      bits.forEach(function (b, i) { var on = (val >> (7 - i)) & 1; b.textContent = on; b.className = on ? 'on' : ''; });
      $('#mDen').textContent = val; $('#mHex').textContent = ('0' + val.toString(16).toUpperCase()).slice(-2);
    }
    paint();
    clearInterval(bitsTimer);
    if (!reduce) bitsTimer = setInterval(function () { val = (val + 37 + ((Math.random() * 40) | 0)) % 256; paint(); }, 1700);
  }

  /* ------------------------------------------------------------------- init */
  wireLogin();
  $$('[data-go]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); go(b.dataset.go); }); });
  $('#howBtn').addEventListener('click', function () { $('#how').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); });
  $$('#tabs button').forEach(function (b) { b.addEventListener('click', function () { go(b.dataset.tab === 'topics' ? 'cs' : 'papers'); }); });
  $('#changePlan').addEventListener('click', function () { go('plans'); });
  $('#logoutBtn1').addEventListener('click', logout);
  $('#logoutBtn2').addEventListener('click', logout);
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', moveInd);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);

  if (!reduce) {
    var spot = $('#spot'), tx = 0, ty = 0, raf = 0;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; spot.style.opacity = 1;
      if (!raf) raf = requestAnimationFrame(function () { spot.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)'; raf = 0; });
    }, { passive: true });
  }

  route();
})();
