/* Extra practice questions, batch A (Forces to Waves). Added after the existing questions. */
window.EXTRA_Q2 = window.EXTRA_Q2 || {};
Object.assign(EXTRA_Q2, {
f1: [
 {m:2, q:'A snail moves 0.30 m in 150 s. Calculate its speed in mm/s.', pts:['0.30 m = 300 mm','300 ÷ 150','2.0 mm/s'], model:'<b>2.0 mm/s</b>'},
 {m:3, q:'A car travels at a constant 20 m/s for 30 s. Calculate the distance travelled.', pts:['s = v × t','20 × 30','600 m'], model:'s = 20 × 30 = <b>600 m</b>'},
 {m:3, q:'A train takes 2.5 hours to travel 180 km. Calculate its average speed in km/h and in m/s.', pts:['180 ÷ 2.5 = 72 km/h','72 ÷ 3.6 = 20 m/s'], model:'<b>72 km/h</b> = <b>20 m/s</b>.'},
 {m:4, q:'A sprinter accelerates uniformly from rest to 10 m/s in 2.0 s, then runs at 10 m/s. Calculate the time for the 100 m race.', pts:['Distance during acceleration = average speed × time = 5 × 2 = 10 m','Remaining distance = 90 m at 10 m/s','90 ÷ 10 = 9 s','Total = 2 + 9 = 11 s'], model:'The first 10 m takes 2.0 s; the other 90 m takes 9.0 s. Total = <b>11 s</b>.'}
],
f2: [
 {m:2, q:'A 1200 kg car accelerates at 2.0 m/s². Calculate the resultant force on it.', pts:['F = m × a','1200 × 2.0','2400 N'], model:'<b>2400 N</b>'},
 {m:3, q:'A resultant force of 4.0 N acts on a 2.0 kg object that starts from rest. Calculate its speed after 3.0 s.', pts:['a = F ÷ m = 2.0 m/s²','v = u + at = 0 + 2.0 × 3.0','6.0 m/s'], model:'<b>6.0 m/s</b>'},
 {m:4, q:'A 60 kg runner is pulled forward by a force of 300 N. Friction is 120 N. Calculate (a) the resultant force, (b) the acceleration.', pts:['Resultant = 300 − 120 = 180 N','a = 180 ÷ 60 = 3.0 m/s²'], model:'(a) <b>180 N</b> forward. (b) <b>3.0 m/s²</b>.'},
 {m:4, q:'A 0.20 kg ball is dropped from rest and falls with acceleration 10 m/s² (air resistance negligible). Calculate its speed and the distance fallen after 0.50 s.', pts:['v = u + at = 10 × 0.50 = 5.0 m/s','s = ½ × a × t² = ½ × 10 × 0.25 = 1.25 m'], model:'Speed = <b>5.0 m/s</b>. Distance = <b>1.25 m</b>.'}
],
f3: [
 {m:2, q:'Calculate the weight of a 2.0 kg object on Earth (g = 10 N/kg).', pts:['W = m × g','2.0 × 10','20 N'], model:'<b>20 N</b>'},
 {m:3, q:'On Mars, g = 3.7 N/kg. Calculate the weight of a 2.0 kg object on Mars.', pts:['W = m × g','2.0 × 3.7','7.4 N'], model:'<b>7.4 N</b>'},
 {m:2, q:'Calculate the weight of a 0.50 kg apple on Earth (g = 10 N/kg).', pts:['W = 0.50 × 10','5.0 N'], model:'<b>5.0 N</b>'},
 {m:4, q:'An object weighs 150 N on Earth (g = 10 N/kg). Calculate (a) its mass, (b) its weight on the Moon (g = 1.6 N/kg).', pts:['m = W ÷ g = 150 ÷ 10 = 15 kg','W on Moon = 15 × 1.6 = 24 N'], model:'(a) <b>15 kg</b>. (b) <b>24 N</b>.'},
 {m:2, q:'State the difference between mass and weight.', pts:['Mass: amount of matter, measured in kg, does not change','Weight: gravitational force, measured in N, changes with location'], model:'Mass is the amount of matter (kg) and stays the same everywhere. Weight is the gravitational force (N) and changes with the value of g.'}
],
f4: [
 {m:2, q:'Calculate the momentum of a 1200 kg car moving at 15 m/s.', pts:['p = m × v','1200 × 15','18 000 kg m/s'], model:'<b>18 000 kg m/s</b>'},
 {m:3, q:'A 0.10 kg ball moving at 5.0 m/s to the right is caught and stops. Calculate the change in momentum and state its direction.', pts:['Initial momentum = 0.10 × 5.0 = 0.50 kg m/s to the right','Final momentum = 0','Change = 0.50 kg m/s to the left'], model:'Change in momentum = <b>0.50 kg m/s to the left</b>.'},
 {m:4, q:'A 3.0 kg trolley moving at 4.0 m/s to the right collides with a 1.0 kg trolley moving at 2.0 m/s to the left. They stick together. Calculate their velocity afterwards.', pts:['Total momentum = (3.0 × 4.0) + (1.0 × −2.0) = 10 kg m/s','Total mass = 4.0 kg','v = 10 ÷ 4.0 = 2.5 m/s to the right'], model:'<b>2.5 m/s to the right</b>.'},
 {m:3, q:'A spanner is turned by a force of 40 N applied 0.30 m from the nut, at right angles. Calculate the moment.', pts:['moment = F × d','40 × 0.30','12 N m'], model:'<b>12 N m</b>'},
 {m:4, q:'A see-saw: a 500 N child sits 1.5 m from the pivot. A 300 N adult sits on the other side. Calculate the distance from the pivot at which the adult must sit to balance it.', pts:['Child moment = 500 × 1.5 = 750 N m','Adult distance = 750 ÷ 300','2.5 m'], model:'The adult must sit <b>2.5 m</b> from the pivot.'}
],
e1: [
 {m:2, q:'A current of 0.25 A flows for 4.0 minutes. Calculate the charge that flows.', pts:['Convert 4.0 min to 240 s','Q = I × t = 0.25 × 240','60 C'], model:'<b>60 C</b>'},
 {m:3, q:'A 6.0 Ω resistor has 9.0 V across it. Calculate the current through it.', pts:['I = V ÷ R','9.0 ÷ 6.0','1.5 A'], model:'<b>1.5 A</b>'},
 {m:3, q:'A current of 2.0 A flows through a 10 Ω resistor. Calculate the voltage across it and the power it dissipates.', pts:['V = I × R = 2.0 × 10 = 20 V','P = V × I = 20 × 2.0 = 40 W'], model:'Voltage = <b>20 V</b>. Power = <b>40 W</b>.'},
 {m:4, q:'A 9.0 V cell is connected to a 3.0 Ω and a 6.0 Ω resistor in series. Calculate (a) the current, (b) the voltage across the 3.0 Ω resistor.', pts:['R total = 3.0 + 6.0 = 9.0 Ω','I = 9.0 ÷ 9.0 = 1.0 A','V across 3.0 Ω = 1.0 × 3.0 = 3.0 V'], model:'(a) <b>1.0 A</b>. (b) <b>3.0 V</b>.'},
 {m:3, q:'Explain why the resistance of a filament lamp increases as the current through it increases.', pts:['Higher current makes the filament hotter','Metal ions vibrate more','More collisions with electrons, so higher resistance'], model:'More current heats the filament. The metal ions vibrate more, so electrons collide with them more often, which increases the resistance.'}
],
e2: [
 {m:2, q:'Two 8 Ω resistors are connected in parallel. Calculate the total resistance.', pts:['1/R = 1/8 + 1/8 = 1/4','R = 4 Ω'], model:'<b>4 Ω</b>'},
 {m:3, q:'A 5 Ω and a 15 Ω resistor are connected in series to a 20 V supply. Calculate the current and the voltage across the 15 Ω resistor.', pts:['R total = 20 Ω','I = 20 ÷ 20 = 1.0 A','V across 15 Ω = 1.0 × 15 = 15 V'], model:'Current = <b>1.0 A</b>. Voltage across 15 Ω = <b>15 V</b>.'},
 {m:3, q:'A 2 Ω resistor is connected in series with two 4 Ω resistors in parallel. Calculate the total resistance.', pts:['Parallel pair: 1/R = 1/4 + 1/4, so R = 2 Ω','Total = 2 + 2'], model:'Total = <b>4 Ω</b>'},
 {m:4, q:'A 6 V supply is connected to a 3 Ω and a 6 Ω resistor in parallel. Calculate the total current from the supply.', pts:['1/R = 1/3 + 1/6 = 1/2, so R = 2 Ω','I = 6 ÷ 2 = 3 A'], model:'Total current = <b>3 A</b>.'},
 {m:3, q:'Explain why adding a resistor in parallel with others makes the total current from the supply increase.', pts:['Adding a branch gives another path','Total resistance is lower','For the same voltage, I = V ÷ R is larger'], model:'Adding a parallel branch lowers the total resistance. For a fixed supply voltage, I = V ÷ R, so the total current increases.'}
],
e3: [
 {m:2, q:'A device has a power of 60 W and runs for 10 s. Calculate the energy transferred.', pts:['E = P × t','60 × 10','600 J'], model:'<b>600 J</b>'},
 {m:3, q:'A 230 V appliance draws a current of 2.0 A. Calculate its power.', pts:['P = V × I','230 × 2.0','460 W'], model:'<b>460 W</b>'},
 {m:3, q:'A 1.2 kW kettle is used on a 230 V supply. Calculate the current it draws.', pts:['I = P ÷ V = 1200 ÷ 230','5.2 A'], model:'<b>5.2 A</b>'},
 {m:4, q:'A 40 W lamp is used for 5.0 hours each night for 10 nights. Calculate the total energy used in kWh.', pts:['Per night: 40 W × 5.0 h = 200 Wh = 0.20 kWh','10 nights: 0.20 × 10'], model:'Total = <b>2.0 kWh</b>.'},
 {m:2, q:'State the energy transfers in an electric heater.', pts:['Electrical energy','to thermal energy (heat)'], model:'Electrical energy is transferred to thermal energy (heat).'}
],
e4: [
 {m:2, q:'Explain why a fuse must be replaced after it has blown.', pts:['The fuse wire has melted, so the circuit is broken','A new fuse of the same rating is needed'], model:'The wire has melted, so it cannot carry current; a new fuse with the same rating must be fitted.'},
 {m:3, q:'A kettle draws a current of 10 A. Choose a fuse from 3 A, 5 A or 13 A. Explain your choice.', pts:['The fuse must be above the normal current','13 A is the only fuse above 10 A','5 A would blow during normal use'], model:'<b>13 A</b>. It is above the normal current of 10 A, so it does not blow in normal use but protects the wiring from a higher current.'},
 {m:3, q:'Explain one advantage of a circuit breaker over a fuse.', pts:['It can be reset','No need to replace a part after it trips'], model:'A circuit breaker can be reset after it trips, so no new part has to be fitted.'},
 {m:3, q:'A student replaces a 5 A fuse with a 13 A fuse so that it does not blow. Explain why this is dangerous.', pts:['The fuse no longer breaks the circuit at a safe current','Wires can overheat before the fuse blows','This could cause a fire'], model:'The fuse would allow a much larger current before blowing, so the wires could overheat and cause a fire.'}
],
w1: [
 {m:2, q:'A wave has a speed of 340 m/s and a frequency of 85 Hz. Calculate its wavelength.', pts:['λ = v ÷ f','340 ÷ 85','4.0 m'], model:'<b>4.0 m</b>'},
 {m:3, q:'A wave has a wavelength of 0.50 m and a time period of 0.02 s. Calculate its speed.', pts:['f = 1 ÷ T = 50 Hz','v = f × λ = 50 × 0.50','25 m/s'], model:'<b>25 m/s</b>'},
 {m:3, q:'Describe the difference between a longitudinal wave and a transverse wave. Give one example of each.', pts:['Longitudinal: vibrations parallel to travel (sound)','Transverse: vibrations at right angles to travel (light or water waves)'], model:'Longitudinal waves vibrate parallel to the direction of travel (e.g. sound). Transverse waves vibrate at right angles to it (e.g. light).'},
 {m:4, q:'Four complete waves fill a 6.0 m length of rope. The frequency is 2.0 Hz. Calculate the wavelength and the speed.', pts:['λ = 6.0 ÷ 4 = 1.5 m','v = f × λ = 2.0 × 1.5 = 3.0 m/s'], model:'Wavelength = <b>1.5 m</b>. Speed = <b>3.0 m/s</b>.'}
],
w2: [
 {m:2, q:'Define the refractive index of a material.', pts:['Ratio of the speed of light in a vacuum to the speed in the material','Or n = sin i ÷ sin r'], model:'The refractive index is the ratio of the speed of light in a vacuum to the speed of light in the material (n = sin i ÷ sin r).'},
 {m:3, q:'Light travels from glass (n = 1.5) into air at an angle of incidence of 20°. Calculate the angle of refraction.', pts:['sin r = n × sin i = 1.5 × sin 20°','1.5 × 0.342 = 0.513','r ≈ 31°'], model:'<b>r ≈ 31°</b>, bending away from the normal.'},
 {m:3, q:'A pencil standing in water looks bent. Explain why.', pts:['Light refracts as it leaves the water','It bends away from the normal','The image appears to be in a different position'], model:'Light is refracted as it leaves the water and travels into the air. This bends the rays away from the normal, so the pencil appears bent.'},
 {m:2, q:'The speed of light in a material is 2.0 × 10⁸ m/s. Calculate its refractive index.', pts:['n = 3.0 × 10⁸ ÷ 2.0 × 10⁸','1.5'], model:'<b>n = 1.5</b>'}
],
w3: [
 {m:2, q:'Define the critical angle.', pts:['The angle of incidence in a denser material','That gives a refraction angle of 90°'], model:'The critical angle is the angle of incidence in the denser material for which the angle of refraction is 90°.'},
 {m:3, q:'Water has a refractive index of 1.33. Calculate the critical angle for light going from water into air.', pts:['sin c = 1 ÷ 1.33 = 0.752','c ≈ 49°'], model:'<b>c ≈ 49°</b>'},
 {m:2, q:'State two uses of total internal reflection.', pts:['Optical fibres for communication','Prisms in binoculars or periscopes'], model:'Optical fibres (communication) and prisms in binoculars or periscopes.'},
 {m:3, q:'Light in glass meets the surface at 35° to the normal. The critical angle is 42°. Describe what happens to the light.', pts:['35° is less than 42°','Most of the light refracts out into the air','Some light is reflected back into the glass'], model:'The angle is smaller than the critical angle, so most of the light is refracted out into the air, and some is reflected back into the glass.'}
],
w4: [
 {m:2, q:'Put these waves in order of increasing frequency: microwaves, X-rays, radio waves.', pts:['Radio waves (lowest frequency)','Microwaves','X-rays (highest frequency)'], model:'Radio waves, microwaves, X-rays.'},
 {m:2, q:'State the speed of electromagnetic waves in a vacuum.', pts:['3.0 × 10⁸ m/s'], model:'<b>3.0 × 10⁸ m/s</b>'},
 {m:3, q:'Ultraviolet light causes sunburn. Explain why UV is dangerous to skin.', pts:['UV is ionising / damages skin cells','It can damage DNA','This can lead to skin cancer'], model:'UV damages skin cells and DNA, which can cause sunburn and, over time, skin cancer.'},
 {m:3, q:'A radio wave has a wavelength of 3.0 m. Calculate its frequency.', pts:['f = c ÷ λ = 3.0 × 10⁸ ÷ 3.0','1.0 × 10⁸ Hz'], model:'<b>1.0 × 10⁸ Hz</b> (100 MHz)'}
]
});
