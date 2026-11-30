/* Waves, Energy Resources and Transfers */
SUBS.push(
{t:'w', tag:'both', title:'Wave properties and the wave equation', sub:'Amplitude, wavelength, frequency and v = f × λ',
 steps:['Waves transfer energy, not matter.','Transverse: vibrations are at right angles to the direction of travel (light, water). Longitudinal: vibrations are parallel to the direction of travel (sound).','Amplitude: maximum displacement from the rest position.','Wavelength: distance from one point on a wave to the same point on the next.','Wave equation: v = f × λ. Time period T = 1 ÷ f.'],
 what:'Each point on a wave vibrates and passes energy to the next. Frequency is set by the source and does not change when the wave enters a new material.',
 formulas:['v = f × λ','T = 1 ÷ f'],
 keys:[['Frequency','Waves passing a point per second, in hertz (Hz).'],['Time period','Time for one complete wave to pass a point.']],
 interactive:{task:'Change the frequency and wavelength. Predict what happens to the speed if the wavelength doubles and the frequency stays the same.',
   params:[{id:'f',label:'Frequency',min:1,max:10,step:1,value:4,unit:'Hz'},{id:'l',label:'Wavelength',min:0.1,max:1,step:0.05,value:0.5,unit:'m'}],
   run(p){const v=p.f*p.l,T=1/p.f,pts=[];const px=p.l*200;let d='M0 80';for(let x=0;x<=340;x+=2){d+=' L'+x+' '+(80-45*Math.sin(2*Math.PI*(x/px)));}
     return{svg:'<line x1="0" y1="80" x2="340" y2="80" stroke="#a9b8d6" stroke-dasharray="4 4"/><path d="'+d+'" fill="none" stroke="#5fd3ff" stroke-width="3"/>',lines:['v = f × λ = '+p.f+' × '+p.l.toFixed(2)+' = <b>'+v.toFixed(2)+' m/s</b>','T = 1 ÷ f = <b>'+T.toFixed(3)+' s</b>']};}},
 example:{q:'A wave has frequency 5.0 Hz and wavelength 0.40 m. Find its speed.',s:['v = f × λ = 5.0 × 0.40 = 2.0 m/s']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q8',q:'A wave has a frequency of 4.0 Hz and a wavelength of 0.50 m. Calculate its speed.',pts:['v = f × λ','2.0 m/s'],model:'<b>2.0 m/s</b>'},
  {m:4,q:'A sound wave in air has a speed of 340 m/s and a frequency of 170 Hz. (a) Calculate its wavelength. (b) Explain why sound cannot travel through a vacuum.',pts:['λ = v ÷ f = 340 ÷ 170','2.0 m','Sound is a mechanical (longitudinal) wave','It needs particles to pass the vibrations along'],model:'(a) <b>2.0 m</b>. (b) Sound needs particles to pass the vibrations on, and a vacuum has none.'}
 ]},

{t:'w', tag:'both', title:'Refraction and the refractive index', sub:'Snell’s law as n = sin i ÷ sin r',
 steps:['Angle of incidence i and angle of refraction r are both measured from the normal.','Entering a denser material, light slows down and bends towards the normal.','Leaving a denser material, light speeds up and bends away from the normal.','n = sin i ÷ sin r. Frequency stays the same; speed and wavelength change.','Practical: trace the ray through a glass block for several angles, measure i and r, and average sin i ÷ sin r.'],
 what:'Refraction is why a straw looks bent in water. The light changes direction because its speed changes at the boundary.',
 formulas:['n = sin i ÷ sin r','n = speed in vacuum ÷ speed in material'],
 keys:[['Normal','Line perpendicular to the surface at the point of incidence.'],['Refractive index n','How much a material slows light down.']],
 interactive:{task:'Light enters glass (n = 1.5). Set the angle of incidence. Predict whether r will be bigger or smaller than i.',
   params:[{id:'i',label:'Angle of incidence i',min:0,max:80,step:5,value:45,unit:'°'},{id:'n',label:'Refractive index n',min:1,max:2,step:0.05,value:1.5,unit:''}],
   run(p){const r=Math.asin(Math.sin(p.i*Math.PI/180)/p.n)*180/Math.PI;
     const ix=170,iy=100,rad=p.i*Math.PI/180,rrad=r*Math.PI/180;
     const svg='<rect x="110" y="40" width="120" height="120" fill="#1d2f52" stroke="#a9b8d6"/><line x1="170" y1="20" x2="170" y2="180" stroke="#a9b8d6" stroke-dasharray="4 4"/>'+
       '<line x1="'+(170-90*Math.sin(rad))+'" y1="'+(100-90*Math.cos(rad))+'" x2="170" y2="100" stroke="#ffd166" stroke-width="2.5"/>'+
       '<line x1="170" y1="100" x2="'+(170+90*Math.sin(rrad))+'" y2="'+(100+90*Math.cos(rrad))+'" stroke="#5fd3ff" stroke-width="2.5"/>';
     return{svg:svg,lines:['sin r = sin i ÷ n','r = <b>'+r.toFixed(1)+'°</b>',r<p.i?'Bends towards the normal (slower in glass)':'Bends away from the normal']};}},
 example:{q:'Light enters glass at 45° with n = 1.5. Find the angle of refraction.',s:['sin r = sin 45° ÷ 1.5 = 0.707 ÷ 1.5 = 0.471','r ≈ 28°']},
 questions:[
  {m:4,src:'Inspired by 2024 Nov Paper 1P Q6',q:'Describe a method to find the refractive index of a glass block using a ray box.',pts:['Trace the block outline and draw the normal','Record ray paths for a range of incident angles','Measure i and r for each ray','Calculate sin i ÷ sin r for each and average'],model:'Trace the block on paper and mark the normal. Record the ray path for several incident angles, measure i and r each time, calculate sin i ÷ sin r for each and average the results.'},
  {m:3,q:'Light travels from air into glass at 60° incidence with n = 1.5. Calculate the angle of refraction.',pts:['sin r = sin 60° ÷ 1.5 = 0.866 ÷ 1.5','sin r = 0.577','r ≈ 35°'],model:'sin r = 0.866 ÷ 1.5 = 0.577, so <b>r ≈ 35°</b>.'}
 ]},

{t:'w', tag:'both', title:'Critical angle and total internal reflection', sub:'sin c = 1 ÷ n and TIR in glass and optical fibres',
 steps:['The critical angle c is the angle of incidence inside the denser material that gives a refraction angle of 90°.','sin c = 1 ÷ n.','Total internal reflection (TIR) happens when light goes from denser to less dense material and i is greater than c.','All the light is reflected back into the denser material.','Uses: optical fibres and prisms in binoculars.'],
 what:'TIR acts like a perfect mirror inside the glass. Optical fibres carry light over long distances by repeated TIR.',
 formulas:['sin c = 1 ÷ n'],
 keys:[['Optical fibre','Thin glass fibre that carries light by repeated TIR.']],
 interactive:{task:'Set the refractive index. Find the critical angle, then set an incidence angle bigger than it and see what happens.',
   params:[{id:'n',label:'Refractive index n',min:1.1,max:2,step:0.05,value:1.5,unit:''},{id:'i',label:'Angle of incidence i',min:0,max:80,step:1,value:50,unit:'°'}],
   run(p){const c=Math.asin(1/p.n)*180/Math.PI;return{lines:['sin c = 1 ÷ '+p.n.toFixed(2)+' → <b>c = '+c.toFixed(1)+'°</b>',p.i>c?'<b>TIR</b>: i is bigger than c, all light is reflected inside the glass':'i is smaller than c: light refracts out of the glass']};}},
 example:{q:'Glass has n = 1.5. Find its critical angle.',s:['sin c = 1 ÷ 1.5 = 0.667','c ≈ 42°']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q6',q:'Calculate the critical angle for a material of refractive index 1.2.',pts:['sin c = 1 ÷ 1.2','c ≈ 56°'],model:'sin c = 1 ÷ 1.2 gives <b>c ≈ 56°</b> (56.4°).'},
  {m:2,q:'Explain what is meant by total internal reflection.',pts:['Light is reflected back inside the material','Angle of incidence is greater than the critical angle','Light goes from a denser to a less dense material'],model:'When light travels from a denser to a less dense material at an angle bigger than the critical angle, all of it is reflected back inside the material.'}
 ]},

{t:'w', tag:'both', title:'The EM spectrum and the Doppler effect', sub:'Transverse electromagnetic waves, frequency and wavelength',
 steps:['Electromagnetic waves are transverse and travel at 3.0 × 10⁸ m/s in a vacuum.','The EM spectrum in order of increasing frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.','Doppler effect: a source moving towards an observer has a shorter wavelength and higher frequency.','The wave speed is constant, so f = v ÷ λ: shorter λ means higher f.'],
 what:'The Doppler effect is used by police radar and by astronomers to measure how fast stars and galaxies are moving.',
 formulas:['f = v ÷ λ','c = 3.0 × 10⁸ m/s (vacuum)'],
 keys:[['Doppler effect','Change in observed wavelength or frequency due to relative motion.']],
 interactive:{task:'Set the wavelength of visible light. Predict the frequency before you read it.',
   params:[{id:'l',label:'Wavelength',min:1,max:100,step:1,value:54,unit:'× 10⁻⁸ m'}],
   run(p){const lam=p.l*1e-8,f=3e8/lam;return{lines:['f = c ÷ λ = 3.0 × 10⁸ ÷ '+lam.toExponential(2)+' = <b>'+f.toExponential(2)+' Hz</b>']};}},
 example:{q:'Light has wavelength 5.4 × 10⁻⁷ m. Find its frequency.',s:['f = 3.0 × 10⁸ ÷ 5.4 × 10⁻⁷ ≈ 5.6 × 10¹⁴ Hz']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q8',q:'Light has a wavelength of 6.0 × 10⁻⁷ m. Calculate its frequency.',pts:['f = v ÷ λ = 3.0 × 10⁸ ÷ 6.0 × 10⁻⁷','5.0 × 10¹⁴ Hz'],model:'<b>5.0 × 10¹⁴ Hz</b>'},
  {m:3,src:'Inspired by 2024 Nov Paper 1P Q8',q:'Describe the difference between longitudinal and transverse waves, and explain how a source moving towards an observer changes the wavelength.',pts:['Longitudinal: oscillations parallel to direction','Transverse: oscillations perpendicular to direction','Wavefronts are compressed','Shorter wavelength; speed constant so frequency rises'],model:'In longitudinal waves the oscillations are parallel to the direction of travel; in transverse waves they are perpendicular. A moving source compresses the wavefronts ahead of it, giving a shorter wavelength and higher frequency for the observer.'}
 ]},

{t:'n', tag:'both', title:'Energy stores, KE and GPE', sub:'Kinetic and gravitational potential energy; conservation',
 steps:['Energy stores include kinetic, gravitational potential, chemical, thermal, elastic, magnetic, electrostatic and nuclear.','Work done = force × distance moved in the direction of the force (J). Work done is equal to the energy transferred.','KE = ½ × m × v².','GPE = m × g × h.','Energy is conserved: it moves between stores but the total stays the same.'],
 what:'Energy is not used up; it is transferred. In a falling object, GPE turns into KE.',
 formulas:['KE = ½ × m × v²','GPE = m × g × h','W = F × d'],
 keys:[['Store','Where energy is held.'],['Conservation','Total energy stays constant.']],
 interactive:{task:'Change mass and speed. Predict what happens to KE if the speed doubles.',
   params:[{id:'m',label:'Mass',min:1,max:100,step:1,value:70,unit:'kg'},{id:'v',label:'Speed',min:1,max:20,step:0.5,value:6,unit:'m/s'}],
   run(p){const KE=0.5*p.m*p.v*p.v;return{lines:['KE = ½ × '+p.m+' × '+p.v+'² = <b>'+KE.toFixed(0)+' J</b>']};}},
 example:{q:'A 2.0 kg object moves at 5.0 m/s. Find its KE.',s:['KE = ½ × 2.0 × 5.0² = 25 J']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q2',q:'Calculate the kinetic energy of a 70 kg object moving at 6.0 m/s.',pts:['KE = ½ × m × v²','½ × 70 × 6.0²','1260 J'],model:'KE = ½ × 70 × 6.0² = <b>1260 J</b>'},
  {m:2,q:'A 2.0 kg object is raised by 5.0 m (g = 10 N/kg). Calculate its GPE gained.',pts:['GPE = m × g × h','2.0 × 10 × 5.0','100 J'],model:'GPE = 2.0 × 10 × 5.0 = <b>100 J</b>'}
 ]},

{t:'n', tag:'both', title:'Power and efficiency', sub:'Power = E ÷ t and efficiency = useful output ÷ total input',
 steps:['Power = energy transferred ÷ time (watts). Power is the rate of doing work.',"Sankey diagrams show each energy transfer; the width of each arrow shows its size.",'Efficiency = useful energy output ÷ total energy input (× 100 %).','Wasted energy spreads to the surroundings, so efficiency is never 100 %.'],
 what:'Energy is never destroyed; the wasted part becomes heat and sound that is harder to use.',
 formulas:['P = E ÷ t','efficiency = useful output ÷ total input × 100%','W = F × d'],
 keys:[['Sankey diagram','Arrow widths show the size of each energy transfer.']],
 interactive:{task:'Set the useful energy output and efficiency. Find the total input.',
   params:[{id:'u',label:'Useful output',min:100,max:1000,step:50,value:500,unit:'J'},{id:'e',label:'Efficiency',min:10,max:100,step:5,value:80,unit:'%'}],
   run(p){const tot=p.u/(p.e/100);return{lines:['Total input = useful ÷ efficiency = '+p.u+' ÷ '+(p.e/100)+' = <b>'+tot.toFixed(0)+' J</b>','Wasted = <b>'+(tot-p.u).toFixed(0)+' J</b>']};}},
 example:{q:'A motor lifts 50 kg through 10 m in 20 s. Find its power.',s:['GPE = 50 × 10 × 10 = 5000 J','P = 5000 ÷ 20 = 250 W']},
 questions:[
  {m:4,q:'A motor lifts a 50 kg load through 10 m in 20 s. (a) Calculate the GPE gained. (b) Calculate the power.',pts:['GPE = 50 × 10 × 10 = 5000 J','P = 5000 ÷ 20 = 250 W'],model:'(a) <b>5000 J</b>. (b) <b>250 W</b>.'},
  {m:4,q:'A 2.0 kW kettle is switched on for 150 s and is 80% efficient. Calculate (a) the energy transferred, (b) the useful energy output.',pts:['E = P × t = 2000 × 150','300 000 J','Useful = 0.80 × 300 000 = 240 000 J'],model:'(a) E = 2000 × 150 = <b>300 000 J</b>. (b) Useful energy = 0.80 × 300 000 = <b>240 000 J</b>.'}
 ]},

{t:'n', tag:'both', title:'Energy resources', sub:'Renewable and non-renewable sources and their trade-offs',
 steps:['Non-renewable: coal, oil, gas, nuclear fuel. They will run out.','Renewable: wind, solar, hydroelectric, tidal, geothermal. They are replenished naturally.','Fossil fuels release CO₂ when burned; wind and solar release none while generating.','Wind and solar depend on the weather. Nuclear produces little CO₂ but makes radioactive waste.'],
 what:'Choosing an energy source means weighing reliability, cost, environmental impact and how long the resource lasts.',
 formulas:['Compare each source on: cost, reliability, CO₂, waste, lifetime'],
 keys:[['Non-renewable','Will run out.'],['Renewable','Replenished naturally.']],
 interactive:{task:'Pick a source. Read its advantages and disadvantages, then decide which one suits a country with strong winds but little sunshine.',
   params:[{id:'s',label:'Source (0 wind, 1 solar, 2 coal, 3 nuclear)',min:0,max:3,step:1,value:0,unit:''}],
   run(p){const d=[['Wind','No CO₂ while running; free fuel','Depends on the weather; visual impact'],['Solar','No CO₂ while running; free fuel','Only works in daylight; depends on sunshine'],['Coal','Reliable; cheap to store','Releases CO₂; reserves run out'],['Nuclear','Little CO₂; high output','Radioactive waste; expensive to build']][p.s];return{lines:['<b>'+d[0]+'</b>','Advantage: '+d[1],'Disadvantage: '+d[2]]};}},
 example:{q:'Name one renewable source and one disadvantage.',s:['Wind power','Depends on the weather / visual impact']},
 questions:[
  {m:4,q:'Compare the advantages and disadvantages of wind power and nuclear power.',pts:['Wind: no CO₂ while running, free fuel','Wind: depends on the weather','Nuclear: low CO₂, high output','Nuclear: radioactive waste, expensive to build'],model:'Wind produces no CO₂ while running and uses free fuel, but depends on the weather. Nuclear produces little CO₂ with high output, but creates radioactive waste and is expensive to build.'}
 ]},

{t:'n', tag:'both', title:'Thermal energy and conduction', sub:'Conduction, convection, radiation and fair tests',
 steps:['Conduction: particles vibrate and pass energy along. Metals conduct well because free electrons carry energy.','Convection: in fluids, hotter fluid rises and carries energy with it.','Radiation: infrared waves. Dark, matt surfaces absorb and emit more than shiny surfaces.','A fair test controls the variables that could affect the result.'],
 what:'Energy moves from hot to cold by conduction, convection or radiation. Insulators conduct poorly.',
 formulas:['Conductors: metals; insulators: plastic, wood, air'],
 keys:[['Conductor','Transfers thermal energy well.'],['Insulator','Transfers thermal energy poorly.']],
 interactive:{task:'Choose a material. Predict which one conducts thermal energy best.',params:[{id:'m',label:'Material (0 wood, 1 glass, 2 steel, 3 copper)',min:0,max:3,step:1,value:0,unit:''}],run(p){const d=[['Wood','poor conductor (insulator)'],['Glass','poor conductor'],['Steel','good conductor'],['Copper','very good conductor']][p.m];return{lines:['<b>'+d[0]+'</b>: '+d[1]]};}},
 example:{q:'Name one control variable in an experiment comparing metal rods.',s:['Same length and diameter of rods']},
 questions:[
  {m:4,src:'Inspired by 2024 Nov Paper 1P Q10',q:'Coins are held on heated metal rods of different materials and the time for each coin to drop is measured. Identify (a) the independent variable, (b) the dependent variable, (c) two control variables.',pts:['Independent: type of metal','Dependent: time for the coin to drop','Control: rods of same length and diameter','Control: same mass of coins or same amount of wax'],model:'(a) Type of metal. (b) Time for the coin to drop. (c) Rods of the same length and diameter; the same mass of coins or the same amount of wax.'},
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q10',q:'Explain why a bar chart is used instead of a line graph for the mean drop times of four metals.',pts:['The metals are categories (discrete data)','Points should not be joined'],model:'The metals are categories, not a continuous variable, so the bars are separate and not joined.'}
 ]},
{t:'w', tag:'both', title:'Uses and hazards of electromagnetic waves', sub:'Radio to gamma: uses, hazards and protection',
 steps:['Radio: broadcasting and communications. Microwaves: cooking and satellite transmissions.','Infrared: heaters and night-vision equipment. Visible light: optical fibres and photography.','Ultraviolet: fluorescent lamps. X-rays: imaging the internal structure of objects, including medical use. Gamma: sterilising food and medical equipment.','Hazards: microwaves heat body tissue; infrared causes skin burns; UV damages surface cells and can cause blindness; gamma causes cancer and mutation.','Protection: sunscreen, sunglasses and protective clothing against UV; shielding and limited exposure for X-rays and gamma.'],
 what:'The most energetic waves (UV, X-ray, gamma) are the most damaging to living cells. The lower-frequency waves mainly heat the tissue they reach.',
 formulas:['speed in a vacuum = 3.0 × 10⁸ m/s for all EM waves'],
 keys:[['Hazard','Harm caused by excessive exposure to EM radiation.']],
 interactive:{task:'Choose a type of EM wave and read its main use and hazard.',
   params:[{id:'s',label:'Wave (0 radio, 1 microwave, 2 infrared, 3 UV, 4 X-ray, 5 gamma)',min:0,max:5,step:1,value:3,unit:''}],
   run(p){const d=[['Radio','broadcasting and communications','no major hazard at normal levels'],['Microwave','cooking and satellite transmissions','internal heating of body tissue'],['Infrared','heaters and night-vision equipment','skin burns'],['Ultraviolet','fluorescent lamps','damage to surface cells; blindness'],['X-ray','imaging internal structure','can damage cells'],['Gamma','sterilising food and medical equipment','cancer and mutation']][p.s];return{lines:['<b>'+d[0]+'</b>','Use: '+d[1],'Hazard: '+d[2]]};}},
 example:{q:'Give one use and one hazard of ultraviolet radiation.',s:['Use: fluorescent lamps','Hazard: damage to surface cells; can cause blindness']},
 questions:[
  {m:3,q:'Explain why gamma rays are used to sterilise medical equipment but must be handled with care.',pts:['Gamma kills microorganisms, so it sterilises equipment','Gamma is highly energetic and ionising','Can cause cancer and mutation in body cells'],model:'Gamma rays kill microorganisms, so they sterilise equipment. Because they are highly energetic, they can cause cancer and mutation, so exposure must be controlled.'},
  {m:2,q:'Give two ways of protecting people from the harmful effects of ultraviolet radiation.',pts:['Sunscreen','Sunglasses or protective clothing','Limiting time in strong sunshine'],model:'Any two of: sunscreen, sunglasses, protective clothing, limiting time in strong sunshine.'}
 ]},

{t:'w', tag:'triple', title:'Sound waves', sub:'Longitudinal sound, hearing range, pitch and loudness',
 steps:['Sound is a longitudinal wave that needs particles to travel; it cannot travel through a vacuum.','Human hearing range: 20 Hz to 20 000 Hz.','Pitch depends on frequency: higher frequency gives higher pitch.','Loudness depends on amplitude: larger amplitude gives a louder sound.','An oscilloscope and microphone display the sound wave; the time period between peaks gives the frequency, f = 1 ÷ T.'],
 what:'Sound is a longitudinal wave, so its vibrations are parallel to the direction of travel.',
 formulas:['f = 1 ÷ T','v = f × λ'],
 keys:[['Pitch','How high or low a sound is heard; set by frequency.'],['Loudness','How loud a sound is heard; set by amplitude.']],
 interactive:{task:'Set the frequency. Predict whether a human can hear the sound.',
   params:[{id:'f',label:'Frequency',min:10,max:25000,step:10,value:440,unit:'Hz'}],
   run(p){const ok=p.f>=20&&p.f<=20000;return{lines:[ok?'<b>Audible</b>: within 20 Hz to 20 000 Hz':'<b>Not audible</b> to humans']};}},
 example:{q:'Explain the difference between pitch and loudness.',s:['Pitch depends on frequency','Loudness depends on amplitude']},
 questions:[
  {m:3,q:'An oscilloscope trace shows 4 complete waves in 0.020 s. (a) Calculate the frequency. (b) State whether humans can hear it. (c) Describe how a louder sound would look on the trace.',pts:['f = 4 ÷ 0.020 = 200 Hz','Within 20–20 000 Hz, so audible','Peaks would be higher (larger amplitude)'],model:'(a) <b>200 Hz</b>. (b) Audible, as it is within 20–20 000 Hz. (c) The peaks would be higher, showing a larger amplitude.'},
  {m:2,q:'Explain why sound cannot be heard in space.',pts:['Sound is a mechanical wave','Needs particles to pass the vibrations; space has none'],model:'Sound needs particles to pass the vibrations along, and space is a vacuum with no particles.'}
 ]},

);
