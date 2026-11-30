(function(){
"use strict";
var $ = function(s, r){ return (r||document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function sget(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
function sset(k,v){ try { localStorage.setItem(k,v); } catch(e){} }

/* ---------- theme + recall ---------- */
var root = document.documentElement;
(function(){
  var saved = sget("theme");
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  $("#themeBtn").addEventListener("click", function(){
    var cur = root.getAttribute("data-theme");
    if (!cur) cur = (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next); sset("theme", next);
  });
  var rb = $("#recallBtn");
  rb.addEventListener("click", function(){
    var on = rb.getAttribute("aria-pressed") !== "true";
    rb.setAttribute("aria-pressed", on ? "true" : "false");
    document.body.classList.toggle("recall", on);
    if (!on) $$(".rc.shown").forEach(function(e){ e.classList.remove("shown"); });
  });
  document.addEventListener("click", function(e){
    var t = e.target.closest ? e.target.closest(".rc") : null;
    if (t && document.body.classList.contains("recall")) t.classList.toggle("shown");
  });
})();

/* ---------- tabs ---------- */
$$(".tab").forEach(function(b){
  b.addEventListener("click", function(){
    $$(".tab").forEach(function(x){ x.setAttribute("aria-selected", x === b ? "true" : "false"); });
    $$(".panel").forEach(function(p){ p.classList.toggle("hidden", p.id !== b.getAttribute("data-tab")); });
    window.scrollTo(0,0);
  });
});

/* ---------- legend ---------- */
$("#legend").innerHTML = Object.keys(TYPES).map(function(k){
  return '<span class="chip t-'+k+'"><span class="dot"></span>'+esc(TYPES[k].label)+'</span>';
}).join("");

/* ---------- poems ---------- */
var currentPoem = POEMS[0].id;
var activeTheme = null;

function renderThemeBar(){
  $("#themeBar").innerHTML = THEMES.map(function(t,i){
    return '<button class="theme-chip" data-i="'+i+'" aria-pressed="'+(activeTheme===i)+'">'+esc(t.t)+'</button>';
  }).join("");
  $$("#themeBar .theme-chip").forEach(function(b){
    b.addEventListener("click", function(){
      var i = +b.getAttribute("data-i");
      activeTheme = (activeTheme === i) ? null : i;
      renderThemeBar(); renderPoemBar();
    });
  });
}
function renderPoemBar(){
  $("#poemBar").innerHTML = POEMS.map(function(p){
    var dim = activeTheme !== null && THEMES[activeTheme].p.indexOf(p.id) < 0;
    return '<button class="pchip'+(dim?' dim':'')+'" role="tab" data-id="'+p.id+'" aria-selected="'+(p.id===currentPoem)+'">'+esc(p.short)+'</button>';
  }).join("");
  $$("#poemBar .pchip").forEach(function(b){
    b.addEventListener("click", function(){ currentPoem = b.getAttribute("data-id"); renderPoemBar(); renderPoem(); });
  });
}

var registry = [];
function partHtml(part){
  if (typeof part === "string") return esc(part);
  var i = registry.length;
  registry.push({ t: part[0], text: part[1], note: part[2] });
  return '<span class="a t-'+part[0]+'" tabindex="0" role="button" data-i="'+i+'">'+esc(part[1])+'</span>';
}
function annotatedPoem(p){
  var n = 0;
  return p.stanzas.map(function(st){
    return '<div class="stanza">' + st.map(function(line){
      n++;
      return '<div class="ln"><span class="n">'+n+'</span><span class="tx">'+line.map(partHtml).join("")+'</span></div>';
    }).join("") + '</div>';
  }).join("");
}

function norm(s){ return s.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').toLowerCase(); }
function fragmentsOf(k){
  var out = [], re = /[“"]([^”"]+)[”"]/g, m;
  while ((m = re.exec(k))){
    m[1].split(/…|\.\.\./).forEach(function(f){
      f = f.trim().replace(/[,.;:!?]+$/,"").trim();
      if (f.length >= 5) out.push(f);
    });
  }
  return out;
}
// Colours the user's pasted lines using the short key phrases from my annotations.
function colourPasted(p, text){
  var lines = text.replace(/\r/g,"").split("\n");
  var low = lines.map(norm);
  var marks = lines.map(function(){ return []; });
  var matchedAnn = {};
  p.anns.forEach(function(a, ai){
    fragmentsOf(a.k).forEach(function(f){
      var nf = norm(f), all = (nf === "for the");
      for (var li = 0; li < low.length; li++){
        var from = 0, idx;
        while ((idx = low[li].indexOf(nf, from)) >= 0){
          var end = idx + nf.length, clash = marks[li].some(function(m){ return idx < m.e && end > m.s; });
          if (!clash){ marks[li].push({ s: idx, e: end, ai: ai }); matchedAnn[ai] = true; if (!all) return; }
          from = end;
        }
      }
    });
  });
  var n = 0;
  var html = lines.map(function(line, li){
    if (!line.trim()) return '<div style="height:12px"></div>';
    n++;
    var ms = marks[li].sort(function(a,b){ return a.s - b.s; }), out = "", pos = 0;
    ms.forEach(function(m){
      out += esc(line.slice(pos, m.s));
      var i = registry.length, a = p.anns[m.ai];
      registry.push({ t: a.t, text: a.k, note: a.n });
      out += '<span class="a t-'+a.t+'" tabindex="0" role="button" data-i="'+i+'">'+esc(line.slice(m.s, m.e))+'</span>';
      pos = m.e;
    });
    out += esc(line.slice(pos));
    return '<div class="ln"><span class="n">'+n+'</span><span class="tx">'+out+'</span></div>';
  }).join("");
  return { html: html, matched: Object.keys(matchedAnn).length };
}

function listHtml(items){
  return items.map(function(a){
    return '<div class="ann t-'+a.t+'"><div class="h"><b>'+esc(TYPES[a.t].label)+'</b>'+(a.w?'<span class="w">'+esc(a.w)+'</span>':'')+'</div>'+
      (a.k?'<div class="k">'+esc(a.k)+'</div>':'')+'<p class="n rc">'+esc(a.n)+'</p></div>';
  }).join("");
}

function renderPoem(){
  var p = POEMS.filter(function(x){ return x.id === currentPoem; })[0];
  registry = [];
  var h = '';
  h += '<div class="card"><h2 style="margin-top:0">'+esc(p.title)+'</h2><p class="meta">'+esc(p.poet)+' · '+esc(p.meta)+'</p>';
  h += '<h3>Message</h3><p class="rc">'+esc(p.message)+'</p>';
  h += '<h3>Themes</h3><p>'+p.themes.map(function(t){ return '<span class="tag">'+esc(t)+'</span>'; }).join("")+'</p></div>';

  h += '<div class="card"><h3>Know in 20 seconds</h3><ol class="tight">'+p.recall.map(function(r){ return '<li class="rc">'+esc(r)+'</li>'; }).join("")+'</ol></div>';

  h += '<h2>The poem</h2>';
  if (p.full){
    h += '<div class="notepanel" id="notePanel"><b>Tap a coloured phrase</b><div>Each colour is a different kind of point: see the key at the top.</div></div>';
    h += '<div class="card poem">'+annotatedPoem(p)+'</div>';
  } else {
    var saved = sget("poem_"+p.id) || "";
    h += '<div class="warn">This poem is still under copyright, so I can’t copy it onto the page. Paste your own copy from your slides below and the page will colour in my annotations wherever the phrases match.</div>';
    h += '<textarea id="paste" placeholder="Paste the poem here, one line per line" aria-label="Paste the poem">'+esc(saved)+'</textarea>';
    h += '<div class="notepanel" id="notePanel"><b>Tap a coloured phrase</b><div>Each colour is a different kind of point.</div></div>';
    h += '<div class="card poem" id="pasted"></div><p class="small" id="pasteInfo"></p>';
  }

  h += '<h2>Annotations to learn</h2><p class="hint">'+(p.full ? 'Every highlighted phrase above, in order.' : 'Find these in your copy and highlight them in the matching colour.')+'</p>';
  h += '<div id="annList"></div>';

  h += '<div class="card"><h3>Structure, form and tone</h3><p class="rc"><b>Form:</b> '+esc(p.form || '')+'</p><p class="rc"><b>Tone:</b> '+esc(p.tone)+'</p></div>';

  if (!p.full){
    h += '<h2>Your four key quotes</h2><p class="hint">Your teacher’s task: four annotated quotes. Fill these from your own copy; they save on this device.</p>';
    for (var i=0;i<4;i++){
      h += '<div class="slot"><label>Quote '+(i+1)+'</label><input type="text" data-k="slot_'+p.id+'_'+i+'_q" placeholder="Short quote from your copy"><label>Technique and effect</label><input type="text" data-k="slot_'+p.id+'_'+i+'_n" placeholder="e.g. metaphor → shows… → makes the reader feel…"></div>';
    }
  }

  h += '<h2>How to analyse it</h2><div class="card"><ol class="tight">'+p.how.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ol></div>';
  if (POEM_IDEAS[p.id]) h += '<h2>Stand-out ideas</h2><div class="card"><p class="hint">Use two or three of these to push your answer past the basics.</p><ul class="tight">'+POEM_IDEAS[p.id].map(function(x){ return '<li class="rc">'+fmt(x)+'</li>'; }).join("")+'</ul></div>';
  h += '<h2>Model answer</h2><div class="card model"><div class="q">'+esc(p.q)+'</div><div class="rc">'+p.model.map(function(x){ return '<p>'+esc(x)+'</p>'; }).join("")+'</div></div>';
  h += '<p class="small">Try it first: write your own intro (3 sentences), then compare. Quotes in the model are fragments only, so check them against your copy.</p>';
  $("#poemView").innerHTML = h;

  if (p.full){
    var items = registry.map(function(r){ return { t: r.t, w: "", k: r.text, n: r.note }; });
    $("#annList").innerHTML = listHtml(items);
  } else {
    $("#annList").innerHTML = listHtml(p.anns);
    var ta = $("#paste");
    var draw = function(){
      var base = registry.length; // keep earlier registry intact
      var txt = ta.value; sset("poem_"+p.id, txt);
      if (!txt.trim()){ $("#pasted").innerHTML = '<span class="small">Your poem appears here.</span>'; $("#pasteInfo").textContent = ""; return; }
      var r = colourPasted(p, txt);
      $("#pasted").innerHTML = r.html;
      $("#pasteInfo").textContent = "Coloured " + r.matched + " of " + p.anns.length + " annotations. The rest are in the list below.";
    };
    ta.addEventListener("input", draw); draw();
    $$("#poemView input[data-k]").forEach(function(inp){
      inp.value = sget(inp.getAttribute("data-k")) || "";
      inp.addEventListener("input", function(){ sset(inp.getAttribute("data-k"), inp.value); });
    });
  }
}
function showNote(el){
  var r = registry[+el.getAttribute("data-i")]; if (!r) return;
  $$(".a.on").forEach(function(x){ x.classList.remove("on"); });
  el.classList.add("on");
  var panel = $("#notePanel"); if (!panel) return;
  panel.style.setProperty("--c","var(--"+r.t+")");
  panel.innerHTML = '<b>'+esc(TYPES[r.t].label)+'</b><div><i>'+esc(r.text)+'</i>: '+esc(r.note)+'</div>';
}
document.addEventListener("click", function(e){
  var el = e.target.closest ? e.target.closest(".a") : null;
  if (el) showNote(el);
});
document.addEventListener("keydown", function(e){
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("a")){ e.preventDefault(); showNote(e.target); }
});

/* ---------- TFA ---------- */
var tfaTheme = null;
function renderChapters(){
  $("#chapters").innerHTML = TFA_PARTS.map(function(part){
    return '<details open><summary>'+esc(part.name)+'</summary><p class="small">'+esc(part.note)+'</p><div class="card">'+
      part.chapters.map(function(c){
        var dim = tfaTheme && c[3].indexOf(tfaTheme) < 0;
        return '<div class="ch'+(dim?' dim':'')+'"><span class="no">'+c[0]+'</span><h4>'+esc(c[1])+'</h4><p>'+esc(c[2])+'</p><p>'+c[3].map(function(t){ return '<span class="tag">'+esc(t)+'</span>'; }).join("")+'</p></div>';
      }).join("") + '</div></details>';
  }).join("");
}
function renderTfaThemeBar(){
  $("#tfaThemeBar").innerHTML = TFA_THEMES.map(function(t){
    return '<button class="theme-chip" data-t="'+esc(t.t)+'" aria-pressed="'+(tfaTheme===t.t)+'">'+esc(t.t)+'</button>';
  }).join("");
  $$("#tfaThemeBar .theme-chip").forEach(function(b){
    b.addEventListener("click", function(){
      var t = b.getAttribute("data-t"); tfaTheme = (tfaTheme === t) ? null : t;
      renderTfaThemeBar(); renderChapters();
    });
  });
}
renderThemeBar(); renderPoemBar(); renderPoem();
renderTfaThemeBar(); renderChapters();

$("#tfaThemes").innerHTML = TFA_THEMES.map(function(t){
  return '<div class="card"><h3>'+esc(t.t)+'</h3><p class="rc">'+esc(t.d)+'</p><p class="small rc"><b>Evidence:</b> '+esc(t.ev)+'</p></div>';
}).join("");
$("#chars").innerHTML = TFA_CHARS.map(function(c){ return '<tr><td>'+esc(c[0])+'</td><td class="rc">'+esc(c[1])+'</td></tr>'; }).join("");
$("#quotes").innerHTML = TFA_QUOTES.map(function(q){
  return '<div class="qrow"><b>'+esc(q[0])+'</b> · '+esc(q[1])+'<div class="small rc">'+esc(q[2])+'</div></div>';
}).join("");
$("#method").innerHTML = TFA_METHOD.map(function(m){ return '<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td></tr>'; }).join("");
function modelBlock(m){ return '<div class="q">'+esc(m.q)+'</div>'+m.paras.map(function(x){ return '<p>'+esc(x)+'</p>'; }).join(""); }
$("#modelNovel").innerHTML = modelBlock(TFA_MODEL_NOVEL);
$("#modelExtract").innerHTML = modelBlock(TFA_MODEL_EXTRACT);
(function(){
  var h = "";
  for (var i=0;i<4;i++){
    h += '<div class="slot"><label>Quote '+(i+1)+'</label><input type="text" data-k="tfa_'+i+'_q" placeholder="Short quote from your copy (with chapter)"><label>What it shows</label><input type="text" data-k="tfa_'+i+'_n" placeholder="Technique → effect → theme"></div>';
  }
  $("#tfaSlots").innerHTML = h;
  $$("#tfaSlots input").forEach(function(inp){
    inp.value = sget(inp.getAttribute("data-k")) || "";
    inp.addEventListener("input", function(){ sset(inp.getAttribute("data-k"), inp.value); });
  });
})();

/* exam-day theme map */
$("#themeMap").innerHTML = THEMES.map(function(t){
  var names = t.p.map(function(id){ return POEMS.filter(function(p){ return p.id === id; })[0].short; }).join(", ");
  return '<tr><td>'+esc(t.t)+'</td><td>'+esc(names)+'</td></tr>';
}).join("");


/* ---------- generic blocks, phrase bank, extra ideas ---------- */
function fmt(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
function renderBlocks(blocks){
  return blocks.map(function(b){
    if (b.h) return '<h2>'+fmt(b.h)+'</h2>';
    if (b.h3) return '<h3>'+fmt(b.h3)+'</h3>';
    if (b.p) return '<p>'+fmt(b.p)+'</p>';
    if (b.ul) return '<ul class="tight">'+b.ul.map(function(x){ return '<li>'+fmt(x)+'</li>'; }).join("")+'</ul>';
    if (b.ol) return '<ol class="tight">'+b.ol.map(function(x){ return '<li>'+fmt(x)+'</li>'; }).join("")+'</ol>';
    if (b.table) return '<div class="card"><table class="tbl">'+b.table.map(function(r){ return '<tr><td>'+fmt(r[0])+'</td><td>'+fmt(r[1])+'</td></tr>'; }).join("")+'</table></div>';
    if (b.ex) return '<div class="qrow">'+fmt(b.ex)+'</div>';
    if (b.warn) return '<div class="warn">'+fmt(b.warn)+'</div>';
    return "";
  }).join("");
}
$("#litMethod").innerHTML = renderBlocks(LIT_METHOD);
$("#langMethod").innerHTML = renderBlocks(LANG_METHOD);
$("#tfaIdeas").innerHTML = TFA_IDEAS.map(function(x){ return '<li class="rc">'+fmt(x)+'</li>'; }).join("");

function renderPhrases(q){
  q = (q || "").trim().toLowerCase(); var out = "", total = 0;
  PHRASES.forEach(function(g){
    var items = g.i.filter(function(x){ return !q || x.toLowerCase().indexOf(q) >= 0 || g.g.toLowerCase().indexOf(q) >= 0; });
    if (!items.length) return; total += items.length;
    out += '<div class="card"><h3>'+esc(g.g)+'</h3><ul class="tight">'+items.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ul></div>';
  });
  $("#phraseList").innerHTML = out || '<p class="small">No phrases match. Try a shorter word.</p>';
}
$("#phraseSearch").addEventListener("input", function(e){ renderPhrases(e.target.value); });
renderPhrases("");

/* ---------- village animation ---------- */
var CAPTIONS = {
  1: "<b>Part One · Ch 1–13: Umuofia.</b> A strong, organised clan with courts, festivals and farming. Okonkwo rises, but his fear of weakness leads to Ikemefuna’s death, and then his accidental crime and exile.",
  2: "<b>Part Two · Ch 14–19: exile in Mbanta.</b> Seven years away. The old village fades from view while the first small church appears and Nwoye joins it.",
  3: "<b>Part Three · Ch 20–25: the return.</b> A bigger church and a colonial court. Cracks run through the clan. Okonkwo wants war, the clan will not fight, and he takes his own life."
};
var village = $("#village"), cap = $("#villageCaption"), playTimer = null;
var NAMES = { 1: "1 · Umuofia", 2: "2 · Exile", 3: "3 · Return" };
function setStage(n){
  village.setAttribute("data-stage", String(n));
  cap.innerHTML = CAPTIONS[n];
  $$("#stageBar button[data-s]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-s") === String(n) ? "true" : "false"); });
}
function stopPlay(){ if (playTimer){ clearTimeout(playTimer); playTimer = null; var pb = $("#playBtn"); if (pb) pb.textContent = "▶ Play story"; } }
function play(){
  var s = 1; setStage(1); $("#playBtn").textContent = "■ Stop";
  (function next(){
    playTimer = setTimeout(function(){
      s++; if (s > 3){ stopPlay(); return; }
      setStage(s); next();
    }, 4200);
  })();
}
$("#stageBar").innerHTML = [1,2,3].map(function(n){ return '<button data-s="'+n+'" aria-pressed="'+(n===1)+'">'+NAMES[n]+'</button>'; }).join("") + '<button id="playBtn">▶ Play story</button>';
$$("#stageBar button[data-s]").forEach(function(b){ b.addEventListener("click", function(){ stopPlay(); setStage(+b.getAttribute("data-s")); }); });
$("#playBtn").addEventListener("click", function(){ if (playTimer) stopPlay(); else play(); });
setStage(1);
})();
