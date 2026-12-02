/* Extra content per subtopic: symbol definitions (shown BEFORE formulas) and diagrams.
   Animated diagrams use SVG animateMotion, so the dots keep moving with no JavaScript. */
(function(){

  const DOT = (path, dur, begin, col) =>
    '<circle r="5" fill="' + (col || '#ffd166') + '"><animateMotion dur="' + dur + '" repeatCount="indefinite" begin="' + begin + '" path="' + path + '"/></circle>';

  const SERIES_PATH = 'M60 40 H280 V160 H60 Z';
  const SERIES = '<svg viewBox="0 0 340 200" role="img" aria-label="Series circuit with animated flow of charge">' +
    '<path d="' + SERIES_PATH + '" fill="none" stroke="#a9b8d6" stroke-width="2"/>' +
    '<line x1="46" y1="80" x2="74" y2="80" stroke="#ffd166" stroke-width="4"/><line x1="54" y1="92" x2="66" y2="92" stroke="#ffd166" stroke-width="2"/>' +
    '<text x="14" y="100" fill="#ffd166" font-size="11">cell</text>' +
    '<rect x="140" y="32" width="60" height="16" fill="#1d2f52" stroke="#5fd3ff" stroke-width="2"/><text x="146" y="26" fill="#5fd3ff" font-size="11">resistor</text>' +
    '<circle cx="280" cy="100" r="12" fill="none" stroke="#ffd166" stroke-width="2"/><path d="M273 93 L287 107 M287 93 L273 107" stroke="#ffd166"/><text x="296" y="104" fill="#ffd166" font-size="11">lamp</text>' +
    '<circle cx="170" cy="160" r="11" fill="none" stroke="#7be0a4" stroke-width="2"/><text x="165" y="165" fill="#7be0a4" font-size="12" font-weight="700">A</text>' +
    DOT(SERIES_PATH, '4s', '0s') + DOT(SERIES_PATH, '4s', '-1.33s') + DOT(SERIES_PATH, '4s', '-2.67s') +
    '<text x="10" y="192" fill="#a9b8d6" font-size="11">Yellow dots = flow of charge. Same current everywhere in a series loop.</text></svg>';

  const PARALLEL = '<svg viewBox="0 0 340 200" role="img" aria-label="Parallel circuit with animated flow, more current in the smaller resistor">' +
    '<path d="M60 40 V110 M280 40 V110 M60 40 H280 M60 110 H280" fill="none" stroke="#a9b8d6" stroke-width="2"/>' +
    '<rect x="150" y="32" width="60" height="16" fill="#1d2f52" stroke="#5fd3ff" stroke-width="2"/><text x="150" y="24" fill="#5fd3ff" font-size="11">R1 = 6 Ω</text>' +
    '<circle cx="170" cy="110" r="11" fill="none" stroke="#ffd166" stroke-width="2"/><text x="150" y="134" fill="#ffd166" font-size="11">R2 = 3 Ω</text>' +
    DOT('M60 40 H280', '3s', '0s', '#ffd166') + DOT('M60 40 H280', '3s', '-1.5s', '#ffd166') +
    DOT('M60 110 H280', '1.5s', '0s', '#7be0a4') + DOT('M60 110 H280', '1.5s', '-0.375s', '#7be0a4') + DOT('M60 110 H280', '1.5s', '-0.75s', '#7be0a4') + DOT('M60 110 H280', '1.5s', '-1.125s', '#7be0a4') +
    '<text x="10" y="186" fill="#a9b8d6" font-size="11">Each branch gets the full supply voltage. Smaller R = more current (more green dots).</text></svg>';

  const DIODE = '<svg viewBox="0 0 340 200" role="img" aria-label="Diode I–V graph">' +
    '<line x1="40" y1="180" x2="320" y2="180" stroke="#a9b8d6"/><line x1="40" y1="20" x2="40" y2="180" stroke="#a9b8d6"/>' +
    '<path d="M40 180 H170 Q190 170 200 100 L215 40" fill="none" stroke="#5fd3ff" stroke-width="3"/>' +
    '<text x="250" y="196" fill="#a9b8d6" font-size="11">voltage V</text><text x="4" y="30" fill="#a9b8d6" font-size="11">current I</text>' +
    '<text x="150" y="162" fill="#ffd166" font-size="11">knee ≈ 0.6 V</text>' +
    '<text x="50" y="150" fill="#a9b8d6" font-size="11">almost no current here</text></svg>';

  const MAINS = '<svg viewBox="0 0 340 200" role="img" aria-label="UK mains wire colours">' +
    '<rect x="20" y="30" width="300" height="34" fill="#7a4a2a"/><text x="30" y="52" fill="#fff" font-size="13">LIVE (brown): about 230 V, current comes in</text>' +
    '<rect x="20" y="80" width="300" height="34" fill="#2a4f9a"/><text x="30" y="102" fill="#fff" font-size="13">NEUTRAL (blue): current returns, about 0 V</text>' +
    '<rect x="20" y="130" width="300" height="34" fill="#4f9a3a"/><text x="30" y="152" fill="#fff" font-size="13">EARTH (green and yellow): safety wire</text></svg>';

  const DT = '<svg viewBox="0 0 340 200" role="img" aria-label="Distance–time graph">' +
    '<line x1="40" y1="180" x2="320" y2="180" stroke="#a9b8d6"/><line x1="40" y1="20" x2="40" y2="180" stroke="#a9b8d6"/>' +
    '<path d="M40 180 L160 60 H200 L300 20" fill="none" stroke="#5fd3ff" stroke-width="3"/>' +
    '<text x="90" y="120" fill="#ffd166" font-size="11">moving (steeper = faster)</text>' +
    '<text x="200" y="50" fill="#7be0a4" font-size="11">stopped (flat)</text>' +
    '<text x="250" y="60" fill="#ff8a8a" font-size="11">slower</text>' +
    '<text x="290" y="196" fill="#a9b8d6" font-size="11">time</text><text x="4" y="30" fill="#a9b8d6" font-size="11">distance</text></svg>';

  const FBD = '<svg viewBox="0 0 340 200" role="img" aria-label="Free-body diagram of a trolley">' +
    '<rect x="130" y="80" width="80" height="40" fill="#1d2f52" stroke="#a9b8d6"/><text x="142" y="105" fill="#fff" font-size="12">2.0 kg</text>' +
    '<line x1="210" y1="100" x2="300" y2="100" stroke="#ffd166" stroke-width="3"/><polygon points="300,100 290,94 290,106" fill="#ffd166"/><text x="236" y="90" fill="#ffd166" font-size="12">6.0 N</text>' +
    '<line x1="130" y1="100" x2="60" y2="100" stroke="#ff8a8a" stroke-width="3"/><polygon points="60,100 70,94 70,106" fill="#ff8a8a"/><text x="54" y="128" fill="#ff8a8a" font-size="12">friction 2.0 N</text>' +
    '<text x="10" y="22" fill="#a9b8d6" font-size="11">Resultant = 6.0 − 2.0 = 4.0 N to the right</text></svg>';

  const WAVE = '<svg viewBox="0 0 340 200" role="img" aria-label="Transverse wave">' +
    '<line x1="20" y1="100" x2="320" y2="100" stroke="#a9b8d6" stroke-dasharray="4 4"/>' +
    '<path d="M20 100 C40 40 60 40 80 100 S120 160 140 100 S180 40 200 100 S240 160 260 100 S300 40 320 100" fill="none" stroke="#5fd3ff" stroke-width="3"/>' +
    '<text x="20" y="30" fill="#a9b8d6" font-size="11">amplitude: rest line to crest</text>' +
    '<text x="20" y="190" fill="#ffd166" font-size="11">wavelength λ: distance from one crest to the next. Vibration is at right angles to travel (transverse).</text></svg>';

  const SPECTRUM = (function(){
    const cols = ['#444', '#666', '#a33', '#8ef', '#6a4bff', '#bbb', '#eee'];
    const names = ['radio', 'micro', 'IR', 'visible', 'UV', 'X-ray', 'gamma'];
    let s = '<svg viewBox="0 0 340 200" role="img" aria-label="Electromagnetic spectrum">';
    names.forEach((n, i) => {
      s += '<rect x="' + (10 + i * 47) + '" y="50" width="44" height="60" fill="' + cols[i] + '"/>';
      s += '<text x="' + (12 + i * 47) + '" y="128" fill="#a9b8d6" font-size="10">' + n + '</text>';
    });
    s += '<line x1="10" y1="160" x2="330" y2="160" stroke="#ffd166" stroke-width="2"/><polygon points="330,160 320,154 320,166" fill="#ffd166"/>';
    s += '<text x="10" y="180" fill="#ffd166" font-size="11">increasing frequency, decreasing wavelength</text></svg>';
    return s;
  })();

  const ENERGY = '<svg viewBox="0 0 340 200" role="img" aria-label="Energy bars">' +
    '<rect x="40" y="30" width="60" height="150" fill="#ffd166" fill-opacity=".6"/><text x="36" y="22" fill="#ffd166" font-size="11">input 100 J</text>' +
    '<rect x="200" y="30" width="60" height="120" fill="#7be0a4" fill-opacity=".6"/><text x="196" y="22" fill="#7be0a4" font-size="11">useful 80 J</text>' +
    '<rect x="200" y="150" width="60" height="30" fill="#ff8a8a" fill-opacity=".6"/><text x="196" y="196" fill="#ff8a8a" font-size="11">wasted 20 J</text></svg>';

  const MAGNET = '<svg viewBox="0 0 340 200" role="img" aria-label="Field lines around a bar magnet">' +
    '<path d="M120 100 C70 30 270 30 220 100" fill="none" stroke="#5fd3ff" stroke-width="2"/>' +
    '<path d="M120 100 C70 170 270 170 220 100" fill="none" stroke="#5fd3ff" stroke-width="2"/>' +
    '<path d="M120 100 C40 60 300 60 220 100" fill="none" stroke="#5fd3ff" stroke-width="2" stroke-opacity=".6"/>' +
    '<path d="M120 100 C40 140 300 140 220 100" fill="none" stroke="#5fd3ff" stroke-width="2" stroke-opacity=".6"/>' +
    '<rect x="120" y="82" width="50" height="36" fill="#c0392b"/><rect x="170" y="82" width="50" height="36" fill="#2a6fc0"/>' +
    '<text x="140" y="106" fill="#fff" font-size="14" font-weight="700">N</text><text x="192" y="106" fill="#fff" font-size="14" font-weight="700">S</text>' +
    '<text x="10" y="190" fill="#a9b8d6" font-size="11">Field lines point N → S outside the magnet. Closer lines = stronger field.</text></svg>';

  const TRANSFORMER = '<svg viewBox="0 0 340 200" role="img" aria-label="Transformer with iron core">' +
    '<rect x="110" y="40" width="120" height="16" fill="#a9b8d6"/><rect x="110" y="144" width="120" height="16" fill="#a9b8d6"/>' +
    '<rect x="150" y="56" width="40" height="88" fill="#2a3d63"/>' +
    '<rect x="60" y="56" width="50" height="88" fill="none" stroke="#5fd3ff" stroke-width="6" stroke-dasharray="6 4"/>' +
    '<rect x="230" y="56" width="50" height="88" fill="none" stroke="#7be0a4" stroke-width="6" stroke-dasharray="6 4"/>' +
    '<text x="40" y="180" fill="#5fd3ff" font-size="11">primary: Np turns, Vp</text>' +
    '<text x="200" y="180" fill="#7be0a4" font-size="11">secondary: Ns turns, Vs</text></svg>';

  const GRID = (function(){
    const boxes = [['Power station', '#a9b8d6'], ['step-up', '#7be0a4'], ['cables: high V, low I', '#5fd3ff'], ['step-down', '#7be0a4'], ['home: 230 V', '#ffd166']];
    let s = '<svg viewBox="0 0 340 200" role="img" aria-label="National Grid chain">';
    boxes.forEach((b, i) => {
      const x = 5 + i * 67;
      s += '<rect x="' + x + '" y="80" width="60" height="50" rx="6" fill="#1d2f52" stroke="' + b[1] + '"/>';
      s += '<text x="' + (x + 5) + '" y="108" fill="#fff" font-size="9">' + b[0] + '</text>';
      if (i < 4) s += '<line x1="' + (x + 60) + '" y1="105" x2="' + (x + 67) + '" y2="105" stroke="#ffd166" stroke-width="2"/>';
    });
    s += DOT('M35 105 H300', '4s', '0s') + DOT('M35 105 H300', '4s', '-1.33s') + DOT('M35 105 H300', '4s', '-2.67s');
    s += '<text x="10" y="170" fill="#a9b8d6" font-size="11">Energy flows left to right. High voltage on the cables keeps the current low.</text></svg>';
    return s;
  })();

  const PENETRATION = '<svg viewBox="0 0 340 200" role="img" aria-label="Penetration of alpha, beta and gamma">' +
    '<text x="20" y="22" fill="#a9b8d6" font-size="11">alpha: stopped by paper</text>' +
    '<rect x="120" y="28" width="4" height="24" fill="#fff"/>' +
    '<text x="20" y="82" fill="#a9b8d6" font-size="11">beta: stopped by a few mm of aluminium</text>' +
    '<rect x="200" y="88" width="10" height="24" fill="#a9b8d6"/>' +
    '<text x="20" y="142" fill="#a9b8d6" font-size="11">gamma: needs thick lead</text>' +
    '<rect x="280" y="148" width="30" height="24" fill="#666"/>' +
    DOT('M20 40 H110', '2s', '0s', '#ff8a8a') + DOT('M20 100 H190', '2.5s', '0s', '#ffd166') + DOT('M20 160 H330', '3s', '0s', '#7be0a4') +
    '</svg>';

  const ORBIT = '<svg viewBox="0 0 340 200" role="img" aria-label="Animated orbit">' +
    '<circle cx="170" cy="100" r="70" fill="none" stroke="#a9b8d6" stroke-dasharray="4 4"/>' +
    '<circle cx="170" cy="100" r="16" fill="#ffd166"/><text x="160" y="104" font-size="10" fill="#0F1A2E">star</text>' +
    '<circle r="6" fill="#5fd3ff"><animateMotion dur="5s" repeatCount="indefinite" path="M240 100 A70 70 0 1 1 100 100 A70 70 0 1 1 240 100"/></circle>' +
    '<text x="10" y="190" fill="#a9b8d6" font-size="11">Planet moves at (almost) constant speed but is always accelerating towards the star.</text></svg>';

  function boxRow(y, labels, col){
    let s = '';
    labels.forEach((l, i) => {
      const x = 8 + i * 84;
      s += '<rect x="' + x + '" y="' + y + '" width="72" height="40" rx="6" fill="#1d2f52" stroke="' + col + '"/>';
      s += '<text x="' + (x + 5) + '" y="' + (y + 24) + '" fill="#fff" font-size="10">' + l + '</text>';
      if (i < labels.length - 1) s += '<line x1="' + (x + 72) + '" y1="' + (y + 20) + '" x2="' + (x + 84) + '" y2="' + (y + 20) + '" stroke="' + col + '" stroke-width="2"/>';
    });
    return s;
  }
  const LIFE = '<svg viewBox="0 0 340 200" role="img" aria-label="Life cycle flow charts">' +
    '<text x="8" y="20" fill="#ffd166" font-size="11">Sun-like star</text>' + boxRow(26, ['main sequence', 'red giant', 'planetary nebula', 'white dwarf'], '#ffd166') +
    '<text x="8" y="112" fill="#ff8a8a" font-size="11">massive star</text>' + boxRow(118, ['main sequence', 'red supergiant', 'supernova', 'neutron star or black hole'], '#ff8a8a') +
    '</svg>';

  const REFR = '<svg viewBox="0 0 340 200" role="img" aria-label="Refraction from air into glass, angles measured from the normal">' +
    '<rect x="0" y="110" width="340" height="90" fill="#1d2f52"/>' +
    '<text x="250" y="130" fill="#a9b8d6" font-size="11">glass (denser)</text>' +
    '<text x="250" y="28" fill="#a9b8d6" font-size="11">air (less dense)</text>' +
    '<line x1="0" y1="110" x2="340" y2="110" stroke="#a9b8d6" stroke-width="2"/>' +
    '<line x1="170" y1="10" x2="170" y2="190" stroke="#a9b8d6" stroke-dasharray="4 4"/>' +
    '<text x="176" y="20" fill="#a9b8d6" font-size="10">normal</text>' +
    '<line x1="106" y1="46" x2="170" y2="110" stroke="#ffd166" stroke-width="3"/>' +
    '<line x1="170" y1="110" x2="203" y2="172" stroke="#5fd3ff" stroke-width="3"/>' +
    '<path d="M170 80 A30 30 0 0 0 149 89" fill="none" stroke="#ffd166" stroke-width="2"/>' +
    '<text x="108" y="84" fill="#ffd166" font-size="11">i = 45°</text>' +
    '<path d="M170 140 A30 30 0 0 1 184 137" fill="none" stroke="#5fd3ff" stroke-width="2"/>' +
    '<text x="192" y="152" fill="#5fd3ff" font-size="11">r = 28°</text>' +
    '<text x="8" y="190" fill="#a9b8d6" font-size="10">Both angles are measured from the NORMAL, not from the surface. Entering glass: r is smaller than i.</text></svg>';

  const TIR = '<svg viewBox="0 0 340 200" role="img" aria-label="Total internal reflection inside glass">' +
    '<rect x="0" y="0" width="340" height="110" fill="#1d2f52"/>' +
    '<text x="250" y="28" fill="#a9b8d6" font-size="11">glass (denser)</text>' +
    '<text x="250" y="130" fill="#a9b8d6" font-size="11">air (less dense)</text>' +
    '<line x1="0" y1="110" x2="340" y2="110" stroke="#a9b8d6" stroke-width="2"/>' +
    '<line x1="170" y1="10" x2="170" y2="190" stroke="#a9b8d6" stroke-dasharray="4 4"/>' +
    '<text x="176" y="20" fill="#a9b8d6" font-size="10">normal</text>' +
    '<line x1="92" y1="65" x2="170" y2="110" stroke="#ffd166" stroke-width="3"/>' +
    '<line x1="170" y1="110" x2="248" y2="65" stroke="#7be0a4" stroke-width="3"/>' +
    '<path d="M170 80 A30 30 0 0 0 144 95" fill="none" stroke="#ffd166" stroke-width="2"/>' +
    '<text x="40" y="100" fill="#ffd166" font-size="11">i = 60° (above c = 42°)</text>' +
    '<path d="M170 80 A30 30 0 0 1 196 95" fill="none" stroke="#7be0a4" stroke-width="2"/>' +
    '<text x="200" y="100" fill="#7be0a4" font-size="11">reflected, same angle</text>' +
    '<text x="8" y="190" fill="#a9b8d6" font-size="10">Total internal reflection: all light reflects back into the glass. Angles from the normal.</text></svg>';

  const CRIT = '<svg viewBox="0 0 340 200" role="img" aria-label="Critical angle: refracted ray at 90 degrees along the surface">' +
    '<rect x="0" y="0" width="340" height="110" fill="#1d2f52"/>' +
    '<text x="250" y="28" fill="#a9b8d6" font-size="11">glass (denser)</text>' +
    '<text x="250" y="130" fill="#a9b8d6" font-size="11">air (less dense)</text>' +
    '<line x1="0" y1="110" x2="340" y2="110" stroke="#a9b8d6" stroke-width="2"/>' +
    '<line x1="170" y1="10" x2="170" y2="190" stroke="#a9b8d6" stroke-dasharray="4 4"/>' +
    '<text x="176" y="20" fill="#a9b8d6" font-size="10">normal</text>' +
    '<line x1="110" y1="43" x2="170" y2="110" stroke="#ffd166" stroke-width="3"/>' +
    '<line x1="170" y1="110" x2="330" y2="110" stroke="#7be0a4" stroke-width="3"/>' +
    '<path d="M170 80 A30 30 0 0 0 150 88" fill="none" stroke="#ffd166" stroke-width="2"/>' +
    '<text x="60" y="86" fill="#ffd166" font-size="11">i = c = 42°</text>' +
    '<path d="M170 140 A30 30 0 0 0 200 110" fill="none" stroke="#7be0a4" stroke-width="2"/>' +
    '<text x="204" y="140" fill="#7be0a4" font-size="11">r = 90°</text>' +
    '<text x="8" y="190" fill="#a9b8d6" font-size="10">At the critical angle the refracted ray travels along the surface (r = 90°).</text></svg>';

  const HOOKE_EX = '<svg viewBox="0 0 340 200" role="img" aria-label="Example force-extension graph: straight line through the origin, then a curve after the limit of proportionality">' +
    '<line x1="45" y1="170" x2="320" y2="170" stroke="#a9b8d6"/><line x1="45" y1="30" x2="45" y2="170" stroke="#a9b8d6"/>' +
    '<text x="45" y="184" fill="#a9b8d6" font-size="10" text-anchor="middle">0</text>' +
    '<text x="99" y="184" fill="#a9b8d6" font-size="10" text-anchor="middle">0.1</text><text x="153" y="184" fill="#a9b8d6" font-size="10" text-anchor="middle">0.2</text>' +
    '<text x="207" y="184" fill="#a9b8d6" font-size="10" text-anchor="middle">0.3</text><text x="261" y="184" fill="#a9b8d6" font-size="10" text-anchor="middle">0.4</text><text x="315" y="184" fill="#a9b8d6" font-size="10" text-anchor="middle">0.5</text>' +
    '<text x="38" y="173" fill="#a9b8d6" font-size="10" text-anchor="end">0</text><text x="38" y="138" fill="#a9b8d6" font-size="10" text-anchor="end">5</text>' +
    '<text x="38" y="103" fill="#a9b8d6" font-size="10" text-anchor="end">10</text><text x="38" y="68" fill="#a9b8d6" font-size="10" text-anchor="end">15</text><text x="38" y="33" fill="#a9b8d6" font-size="10" text-anchor="end">20</text>' +
    '<text x="182" y="198" fill="#fff" font-size="11" text-anchor="middle">Extension x (m)</text>' +
    '<text x="12" y="100" fill="#fff" font-size="11" text-anchor="middle" transform="rotate(-90 12 100)">Force F (N)</text>' +
    '<text x="62" y="78" fill="#5fd3ff" font-size="10">Straight line: Hooke’s law applies</text>' +
    '<text x="170" y="62" fill="#ff8fa3" font-size="10">Curve: Hooke’s law no longer applies</text>' +
    '<line x1="153" y1="170" x2="153" y2="114" stroke="#ff8fa3" stroke-dasharray="4 3"/><text x="157" y="150" fill="#ff8fa3" font-size="9">limit</text>' +
    '<path d="M45 170 L153 114 Q220 95 288 86" fill="none" stroke="#5fd3ff" stroke-width="2"/>' +
    '<line x1="126" y1="170" x2="126" y2="128" stroke="#ffd166" stroke-dasharray="4 3"/><line x1="45" y1="128" x2="126" y2="128" stroke="#ffd166" stroke-dasharray="4 3"/>' +
    '<circle cx="126" cy="128" r="4" fill="#ffd166"/>' +
    '<text x="118" y="121" fill="#ffd166" font-size="10" text-anchor="end">6 N, 0.15 m</text>' +
    '</svg>';

  window.EXTRA = {
    f6: {sym:[['F','force applied to the spring (N)'],['x','extension (m): how far the spring has stretched from its natural length. x = length − original length'],['k','spring constant (N/m): how stiff the spring is. It is the gradient of the force–extension graph. Bigger k = harder to stretch']],
         diagrams:[{title:'Example graph: F = 6 N gives x = 0.15 m, so k = 40 N/m', svg:HOOKE_EX}]},
    f1: {sym:[['v','speed (m/s)'],['s','distance (m)'],['t','time (s)']],
         diagrams:[{title:'Distance–time graph: read the slope', svg:DT}]},
    f2: {sym:[['F','resultant force (N)'],['m','mass (kg)'],['a','acceleration (m/s²)'],['u, v','initial and final velocity (m/s)'],['s','distance (m)'],['t','time (s)']],
         diagrams:[{title:'Free-body diagram', svg:FBD}]},
    f3: {sym:[['W','weight (N)'],['m','mass (kg)'],['g','gravitational field strength (N/kg)']], diagrams:[]},
    f4: {sym:[['p','momentum (kg m/s)'],['m','mass (kg)'],['v','velocity (m/s)'],['F','force (N)'],['d','perpendicular distance from pivot (m)']], diagrams:[]},
    e1: {sym:[['V','voltage (V)'],['I','current (A)'],['R','resistance (Ω)'],['Q','charge (C)'],['t','time (s)']],
         diagrams:[{title:'Series circuit: watch the current flow', svg:SERIES},{title:'Diode I–V graph', svg:DIODE}]},
    e2: {sym:[['R1, R2','resistances (Ω)'],['R(total)','total resistance (Ω)'],['I1, I2','currents in each branch (A)']],
         diagrams:[{title:'Parallel circuit: the branches share the current', svg:PARALLEL}]},
    e3: {sym:[['P','power (W)'],['E','energy transferred (J)'],['V','voltage (V)'],['I','current (A)'],['t','time (s)']], diagrams:[]},
    e4: {sym:[['I','current (A)'],['fuse rating','the maximum current the fuse allows (A)']],
         diagrams:[{title:'Mains wires (UK colours)', svg:MAINS}]},
    w1: {sym:[['v','wave speed (m/s)'],['f','frequency (Hz)'],['λ','wavelength (m)'],['T','time period (s)']],
         diagrams:[{title:'A transverse wave', svg:WAVE}]},
    w2: {sym:[['n','refractive index (no units)'],['i','angle of incidence (°), from the normal'],['r','angle of refraction (°), from the normal']],
         diagrams:[{title:'Where the angles are measured', svg:REFR}]},
    w3: {sym:[['c','critical angle (°), from the normal'],['n','refractive index (no units)']],
         diagrams:[{title:'Critical angle: refracted ray at 90°', svg:CRIT}, {title:'Total internal reflection (glass to air)', svg:TIR}]},
    w4: {sym:[['c','speed of light, 3.0 × 10⁸ m/s'],['f','frequency (Hz)'],['λ','wavelength (m)']],
         diagrams:[{title:'The electromagnetic spectrum', svg:SPECTRUM}]},
    n1: {sym:[['KE','kinetic energy (J)'],['m','mass (kg)'],['v','speed (m/s)'],['GPE','gravitational potential energy (J)'],['g','gravitational field strength (N/kg)'],['h','height (m)']], diagrams:[]},
    n2: {sym:[['P','power (W)'],['E','energy (J)'],['t','time (s)'],['ΔQ','thermal energy (J)'],['c','specific heat capacity (J/kg °C)'],['ΔT','temperature change (°C)']],
         diagrams:[{title:'Energy in and out (100 J in, 80 J useful)', svg:ENERGY}]},
    n3: {sym:[], diagrams:[]},
    n4: {sym:[['ΔQ','thermal energy (J)'],['m','mass (kg)'],['c','specific heat capacity (J/kg °C)'],['ΔT','temperature change (°C)']], diagrams:[]},
    s1: {sym:[['ρ','density (kg/m³)'],['m','mass (kg)'],['V','volume (m³)']], diagrams:[]},
    s2: {sym:[['p','pressure (Pa)'],['F','force (N)'],['A','area (m²)'],['h','depth (m)'],['ρ','density (kg/m³)'],['g','gravitational field strength (N/kg)']], diagrams:[]},
    s3: {sym:[['p','pressure (Pa)'],['V','volume (cm³ or m³)'],['T','temperature (K)'],['1, 2','initial and final values']], diagrams:[]},
    m1: {sym:[], diagrams:[{title:'Field lines around a bar magnet', svg:MAGNET}]},
    m2: {sym:[['F','force (N)'],['B','magnetic flux density (T)'],['I','current (A)'],['L','length of wire in the field (m)']], diagrams:[]},
    m3: {sym:[['Vp, Vs','primary and secondary voltage (V)'],['Np, Ns','primary and secondary turns'],['Ip, Is','primary and secondary current (A)']],
         diagrams:[{title:'Transformer', svg:TRANSFORMER}]},
    m4: {sym:[['P','power (W)'],['V','voltage (V)'],['I','current (A)'],['R','resistance (Ω)']],
         diagrams:[{title:'The National Grid', svg:GRID}]},
    r1: {sym:[['top number','mass number (protons + neutrons)'],['bottom number','atomic number (protons)']],
         diagrams:[{title:'How far each type of radiation travels', svg:PENETRATION}]},
    r2: {sym:[['A0','starting activity (Bq)'],['n','number of half-lives'],['t','time (same units as half-life)']], diagrams:[]},
    r3: {sym:[], diagrams:[]},
    r4: {sym:[['Δm','mass lost (kg); convert from u with 1 u = 1.66 × 10⁻²⁷ kg'],['E','energy released (J)'],['c','speed of light (m/s)']], diagrams:[]},
    a1: {sym:[['v','orbital speed (m/s)'],['r','orbital radius (m)'],['T','time period (s)']],
         diagrams:[{title:'Animated orbit', svg:ORBIT}]},
    a2: {sym:[], diagrams:[{title:'Life cycles of stars', svg:LIFE}]},
    a3: {sym:[], diagrams:[]},
    a4: {sym:[['Δλ','change in wavelength (nm)'],['λ0','emitted wavelength (nm)'],['v','recession speed (m/s)'],['c','speed of light (m/s)']], diagrams:[]}
  };
})();
