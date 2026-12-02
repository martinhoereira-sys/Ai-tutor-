/* Re-keys the old magnetism extras to the new subtopic order (see data-solids-mag.js):
   m3 = induction only, m4 = transformers, m5 = National Grid. Loaded after the extra question files. */
(function(){
  const isTr = t => /transformer|step-|primary|secondary|ideal|turns ratio/i.test(t);
  const isGr = t => /grid|pylon|power station|transmi|high voltage/i.test(t);
  // Questions
  [window.EXTRA_Q, window.EXTRA_Q2].forEach(P => {
    if (!P) return;
    const o3 = P.m3 || [], o4 = P.m4 || [];
    P.m3 = []; P.m4 = []; P.m5 = [];
    o3.forEach(q => { const k = isTr(q.q) ? 'm4' : (isGr(q.q) ? 'm5' : 'm3'); P[k].push(q); });
    o4.forEach(q => { const k = isTr(q.q) ? 'm4' : 'm5'; P[k].push(q); });
  });
  // Diagrams and symbols (extras.js)
  if (window.EXTRA) {
    const old3 = EXTRA.m3 || {sym: [], diagrams: []}, old4 = EXTRA.m4 || {sym: [], diagrams: []};
    EXTRA.m5 = old4;
    EXTRA.m4 = {sym: old3.sym || [], diagrams: (old3.diagrams || []).filter(d => /transformer/i.test(d.title))};
    EXTRA.m3 = {sym: [], diagrams: (old3.diagrams || []).filter(d => !/transformer/i.test(d.title))};
  }
  // Teaching content (content-extra.js)
  if (window.CONTENT_ADD && CONTENT_ADD.m4) { CONTENT_ADD.m5 = CONTENT_ADD.m4; delete CONTENT_ADD.m4; }
  // Mark-scheme fixes (fix-marks.js): entries are [id, question start, marks, points]
  if (window.FIX_MARKS) FIX_MARKS.forEach(x => {
    if (x[0] === 'm3' || x[0] === 'm4') x[0] = isTr(x[1]) ? 'm4' : (isGr(x[1]) ? 'm5' : 'm3');
  });
})();
