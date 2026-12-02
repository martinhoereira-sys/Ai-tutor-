/* Radioactivity and Particles; Astrophysics */
SUBS.push(
{t:'r', tag:'both', title:'Atoms and types of radiation', sub:'Alpha, beta and gamma: what they are, range and ionising power',
 steps:['Atoms have a nucleus of protons and neutrons, with electrons around it.','Alpha (α): 2 protons + 2 neutrons. Stopped by a sheet of paper. Strongly ionising.','Beta (β⁻): a fast electron. Stopped by a few mm of aluminium. Moderately ionising.','Gamma (γ): electromagnetic wave. Stopped only by thick lead or concrete. Weakly ionising.','Nuclear equations must balance mass number and atomic number on both sides.','Emission effects: alpha lowers the mass number by 4 and the atomic number by 2; beta⁻ raises the atomic number by 1 with no change in mass number; gamma changes neither.'],
 what:'Each type of radiation is a different kind of emission, so each has a different range and ionising power.',
 formulas:['Mass numbers and atomic numbers balance on both sides of a nuclear equation'],
 keys:[['Isotope','Same protons, different neutrons.'],['Ionisation','Knocking electrons off atoms; what makes radiation dangerous.']],
 interactive:{task:'Choose the radiation type. Predict which one is stopped by paper before you read the answer.',
   params:[{id:'t',label:'Type (0 alpha, 1 beta, 2 gamma)',min:0,max:2,step:1,value:0,unit:''}],
   run(p){const d=[['Alpha (α)','Stopped by paper','Strongly ionising','Weak penetration'],['Beta (β⁻)','Stopped by a few mm of aluminium','Moderately ionising','Medium penetration'],['Gamma (γ)','Stopped by thick lead or concrete','Weakly ionising','Strong penetration']][p.t];return{lines:['<b>'+d[0]+'</b>',d[1],d[2],d[3]]};}},
 example:{q:'Complete the alpha decay: ²³⁸₉₂U → ²³⁴₉₀Th + ?',s:['Mass number 238 − 234 = 4','Atomic number 92 − 90 = 2','⁴₂He']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q4',q:'Complete the nuclear equation for alpha decay of radium-226: ²²⁶₈₈Ra → ²²²₈₆Rn + ?',pts:['Mass number 226 − 222 = 4','Atomic number 88 − 86 = 2','⁴₂He (alpha particle)'],model:'<b>⁴₂He</b>'},
  {m:4,q:'(a) Compare the ionising power of alpha and gamma. (b) Compare the penetrating power of alpha and beta. (c) Describe one safety precaution when handling a source.',pts:['Alpha has greater ionising power than gamma','Alpha is stopped by paper; beta penetrates further','Use tongs, keep distance, or store in a lead box'],model:'(a) Alpha has much greater ionising power than gamma. (b) Alpha is stopped by paper, while beta is stopped only by a few mm of aluminium. (c) Use tongs and keep the source at a distance, or store it in a lead box.'}
 ]},

{t:'r', tag:'both', title:'Half-life and decay', sub:'Counting half-lives and activity in becquerels',
 steps:['Half-life: the time for half of the nuclei in a sample to decay, or for the count rate to halve.','Decay is random for each nucleus, but the half-life of a sample is fixed.','Activity is measured in becquerels (Bq): 1 Bq = 1 decay per second.','The count rate halves after each half-life.'],
 what:'After n half-lives the activity is the starting value multiplied by (½)ⁿ.',
 formulas:['Activity = A0 × (½)ⁿ','n = time ÷ half-life'],
 keys:[['Becquerel (Bq)','Unit of activity: decays per second.']],
 interactive:{task:'Set the time elapsed. Predict the activity after 3 half-lives of a 640 Bq source before you move the slider.',
   params:[{id:'t',label:'Time elapsed',min:0,max:24,step:1,value:6,unit:'h'},{id:'T',label:'Half-life',min:2,max:12,step:1,value:6,unit:'h'}],
   run(p){const n=p.t/p.T,A=640*Math.pow(0.5,n);const bars=[];for(let i=0;i<5;i++){const val=640*Math.pow(0.5,i),hg=val/640*120;bars.push('<rect x="'+(20+i*60)+'" y="'+(140-hg)+'" width="40" height="'+hg+'" fill="#5fd3ff" fill-opacity=".5"/><text x="'+(22+i*60)+'" y="158" fill="#a9b8d6" font-size="10">'+(i*p.T)+' h</text>');}
     return{svg:bars.join(''),lines:['Half-lives = '+p.t+' ÷ '+p.T+' = '+n.toFixed(2),'Activity = 640 × (½)^'+n.toFixed(2)+' = <b>'+A.toFixed(1)+' Bq</b>']};}},
 example:{q:'A source has activity 640 Bq and half-life 6 h. Find the activity after 18 h.',s:['n = 18 ÷ 6 = 3','640 ÷ 2 ÷ 2 ÷ 2 = 80 Bq']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q4',q:'A count rate falls from 800 counts per minute to 400 counts per minute in 25 minutes. Find the half-life.',pts:['The count rate halves in 25 minutes','Half-life = 25 minutes'],model:'Half-life = <b>25 minutes</b>.'},
  {m:4,q:'A sample has count rate 800 per minute and half-life 4 days. (a) Find the count rate after 12 days. (b) State what is meant by half-life.',pts:['12 ÷ 4 = 3 half-lives','800 → 400 → 200 → 100','Time for half of the nuclei to decay (or count rate to halve)'],model:'(a) <b>100 counts per minute</b>. (b) The time for half of the nuclei in a sample to decay (or for the count rate to halve).'}
 ]},

{t:'r', tag:'both', title:'Background radiation and safety', sub:'Sources of background radiation and corrected count rate',
 steps:['Background radiation is always present: cosmic rays, rocks, radon gas and food.','Corrected count rate = measured count rate − background count rate.','Radioactive sources are handled with tongs and stored in a lead box.','Keep the source at a distance and limit the time of exposure.','Contamination: radioactive material gets onto or into an object or person. Irradiation: exposure to radiation from outside the body, which leaves no radioactive material behind.','Radiation is detected by photographic film or a Geiger–Müller detector.'],
 what:'Background radiation comes from natural sources, so it cannot be avoided completely.',
 formulas:['Corrected count = measured count − background'],
 keys:[['Background radiation','Natural radiation always present.']],
 interactive:{task:'Set the measured count and background count. Predict the corrected count before you read it.',
   params:[{id:'m',label:'Measured count rate',min:10,max:300,step:5,value:120,unit:'counts/min'},{id:'b',label:'Background count rate',min:0,max:60,step:1,value:20,unit:'counts/min'}],
   run(p){return{lines:['Corrected = '+p.m+' − '+p.b+' = <b>'+(p.m-p.b)+' counts/min</b>']};}},
 example:{q:'Name one source of background radiation.',s:['Cosmic rays (also rocks or radon)']},
 questions:[
  {m:4,src:'Inspired by 2024 Nov Paper 1P Q4',q:'(a) Name the unit of activity. (b) Name one source of background radiation. (c) Describe what is meant by half-life.',pts:['Becquerel (Bq)','Cosmic rays, rocks or radon','Time for half the nuclei to decay / count rate to halve'],model:'(a) <b>Becquerel (Bq)</b>. (b) <b>Cosmic rays, rocks or radon</b>. (c) The time taken for half of the nuclei to decay (or for the count rate to halve).'},
  {m:2,q:'Describe the difference between contamination and irradiation.',pts:['Contamination: radioactive material gets onto or into a body or object','Irradiation: exposure from outside, leaving no radioactive material behind'],model:'Contamination is when radioactive material gets onto or into a body or object. Irradiation is exposure to radiation from an outside source, which leaves nothing radioactive behind.'}
 ]},

{t:'r', tag:'both', title:'Nuclear fission and fusion', sub:'Chain reactions, reactors and fusion in stars',
 steps:['Fission: a heavy nucleus such as uranium-235 absorbs a neutron and splits into two smaller daughter nuclei, releasing energy and a small number of neutrons.','Chain reaction: neutrons from one fission can cause further fissions in other U-235 nuclei.','Control rods absorb neutrons to control the rate of the reaction. The moderator slows neutrons so they are more likely to cause fission.','Shielding around a reactor absorbs harmful radiation.','Fusion: small nuclei join to form a larger nucleus, releasing energy. Fusion is the energy source for stars.','Fusion needs very high temperature and pressure to overcome the electrostatic repulsion between protons.'],
 what:'Fission is used in nuclear power stations. Fusion is the process that powers the Sun.',
 formulas:['Fission: heavy nucleus → two daughter nuclei + neutrons + energy','Fusion: small nuclei → larger nucleus + energy'],
 keys:[['Fission','Splitting a heavy nucleus.'],['Fusion','Joining light nuclei.'],['Chain reaction','Each fission releases neutrons that cause more fissions.']],
 interactive:{task:'Set how many neutrons from each fission cause another fission. Predict whether the reaction is controlled or runaway when this is more than 1.',
   params:[{id:'k',label:'Neutrons causing further fission',min:0,max:3,step:1,value:1,unit:''}],
   run(p){return{lines:[p.k===1?'<b>Controlled</b>: the chain reaction stays steady':(p.k>1?'<b>Runaway</b>: the number of fissions increases each generation':'The reaction dies out')]};}},
 example:{q:'State the role of control rods in a reactor.',s:['They absorb neutrons, controlling the rate of fission']},
 questions:[
  {m:3,q:'Describe how a chain reaction is set up in a nuclear reactor.',pts:['A U-235 nucleus absorbs a neutron and splits','Fission releases more neutrons','These neutrons cause further fissions in other U-235 nuclei'],model:'A U-235 nucleus absorbs a neutron and splits, releasing more neutrons. These neutrons strike other U-235 nuclei and cause further fissions, forming a chain reaction.'},
  {m:3,q:'Describe the role of the control rods and the moderator in a nuclear reactor.',pts:['Control rods absorb neutrons','Moderator slows neutrons down','Slower neutrons are more likely to cause fission'],model:'Control rods absorb neutrons to control the rate of fission. The moderator slows neutrons so they are more likely to be absorbed by U-235 nuclei and cause fission.'},
  {m:2,q:'Explain why fusion does not happen at low temperatures and pressures.',pts:['Protons repel each other electrostatically','Very high temperature and pressure are needed to bring nuclei close'],model:'Protons are positively charged and repel each other, so nuclei must be forced very close together by very high temperature and pressure.'}
 ]},

{t:'a', tag:'both', title:'Gravity and orbits', sub:'Orbital speed v = 2πr ÷ T',
 steps:['The universe is a large collection of billions of galaxies. Each galaxy contains billions of stars. The Sun is in the Milky Way.','Gravitational field strength g varies: it is different on other planets and the Moon from Earth.','Gravity provides the centripetal force that keeps a planet or satellite in orbit.','The gravitational force on an orbiting body acts towards the centre of its orbit.','Orbital speed v = 2 × π × r ÷ T, where r is the orbital radius and T the time period.','Planetary orbits are ellipses with the star at one focus.'],
 what:'A satellite is always accelerating towards the centre of its orbit, even though its speed is constant.',
 formulas:['v = 2 × π × r ÷ T'],
 keys:[['Orbit','Path of one body around another.'],['Time period T','Time for one complete orbit.']],
 interactive:{task:'Change the orbit radius and time period. Predict whether a larger orbit has a larger or smaller speed for the same period.',
   params:[{id:'r',label:'Orbit radius',min:1,max:3,step:0.1,value:1.5,unit:'× 10¹¹ m'},{id:'T',label:'Time period',min:1,max:5,step:0.1,value:3.2,unit:'× 10⁷ s'}],
   run(p){const v=2*Math.PI*p.r*1e11/(p.T*1e7);return{lines:['v = 2πr ÷ T = <b>'+v.toExponential(2)+' m/s</b>']};}},
 example:{q:'A satellite orbits at radius 1.5 × 10¹¹ m with period 3.2 × 10⁷ s. Find its speed.',s:['v = 2 × 3.14 × 1.5 × 10¹¹ ÷ 3.2 × 10⁷ ≈ 2.9 × 10⁴ m/s']},
 questions:[
  {m:3,src:'Inspired by 2024 Nov Paper 1P Q1(c)',q:'A satellite orbits at radius 2.0 × 10¹¹ m with period 4.0 × 10⁷ s. Calculate its orbital speed.',pts:['v = 2πr ÷ T','2 × 3.14 × 2.0 × 10¹¹ ÷ 4.0 × 10⁷','≈ 3.1 × 10⁴ m/s'],model:'v ≈ <b>3.1 × 10⁴ m/s</b>'}
 ]},

{t:'a', tag:'both', title:'Life cycle of stars', sub:'Sun-like and massive star stages',
 steps:['Stars form from clouds of gas and dust, then fuse hydrogen into helium on the main sequence.','When hydrogen runs out, a Sun-like star becomes a red giant, and a massive star becomes a red supergiant.','Sun-like: outer layers leave as a planetary nebula; the core becomes a white dwarf that slowly cools.','Massive: the core collapses in a supernova, and heavier elements are made.','The remnant is a neutron star or, if very massive, a black hole.'],
 what:'Fusion pushes outwards and gravity pulls inwards. When hydrogen runs out, the balance changes and the star evolves.',
 formulas:['Sun-like: main sequence → red giant → planetary nebula → white dwarf','Massive: main sequence → red supergiant → supernova → neutron star or black hole'],
 keys:[['Supernova','Explosion at the end of a massive star’s life.'],['Black hole','Region where gravity is so strong that light cannot escape.']],
 interactive:{task:'Choose the star type. Predict the final stage of each before you read it.',
   params:[{id:'s',label:'Star (0 Sun-like, 1 massive)',min:0,max:1,step:1,value:0,unit:''}],
   run(p){return{lines:p.s===0?['Main sequence → <b>red giant</b> → planetary nebula → <b>white dwarf</b>']:['Main sequence → <b>red supergiant</b> → <b>supernova</b> → neutron star or <b>black hole</b>']};}},
 example:{q:'Put in order: supernova, main sequence, black hole, red supergiant.',s:['Main sequence → red supergiant → supernova → black hole']},
 questions:[
  {m:5,src:'Inspired by 2024 Nov Paper 1P Q11',q:'Describe what happens to a massive star from the time hydrogen runs out until it becomes a black hole, in order.',pts:['Hydrogen runs out (fusion stops)','It becomes a red supergiant','Heavy elements are made','A supernova occurs','A black hole forms from the remaining core'],model:'(1) Hydrogen runs out. (2) It becomes a red supergiant. (3) Heavy elements are made. (4) A supernova occurs. (5) A black hole forms from the remaining core.'}
 ]},

{t:'a', tag:'triple', title:'The Hertzsprung–Russell (HR) diagram', sub:'Luminosity against surface temperature',
 steps:['The HR diagram plots luminosity against surface temperature. Temperature decreases from left to right.','Most stars lie on the main sequence, a diagonal band from hot bright stars to cool dim stars.','Red giants and supergiants are at the top right: cool but very bright.','White dwarfs are at the bottom left: hot but dim.','The Sun is a main sequence star.'],
 what:'Stars with the same temperature but higher luminosity must be larger. The HR diagram is a schematic picture, not to scale.',
 formulas:['Hotter main sequence stars are more luminous'],
 keys:[['Main sequence','Band where most stars spend their life.'],['Luminosity','Total power output of a star, relative to the Sun.']],
 interactive:{task:'Set the star’s surface temperature and luminosity. Predict which region of the diagram it falls in.',
   params:[{id:'T',label:'Surface temperature',min:3000,max:30000,step:1000,value:6000,unit:'K'},{id:'L',label:'Luminosity (Sun = 1)',min:0.001,max:1000,step:1,value:1,unit:''}],
   run(p){const hot=p.T>6000;const bright=p.L>1;const reg=bright&&!hot?'Red giant / supergiant region (cool and bright)':(!bright&&hot?'White dwarf region (hot and dim)':(p.L>0.1&&p.L<100?'Main sequence (roughly)':'Off the main sequence'));return{lines:['Surface temperature '+p.T+' K, luminosity '+p.L,'Region: <b>'+reg+'</b>']};}},
 example:{q:'Where on the HR diagram would a white dwarf be found?',s:['Bottom left: hot surface temperature, low luminosity']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q1(d)',q:'A blue star and a red star are both on the main sequence. Explain how a blue star affects the position of the habitable zone around it.',pts:['Blue star is hotter and more luminous','Habitable zone is further from the star'],model:'A blue star is hotter and more luminous, so the habitable zone (where liquid water can exist) lies further from it.'}
 ]},

{t:'a', tag:'triple', title:'Red-shift and the Big Bang', sub:'Δλ ÷ λ = v ÷ c and the evidence for expansion',
 steps:['Light from a receding galaxy has a longer wavelength: this is red-shift.','For speeds much less than c: Δλ ÷ λ0 = v ÷ c.','Evidence for the Big Bang: red-shift of distant galaxies and the cosmic microwave background (CMB).','The universe is expanding, so galaxies move apart.'],
 what:'The greater the red-shift, the faster the galaxy is moving away. This suggests the universe began from a very hot, dense state.',
 formulas:['Δλ ÷ λ0 = v ÷ c','c = 3.0 × 10⁸ m/s'],
 keys:[['Red-shift','Increase in wavelength of light from a receding object.'],['CMB','Faint microwave radiation from the early universe.']],
 interactive:{task:'Set the recession speed and emitted wavelength. Predict whether the observed wavelength is longer or shorter.',
   params:[{id:'v',label:'Recession speed',min:0,max:30,step:1,value:3,unit:'× 10⁶ m/s'},{id:'l',label:'Emitted wavelength λ0',min:400,max:700,step:10,value:500,unit:'nm'}],
   run(p){const z=p.v*1e6/3e8,dl=p.l*z;return{lines:['Δλ ÷ λ0 = v ÷ c = '+z.toFixed(4),'Δλ = '+z.toFixed(4)+' × '+p.l+' = <b>'+dl.toFixed(2)+' nm</b>','Observed wavelength = <b>'+(p.l+dl).toFixed(2)+' nm</b> (longer: red-shift)']};}},
 example:{q:'A galaxy moves away at 3.0 × 10⁶ m/s. Light of wavelength 500 nm is emitted. Find the change in wavelength.',s:['Δλ ÷ λ0 = 3.0 × 10⁶ ÷ 3.0 × 10⁸ = 0.01','Δλ = 0.01 × 500 = 5 nm']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q1',q:'A galaxy moves away from Earth at 6.0 × 10⁶ m/s. Calculate Δλ ÷ λ0 for light from it. (c = 3.0 × 10⁸ m/s)',pts:['Δλ ÷ λ0 = v ÷ c','6.0 × 10⁶ ÷ 3.0 × 10⁸','0.020'],model:'Δλ ÷ λ0 = <b>0.020</b>'}
 ]}
);
