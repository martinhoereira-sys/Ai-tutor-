/* Forces and Motion, Electricity */
SUBS.push(
{t:'f', tag:'both', title:'Speed, distance and graphs', sub:'Speed, distance–time and velocity–time graphs',
 steps:['Speed = distance ÷ time.','On a distance–time graph, the gradient is the speed. A horizontal line means the object is stationary.','On a velocity–time graph, the gradient is the acceleration and the area under the line is the distance travelled.','Average speed = total distance ÷ total time. It is not the average of the speeds.'],
 what:'Speed tells you how fast distance changes. Velocity is speed with a direction. A steeper distance–time line means a faster object.',
 formulas:['speed = distance ÷ time','average speed = total distance ÷ total time','acceleration = change in velocity ÷ time'],
 keys:[['Scalar','Size only, e.g. speed, distance.'],['Vector','Size and direction, e.g. velocity, force.']],
 interactive:{task:'Move the distance and time sliders. Watch how the speed changes. Then try to make a speed of 10 m/s.',
   params:[{id:'d',label:'Distance',min:10,max:500,step:10,value:200,unit:'m'},{id:'t',label:'Time',min:1,max:60,step:1,value:20,unit:'s'}],
   run(p){const v=p.d/p.t;return{lines:['speed = distance ÷ time = '+p.d+' ÷ '+p.t+' = <b>'+v.toFixed(2)+' m/s</b>']};}},
 example:{q:'A car travels 150 m in 10 s, stands still for 5 s, then travels 300 m in 15 s. Find its average speed.',s:['Total distance = 150 + 300 = 450 m','Total time = 10 + 5 + 15 = 30 s','Average speed = 450 ÷ 30 = 15 m/s']},
 questions:[
  {m:2,q:'A runner covers 400 m in 80 s. Calculate the average speed.',pts:['Uses speed = distance ÷ time','400 ÷ 80'],model:'<b>5 m/s</b>'},
  {m:3,q:'A velocity–time graph is a straight line from 0 to 24 m/s over 6 s. (a) Calculate the acceleration. (b) Calculate the distance travelled.',pts:['Gradient = 24 ÷ 6','a = 4 m/s²','Area = ½ × 6 × 24','72 m'],model:'(a) <b>4 m/s²</b>. (b) <b>72 m</b>.'}
 ]},

{t:'f', tag:'both', title:'Acceleration and Newton’s laws', sub:'Resultant force, F = ma, drag and terminal velocity',
 steps:['The resultant force is the sum of all forces, with direction taken into account.','Zero resultant force means constant velocity, including zero.','F = m × a. A bigger force or a smaller mass gives a bigger acceleration.','Drag opposes motion. Terminal velocity is reached when drag equals weight.'],
 what:'A force changes velocity. Balanced forces mean no change in motion, even if the object is moving quickly.',
 formulas:['F = m × a','a = (v − u) ÷ t','v = u + at','v² = u² + 2 × a × s'],
 keys:[['Inertia','Tendency to keep the same velocity; more mass, more inertia.'],['Terminal velocity','Constant speed when weight equals drag.']],
 interactive:{task:'Push the trolley. Change the force and the mass. Find the force that gives an acceleration of 2 m/s² for a 2 kg trolley.',
   params:[{id:'m',label:'Mass',min:1,max:10,step:0.5,value:2,unit:'kg'},{id:'f',label:'Resultant force',min:0,max:30,step:1,value:6,unit:'N'}],
   run(p){const a=p.f/p.m;return{lines:['a = F ÷ m = '+p.f+' ÷ '+p.m+' = <b>'+a.toFixed(2)+' m/s²</b>']};}},
 example:{q:'A 2.0 kg trolley is pushed with 6.0 N. Friction is 2.0 N. Find its acceleration.',s:['Resultant force = 6.0 − 2.0 = 4.0 N forward','a = F ÷ m = 4.0 ÷ 2.0 = 2.0 m/s²']},
 questions:[
  {m:4,q:'A 1200 kg car at 15 m/s brakes and stops in 6.0 s. Calculate the average braking force and state its direction.',pts:['a = (0 − 15) ÷ 6.0 = −2.5 m/s²','F = m × a = 1200 × 2.5','3000 N','Opposite to the direction of motion'],model:'F = 1200 × 2.5 = <b>3000 N</b>, acting <b>opposite to the motion</b>.'},
  {m:6,q:'A 3.0 kg trolley is pushed by a constant 9.0 N, with a constant friction of 3.0 N. It starts from rest. (a) Find the acceleration. (b) Find the speed after 4.0 s. (c) Explain why the velocity–time graph is a straight line.',pts:['Resultant = 6.0 N','a = 6.0 ÷ 3.0 = 2.0 m/s²','v = at = 8.0 m/s','Constant resultant force gives constant acceleration, so constant gradient'],model:'(a) <b>2.0 m/s²</b>. (b) <b>8.0 m/s</b>. (c) The resultant force is constant, so the acceleration is constant; a constant gradient is a straight line.'}
 ]},

{t:'f', tag:'both', title:'Mass, weight and gravity', sub:'W = m × g and why weight changes but mass does not',
 steps:['Weight is the gravitational force on an object: W = m × g.','g is the gravitational field strength: about 10 N/kg on Earth and lower on the Moon.','Mass is the amount of matter and does not change with location.','Weight is in newtons (N); mass is in kilograms (kg).'],
 what:'Weight changes with location because g changes. Mass stays the same everywhere.',
 formulas:['W = m × g','g ≈ 10 N/kg (Earth)'],
 keys:[['Mass','Amount of matter, in kg.'],['Weight','Gravitational force, in N.']],
 interactive:{task:'Move the planet slider. Watch the weight change while the mass stays the same.',
   params:[{id:'m',label:'Mass',min:10,max:100,step:5,value:60,unit:'kg'},{id:'g',label:'Field strength g',min:2,max:25,step:0.5,value:10,unit:'N/kg'}],
   run(p){const w=p.m*p.g;return{lines:['W = m × g = '+p.m+' × '+p.g+' = <b>'+w.toFixed(0)+' N</b>','Mass is still <b>'+p.m+' kg</b>']};}},
 example:{q:'A 60 kg astronaut on Earth (g = 10 N/kg). Find her weight.',s:['W = m × g = 60 × 10 = 600 N']},
 questions:[
  {m:3,q:'Explain why an astronaut’s weight on the Moon is less than on Earth, but her mass is the same.',pts:['Weight = mass × gravitational field strength','The Moon has a lower gravitational field strength','Mass is the amount of matter, which is unchanged'],model:'Weight = m × g. The Moon has a smaller g, so the weight is less. Mass is the amount of matter, which is the same.'}
 ]},

{t:'f', tag:'triple', title:'Momentum and moments', sub:'Conservation of momentum and turning effects',
 steps:['Momentum p = m × v (kg m/s).','Force = change in momentum ÷ time taken, F = (mv − mu) ÷ t. A larger change in momentum over a shorter time gives a larger force (safety features such as crumple zones and airbags increase the time).','In a collision with no external force, total momentum before equals total momentum after.','Moment = force × perpendicular distance from the pivot (N m).','An object is balanced when total clockwise moment equals total anticlockwise moment.'],
 what:'A moment is a turning effect. Doubling the distance from the pivot doubles the moment for the same force.',
 formulas:['p = m × v','F = (mv − mu) ÷ t','moment = F × d'],
 keys:[['Pivot','The point an object turns about.'],['Equilibrium','No resultant force and no resultant moment.']],
 interactive:{task:'Change the force and distance from the pivot. Predict what happens to the moment when you double the distance.',
   params:[{id:'F',label:'Force',min:5,max:50,step:5,value:30,unit:'N'},{id:'d',label:'Distance from pivot',min:0.1,max:1,step:0.05,value:0.4,unit:'m'}],
   run(p){const M=p.F*p.d;return{lines:['moment = F × d = '+p.F+' × '+p.d.toFixed(2)+' = <b>'+M.toFixed(2)+' N m</b>']};}},
 example:{q:'A 0.50 kg ball moves at 4.0 m/s. Find its momentum.',s:['p = m × v = 0.50 × 4.0 = 2.0 kg m/s']},
 questions:[
  {m:3,q:'A 30 N force acts at right angles, 0.40 m from a pivot. Calculate the moment, then state what happens to it if the distance is doubled.',pts:['moment = F × d = 30 × 0.40','12 N m','Doubling d doubles the moment'],model:'<b>12 N m</b>. Doubling the distance doubles the moment to 24 N m.'},
  {m:3,q:'A 60 kg trolley moving at 3.0 m/s collides with and sticks to a stationary 20 kg trolley. Calculate their velocity after the collision.',pts:['Total momentum before = 60 × 3.0 = 180 kg m/s','Total mass after = 60 + 20 = 80 kg','v = 180 ÷ 80 = 2.25 m/s, in the original direction of motion'],model:'Momentum is conserved: 180 kg m/s before, shared over 80 kg, so <b>2.25 m/s</b> in the original direction.'},
  {m:3,q:'A 0.15 kg ball goes from rest to 30 m/s while in contact with a bat for 0.02 s. Calculate the average force exerted on the ball.',pts:['Change in momentum = 0.15 × 30 = 4.5 kg m/s','F = change in momentum ÷ time = 4.5 ÷ 0.02','225 N'],model:'Change in momentum = 0.15 × 30 = 4.5 kg m/s. F = 4.5 ÷ 0.02 = <b>225 N</b>.'}
 ]},

{t:'e', tag:'both', title:'Current, voltage and resistance', sub:'Ohm’s law and the diode investigation',
 steps:['Current I = charge Q ÷ time t.','Voltage V = energy E ÷ charge Q.','Ohm’s law: V = I × R at constant temperature.','A diode lets current flow in one direction only. Its I–V graph: almost no current in reverse, then a sharp rise in forward current once a threshold voltage is reached (about 0.6 V for a silicon diode; the specification asks for the shape of the graph, not this value).','In the investigation, the ammeter is in series with the component and the voltmeter is in parallel with it.'],
 what:'Current is the flow of charge. Resistance is how strongly a component opposes that flow.',
 formulas:['V = I × R','R = V ÷ I','Q = I × t'],
 keys:[['Ammeter','Measures current; connected in series.'],['Voltmeter','Measures voltage; connected in parallel.'],['Diode','Current flows one way only.']],
 interactive:{task:'Change the voltage and resistance. Find the current that makes the lamp draw 0.50 A with 6.0 V across it.',
   params:[{id:'V',label:'Voltage',min:1,max:12,step:0.5,value:6,unit:'V'},{id:'R',label:'Resistance',min:2,max:24,step:1,value:12,unit:'Ω'}],
   run(p){const I=p.V/p.R;return{lines:['I = V ÷ R = '+p.V+' ÷ '+p.R+' = <b>'+I.toFixed(3)+' A</b>']};}},
 example:{q:'A lamp has 6.0 V across it and 0.50 A flowing through it. Find its resistance.',s:['R = V ÷ I = 6.0 ÷ 0.50 = 12 Ω']},
 questions:[
  {m:3,src:'Inspired by 2024 Nov Paper 1P Q9',q:'A component has 3.6 V across it and a current of 0.20 A. (a) Calculate its resistance. (b) A 12 Ω resistor is added in series and the supply stays at 3.6 V. Calculate the new current.',pts:['R = V ÷ I = 3.6 ÷ 0.20','18 Ω','Total R = 18 + 12 = 30 Ω','I = 3.6 ÷ 30 = 0.12 A'],model:'(a) <b>18 Ω</b>. (b) Total resistance 30 Ω, so I = 3.6 ÷ 30 = <b>0.12 A</b>, smaller because total resistance is greater.'}
 ]},

{t:'e', tag:'both', title:'Series and parallel circuits', sub:'How voltage, current and resistance behave in each arrangement',
 steps:['Series: one loop. The same current everywhere; voltages add up to the supply; resistances add.','Parallel: branches. Each branch has the full supply voltage; branch currents add; total resistance is smaller than the smallest branch.','Adding a parallel branch gives the current another path, so total resistance falls.'],
 what:'In series, one broken component stops all the others. In parallel, each device keeps the full supply voltage.',
 formulas:['R(total) = R1 + R2 (series)','1 ÷ R(total) = 1 ÷ R1 + 1 ÷ R2 (parallel)'],
 keys:[['Series','One path for the current.'],['Parallel','Several paths for the current.']],
 interactive:{task:'Set the mode to series (0) or parallel (1). Predict whether the total resistance will be bigger or smaller than 4 Ω when R2 is 6 Ω.',
   params:[{id:'mode',label:'Mode (0 = series, 1 = parallel)',min:0,max:1,step:1,value:0,unit:''},{id:'R1',label:'R1',min:2,max:20,step:1,value:4,unit:'Ω'},{id:'R2',label:'R2',min:2,max:20,step:1,value:6,unit:'Ω'}],
   run(p){const Rt=p.mode===0?p.R1+p.R2:1/(1/p.R1+1/p.R2);return{lines:[(p.mode===0?'Series':'Parallel')+': R total = <b>'+Rt.toFixed(2)+' Ω</b>']};}},
 example:{q:'Resistors of 4 Ω and 6 Ω are in series with a 20 V supply. Find the voltage across the 6 Ω resistor.',s:['R(total) = 10 Ω; I = 20 ÷ 10 = 2.0 A','V across 6 Ω = 2.0 × 6 = 12 V']},
 questions:[
  {m:6,q:'A 6 Ω and a 3 Ω resistor are in parallel across 12 V. (a) Find the total resistance. (b) Find the current in each. (c) Find the total current. (d) Explain why the total resistance is less than 3 Ω.',pts:['1 ÷ R = 1 ÷ 6 + 1 ÷ 3, so R = 2 Ω','2 A in the 6 Ω and 4 A in the 3 Ω','Total current 6 A','Extra parallel branch gives another path, so resistance falls'],model:'(a) <b>2 Ω</b>. (b) <b>2 A</b> and <b>4 A</b>. (c) <b>6 A</b>. (d) Each extra branch gives charge another route, so total resistance is less than the smallest branch.'}
 ]},

{t:'e', tag:'both', title:'Power, energy and mains electricity', sub:'P = IV, E = Pt, and the 230 V supply',
 steps:['Power P = I × V (watts).','Energy E = P × t = V × I × t (joules).','UK-style mains is about 230 V AC, with live, neutral and earth wires. Mains is alternating current (a.c.); a cell or battery supplies direct current (d.c.).','One kilowatt-hour is the energy used by a 1 kW appliance in one hour (3.6 MJ).'],
 what:'For the same voltage, an appliance with a higher power rating draws more current.',
 formulas:['P = I × V','E = V × I × t','E = P × t'],
 keys:[['Live wire','Carries the alternating supply, about 230 V.'],['Neutral wire','Completes the circuit; close to 0 V.'],['Earth wire','Safety wire; carries fault current to earth.']],
 interactive:{task:'Change the power of the appliance. Find which power gives a current of 2.0 A on the mains.',
   params:[{id:'P',label:'Power',min:100,max:3000,step:50,value:460,unit:'W'},{id:'t',label:'Time on',min:1,max:60,step:1,value:3,unit:'min'}],
   run(p){const I=p.P/230,E=p.P*p.t*60/1000;return{lines:['I = P ÷ V = '+p.P+' ÷ 230 = <b>'+I.toFixed(2)+' A</b>','E = P × t = <b>'+E.toFixed(1)+' kJ</b> ('+p.t+' min)']};}},
 example:{q:'A 2.0 kW kettle runs for 3 minutes. Find the energy transferred.',s:['E = P × t = 2000 × 180 = 360 000 J (360 kJ)']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q3',q:'An appliance has a power of 460 W on the 230 V mains. Calculate the current it draws.',pts:['I = P ÷ V = 460 ÷ 230','2.0 A'],model:'I = 460 ÷ 230 = <b>2.0 A</b>'}
 ]},

{t:'e', tag:'both', title:'Electrical safety: fuses, circuit breakers and earthing', sub:'Why plastic insulates and how protection works',
 steps:['A fuse has a thin wire that melts when the current is too high, breaking the circuit.','A circuit breaker is a switch that trips when the current is too high and can be reset.','A circuit breaker responds faster and can be reused, so it is often preferred.','Plastic is an electrical insulator, so it prevents electric shock when touched.','Double insulation: an appliance with a plastic casing and no earth wire.','The earth wire carries fault current away so a fuse blows and the case is safe.'],
 what:'Protection devices stop too much current flowing, which would overheat wires and cause fire or shock.',
 formulas:['Fuse rating: just above the normal working current'],
 keys:[['Insulator','Does not allow charge to flow; covers wires.'],['Fault current','Large current from a fault, e.g. a live wire touching the metal case.']],
 interactive:{task:'Set the current. Predict at what current a 5 A fuse will blow.',
   params:[{id:'I',label:'Current',min:0,max:15,step:0.5,value:3,unit:'A'},{id:'F',label:'Fuse rating',min:3,max:13,step:1,value:5,unit:'A'}],
   run(p){const ok=p.I<=p.F;return{lines:[ok?'<b>Safe</b>: current is at or below the fuse rating.':'<b>Fuse blows</b>: current is above the fuse rating, so the circuit is broken.']};}},
 example:{q:'Explain why the metal case of an appliance is connected to earth.',s:['A fault could make the case live','The earth wire carries current away, blowing the fuse and making the case safe']},
 questions:[
  {m:2,src:'Inspired by 2024 Nov Paper 1P Q3',q:'Give two ways a circuit breaker is better than a fuse.',pts:['Responds faster to a current surge','Can be reset rather than replaced'],model:'It responds faster to a surge in current and can be reset rather than replaced.'},
  {m:2,q:'Explain why plastic is used to cover mains wires.',pts:['Plastic is an electrical insulator','Prevents electric shock when touched'],model:'Plastic does not conduct charge, so touching the wire does not give an electric shock.'}
 ]},
{t:'f', tag:'both', title:'Stopping distance', sub:'Thinking distance, braking distance and what affects them',
 steps:['Stopping distance = thinking distance + braking distance.','Thinking distance: distance covered during the driver’s reaction time. It rises with speed, tiredness, alcohol and drugs.','Braking distance: distance covered while the brakes are applied. It rises with speed, the vehicle’s mass, and poor road or tyre conditions.','Braking distance rises much faster than speed, so doubling the speed more than doubles the braking distance.'],
 what:'Stopping distance depends on how fast you go, how quickly you react and how well the brakes and road grip work.',
 formulas:['stopping distance = thinking distance + braking distance'],
 keys:[['Thinking distance','Distance covered during reaction time.'],['Braking distance','Distance covered while braking.']],
 interactive:{task:'Set the speed. Predict how the braking distance changes when the speed doubles.',
   params:[{id:'v',label:'Speed',min:5,max:30,step:1,value:15,unit:'m/s'}],
   run(p){const td=p.v*0.7,bd=p.v*p.v/12;return{lines:['Thinking distance ≈ '+p.v+' × 0.7 = <b>'+td.toFixed(1)+' m</b>','Braking distance ≈ '+p.v+'² ÷ 12 = <b>'+bd.toFixed(1)+' m</b>','Stopping distance ≈ <b>'+(td+bd).toFixed(1)+' m</b>']};}},
 example:{q:'A car travels at 20 m/s. Its thinking distance is 14 m and braking distance is 33 m. Find the stopping distance.',s:['Stopping distance = 14 + 33 = 47 m']},
 questions:[
  {m:4,q:'State two factors that affect thinking distance and two factors that affect braking distance.',pts:['Thinking: tiredness, alcohol or drugs','Thinking: speed','Braking: vehicle mass or speed','Braking: road or tyre condition'],model:'Thinking distance: tiredness, alcohol, drugs (or speed). Braking distance: mass of the vehicle, road or tyre condition (or speed).'},
  {m:2,q:'A car has a thinking distance of 12 m and a braking distance of 30 m. Calculate its stopping distance.',pts:['12 + 30','42 m'],model:'<b>42 m</b>'}
 ]},

{t:'f', tag:'both', title:'Force, extension and Hooke’s law', sub:'Springs, elastic behaviour and the linear region',
 steps:['x = extension: how far the spring has stretched from its natural length (length − original length). Measure in metres: 1 cm = 0.01 m.','Hooke’s law: up to the limit of proportionality, extension is directly proportional to force: F = k × x.','On a force–extension graph this is a straight line through the origin. Its gradient is the spring constant k (N/m).','The line is straight only in the linear region. Past the limit of proportionality it curves, so F = k × x no longer applies.','Elastic behaviour: the spring returns to its original length when the force is removed. Beyond the elastic limit, the change is permanent.'],
 what:'A spring stretches more when the force increases. A straight force–extension graph through the origin means extension is proportional to force (Hooke’s law).',
 formulas:['F = k × x (Hooke’s law)'],
 keys:[['Spring constant k','Gradient of the force–extension graph (N/m). Larger k = stiffer spring.'],['Limit of proportionality','The point where the straight line stops. Hooke’s law no longer applies beyond it.'],['Elastic limit','Beyond it, the material is permanently deformed.']],
 interactive:{task:'Set the force and spring constant. Predict the extension, then check the graph: the point should sit on the straight line through the origin.',
   params:[{id:'F',label:'Force',min:0,max:20,step:1,value:6,unit:'N'},{id:'k',label:'Spring constant',min:10,max:100,step:5,value:40,unit:'N/m'}],
   run(p){
     const x=p.F/p.k, xc=Math.min(x,0.5), xe=Math.min(20/p.k,0.5), Fe=p.k*xe;
     const X=v=>(45+v*540).toFixed(1), Y=f=>(170-f*7).toFixed(1);
     let svg='';
     for(let m=0;m<=0.5001;m+=0.1){svg+='<line x1="'+X(m)+'" y1="170" x2="'+X(m)+'" y2="174" stroke="#a9b8d6"/><text x="'+X(m)+'" y="185" fill="#a9b8d6" font-size="10" text-anchor="middle">'+m.toFixed(1)+'</text>';}
     for(let f=0;f<=20;f+=5){svg+='<line x1="41" y1="'+Y(f)+'" x2="45" y2="'+Y(f)+'" stroke="#a9b8d6"/><text x="38" y="'+(+Y(f)+3)+'" fill="#a9b8d6" font-size="10" text-anchor="end">'+f+'</text>';}
     svg+='<line x1="45" y1="170" x2="320" y2="170" stroke="#a9b8d6"/><line x1="45" y1="30" x2="45" y2="170" stroke="#a9b8d6"/>';
     svg+='<text x="182" y="198" fill="#fff" font-size="11" text-anchor="middle">Extension x (m)</text><text x="12" y="100" fill="#fff" font-size="11" text-anchor="middle" transform="rotate(-90 12 100)">Force F (N)</text>';
     svg+='<line x1="45" y1="170" x2="'+X(xe)+'" y2="'+Y(Fe)+'" stroke="#5fd3ff" stroke-width="2"/>';
     svg+='<text x="50" y="40" fill="#5fd3ff" font-size="10">Blue line = this spring</text><text x="50" y="53" fill="#ffd166" font-size="10">Yellow dot = your F and x</text>';
     svg+='<text x="200" y="40" fill="#ffd166" font-size="10">F = '+p.F+' N</text><text x="200" y="53" fill="#ffd166" font-size="10">x = '+x.toFixed(3)+' m</text>';
     svg+='<line x1="'+X(xc)+'" y1="170" x2="'+X(xc)+'" y2="'+Y(p.F)+'" stroke="#ffd166" stroke-dasharray="4 3"/><line x1="45" y1="'+Y(p.F)+'" x2="'+X(xc)+'" y2="'+Y(p.F)+'" stroke="#ffd166" stroke-dasharray="4 3"/>';
     svg+='<circle cx="'+X(xc)+'" cy="'+Y(p.F)+'" r="5" fill="#ffd166"/>';
     const off = x>0.5 ? ' (outside the graph: the axis stops at 0.5 m)' : '';
     return {svg:svg, lines:['Read across: F = <b>'+p.F+' N</b> → along the blue line → x = <b>'+x.toFixed(3)+' m</b> ('+(x*100).toFixed(1)+' cm)'+off, 'The gradient of the blue line is k = '+p.k+' N/m.']};
   }},
 example:{q:'A spring has k = 40 N/m. Find the extension for a 6 N force, then check it on the graph.',s:['Use F = k × x, so x = F ÷ k = 6 ÷ 40 = 0.15 m (15 cm).','On the graph: find 6 N on the force axis, go across to the straight line, then down to 0.15 m on the extension axis.','Check the gradient: 6 N ÷ 0.15 m = 40 N/m, which is k.']},
 questions:[
  {m:3,q:'A spring extends by 4.0 cm under a force of 2.0 N. (a) Calculate the spring constant. (b) Calculate the extension for a force of 5.0 N, assuming Hooke’s law applies.',pts:['k = F ÷ x = 2.0 ÷ 0.040 = 50 N/m','x = 5.0 ÷ 50 = 0.10 m','10 cm'],model:'(a) <b>50 N/m</b>. (b) <b>10 cm</b>.'},
  {m:2,q:'Explain what is meant by elastic behaviour.',pts:['Material returns to its original shape when the force is removed','Deformation is reversed'],model:'The material returns to its original shape when the forces causing the deformation are removed.'},
  {m:3,q:'A metal spring obeys Hooke’s law. Sketch a graph of extension against force as the spring is stretched. Label both axes.',pts:['Axes labelled extension (or length stretched) and force (or load)','Straight line of positive gradient through the origin','Limit of proportionality marked where the line stops being straight (a curve after it is fine)'],model:'Extension on the horizontal axis and force on the vertical axis. A straight line of positive gradient through the origin, with the limit of proportionality marked where it curves.'},
  {m:3,q:'An object hangs at rest from a spring. It is pulled down and then released. Explain how and why its acceleration changes as it moves up towards its resting position.',pts:['Acceleration decreases to zero','Spring extension decreases, so the spring force decreases','Weight stays the same','Resultant force decreases to zero at the resting position'],model:'The acceleration decreases to zero. The spring extension decreases, so the upward spring force decreases. The weight stays the same, so the resultant force decreases to zero at the resting position.'}
 ]},

{t:'f', tag:'triple', title:'Newton’s third law', sub:'Action and reaction forces on different objects',
 steps:['Newton’s third law: when object A exerts a force on object B, object B exerts an equal and opposite force on object A.','The two forces are the same type of force and act on different objects.','Because they act on different objects, they do not cancel out.'],
 what:'Action and reaction forces come in pairs, e.g. a rocket pushes gas backwards while the gas pushes the rocket forwards.',
 formulas:['force on A by B = − force on B by A'],
 keys:[['Action–reaction pair','Two equal and opposite forces on different objects.']],
 interactive:{task:'Set the force a trolley pushes on a wall. Predict the force the wall pushes back with.',
   params:[{id:'F',label:'Force on wall',min:0,max:100,step:5,value:30,unit:'N'}],
   run(p){return{lines:['Force from wall on trolley = <b>'+p.F+' N</b>, in the opposite direction']};}},
 example:{q:'A swimmer pushes the water backwards. State the force the water exerts on the swimmer.',s:['An equal force forwards on the swimmer']},
 questions:[
  {m:2,q:'A book rests on a table. Explain why the table pushes up on the book with a force equal to the book’s weight.',pts:['Book pushes down on table','Table pushes up with equal force','Forces act on different objects'],model:'The book pushes down on the table, and the table pushes up on the book with an equal and opposite force. These act on different objects.'}
 ]},
{t:'e', tag:'both', title:'Light-dependent resistors and thermistors', sub:'How resistance changes with light and temperature',
 steps:['A light-dependent resistor (LDR) has a resistance that falls as light intensity increases.','A thermistor has a resistance that falls as its temperature increases.','Lower resistance gives a higher current for the same voltage (I = V ÷ R).','LEDs emit light when a current flows in the forward direction, so they can show that a current is present.'],
 what:'Changing the light or temperature changes the resistance, which changes the current in the circuit.',
 formulas:['I = V ÷ R'],
 keys:[['LDR','Resistance falls as light increases.'],['Thermistor','Resistance falls as temperature increases.']],
 interactive:{task:'Choose a component and change its condition. Predict whether the current increases or decreases.',
   params:[{id:'c',label:'Component (0 LDR, 1 thermistor)',min:0,max:1,step:1,value:0,unit:''},{id:'x',label:'Light level or temperature (low to high)',min:0,max:100,step:5,value:20,unit:''}],
   run(p){const hi=p.x>50;const txt=p.c===0?(hi?'More light: lower resistance, higher current':'Less light: higher resistance, lower current'):(hi?'Warmer: lower resistance, higher current':'Cooler: higher resistance, lower current');return{lines:['<b>'+txt+'</b>']};}},
 example:{q:'Describe how the resistance of a thermistor changes as it gets hotter.',s:['The resistance falls']},
 questions:[
  {m:3,q:'Describe how an LDR can be used in an automatic street light, and explain how it works.',pts:['LDR in a circuit that switches the lamp on','Resistance is high in the dark, so current is low','Resistance is low in daylight, so the lamp is off'],model:'The LDR is connected in a circuit that switches the lamp. In the dark its resistance is high, so the current is too small to keep the lamp on, and the lamp is switched on. In daylight its resistance is low, so the lamp is off.'},
  {m:2,q:'A thermistor is in series with a fixed resistor. The temperature of the thermistor increases. State and explain what happens to the voltage across the fixed resistor.',pts:['Thermistor resistance falls','Current increases','Voltage across the fixed resistor increases'],model:'The thermistor resistance falls, so the current rises. The voltage across the fixed resistor increases.'}
 ]}
);
