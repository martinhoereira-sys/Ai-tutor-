/* Extra practice questions, batch B (Energy to Solids). Extends window.EXTRA_Q2. */
window.EXTRA_Q2 = window.EXTRA_Q2 || {};
Object.assign(EXTRA_Q2, {
n1: [
 {m:2, q:'Calculate the kinetic energy of a 2.0 kg ball moving at 6.0 m/s.', pts:['KE = ½ × m × v²','½ × 2.0 × 6.0²','36 J'], model:'KE = ½ × 2.0 × 36 = <b>36 J</b>'},
 {m:2, q:'Calculate the gravitational potential energy gained by a 5.0 kg mass lifted through 3.0 m (g = 10 N/kg).', pts:['GPE = m × g × h','5.0 × 10 × 3.0','150 J'], model:'GPE = 5.0 × 10 × 3.0 = <b>150 J</b>'},
 {m:3, q:'A car of mass 1000 kg travels at 20 m/s. Calculate its kinetic energy. Explain what happens to the kinetic energy if its speed doubles.', pts:['KE = ½ × 1000 × 20² = 200 000 J','KE is proportional to v²','Doubling speed makes KE four times greater'], model:'KE = <b>200 000 J</b>. Because KE depends on v², doubling the speed makes the KE <b>four times</b> bigger.'},
 {m:4, q:'A 0.50 kg ball is dropped from a height of 20 m. Assume air resistance is negligible and g = 10 N/kg. Calculate the speed at the ground.', pts:['GPE lost = 0.50 × 10 × 20 = 100 J','KE at ground = GPE lost = 100 J','½ × 0.50 × v² = 100, so v² = 400','v = 20 m/s'], model:'All GPE becomes KE: ½ × 0.50 × v² = 100, so <b>v = 20 m/s</b>.'}
],
n2: [
 {m:2, q:'A machine receives 500 J of energy and gives out 150 J of useful energy. Calculate its efficiency as a percentage.', pts:['efficiency = useful ÷ total × 100','150 ÷ 500 × 100','30%'], model:'Efficiency = 150 ÷ 500 × 100 = <b>30%</b>'},
 {m:2, q:'A motor transfers 400 J of energy in 20 s. Calculate its power.', pts:['P = E ÷ t','400 ÷ 20','20 W'], model:'<b>20 W</b>'},
 {m:3, q:'A motor has an input power of 100 W and a useful output power of 60 W. Calculate its efficiency and the power wasted.', pts:['Efficiency = 60 ÷ 100 × 100 = 60%','Wasted power = 100 − 60 = 40 W'], model:'Efficiency = <b>60%</b>. Wasted power = <b>40 W</b> (40 J of energy wasted each second).'},
 {m:4, q:'A heater has a power of 2.0 kW and runs for 30 s. Its efficiency is 80%. Calculate the useful energy output.', pts:['Input energy = 2000 × 30 = 60 000 J','Useful energy = 0.80 × 60 000','48 000 J'], model:'Useful energy = <b>48 000 J</b> (48 kJ).'}
],
n3: [
 {m:2, q:'Define a non-renewable energy resource.', pts:['A resource that cannot be replaced at the rate it is used','Example: fossil fuels or uranium'], model:'A non-renewable resource is one that will run out because it cannot be replaced as fast as it is used (e.g. coal, oil, gas or uranium).'},
 {m:2, q:'State one advantage and one disadvantage of wind power.', pts:['Advantage: no fuel needed / no CO₂ emissions in use','Disadvantage: output depends on the wind (intermittent) or visual impact'], model:'Advantage: no fuel is needed and no CO₂ is produced when running. Disadvantage: it is intermittent (depends on wind) or some people object to its appearance.'},
 {m:3, q:'Explain why fossil fuels are described as non-renewable.', pts:['They formed over millions of years','They are used much faster than they form','So they will eventually run out'], model:'Fossil fuels formed over millions of years from dead organisms. They are being used far faster than they form, so they will eventually run out.'},
 {m:3, q:'Explain why nuclear power is described as low-carbon but not renewable.', pts:['Fission produces no CO₂ during operation','Uranium is a finite resource that will run out','So it is not renewable'], model:'Nuclear power produces no CO₂ during operation (low-carbon). However, uranium is a finite resource that will run out, so it is not renewable.'},
 {m:2, q:'Give one advantage of hydroelectric power compared with coal-fired power.', pts:['No fuel is burnt','No CO₂ or smoke produced during operation'], model:'Hydroelectric power burns no fuel, so it produces no CO₂ or smoke during operation.'}
],
n4: [
 {m:2, q:'Explain why metals are good conductors of thermal energy.', pts:['Metals contain free electrons','Electrons move through the metal and transfer energy quickly'], model:'Metals contain free electrons, which move through the metal and transfer thermal energy quickly from hot to cold regions.'},
 {m:2, q:'Give two ways of reducing the energy lost from a house.', pts:['Loft insulation','Double glazing / draught-proofing / cavity wall insulation'], model:'Any two of: loft insulation, double glazing, cavity wall insulation, draught-proofing.'},
 {m:2, q:'A 2.0 kW heater runs for 5.0 minutes. Calculate the energy transferred.', pts:['5.0 min = 300 s','E = P × t = 2000 × 300','600 000 J'], model:'E = 2000 × 300 = <b>600 000 J</b> (600 kJ).'},
 {m:3, q:'Explain why a thick woolly jumper keeps you warm.', pts:['Wool traps air in pockets','Air is a poor conductor of thermal energy','So less energy is conducted away from your body'], model:'The wool traps air, which is a poor conductor. This reduces the rate at which thermal energy is conducted away from your body.'}
],
s1: [
 {m:2, q:'A block has a mass of 500 g and a volume of 250 cm³. Calculate its density.', pts:['density = mass ÷ volume','500 ÷ 250','2.0 g/cm³'], model:'Density = 500 ÷ 250 = <b>2.0 g/cm³</b>'},
 {m:2, q:'Calculate the mass of 40 cm³ of oil with a density of 0.80 g/cm³.', pts:['mass = density × volume','0.80 × 40','32 g'], model:'Mass = 0.80 × 40 = <b>32 g</b>'},
 {m:3, q:'Describe how you would find the volume of an irregular stone using a eureka can.', pts:['Fill the eureka can to the spout with water','Lower the stone in and collect the displaced water in a measuring cylinder','Volume of stone = volume of water displaced'], model:'Fill the eureka can until water flows from the spout. Lower the stone in and collect the displaced water in a measuring cylinder. The volume of water displaced equals the volume of the stone.'},
 {m:3, q:'A block measures 0.20 m × 0.10 m × 0.05 m and has a density of 2700 kg/m³. Calculate its mass.', pts:['Volume = 0.20 × 0.10 × 0.05 = 0.001 m³','mass = 2700 × 0.001','2.7 kg'], model:'Volume = 0.001 m³. Mass = 2700 × 0.001 = <b>2.7 kg</b>.'},
 {m:2, q:'Explain why a solid object sinks in water.', pts:['Its density is greater than the density of water','So it is heavier per unit volume than the water'], model:'The object sinks because its density is greater than the density of water (about 1 g/cm³).'}
],
s2: [
 {m:2, q:'Calculate the pressure at a depth of 0.50 m in water (density 1000 kg/m³, g = 10 N/kg).', pts:['p = h × ρ × g','0.50 × 1000 × 10','5000 Pa'], model:'p = 0.50 × 1000 × 10 = <b>5000 Pa</b>'},
 {m:3, q:'Calculate the depth at which the pressure in water is 20 000 Pa (density 1000 kg/m³, g = 10 N/kg).', pts:['h = p ÷ (ρ × g)','20 000 ÷ (1000 × 10)','2.0 m'], model:'h = 20 000 ÷ 10 000 = <b>2.0 m</b>'},
 {m:3, q:'Explain why the walls of a dam are thicker at the bottom than at the top.', pts:['Pressure increases with depth','The water pressure is greater at the bottom','So the wall must be thicker there to withstand it'], model:'Pressure in a liquid increases with depth. The pressure is greatest at the bottom, so the wall must be thicker there to withstand the greater force.'},
 {m:3, q:'Calculate the pressure at a depth of 4.0 m in seawater of density 1030 kg/m³ (g = 10 N/kg), not including atmospheric pressure.', pts:['p = h × ρ × g','4.0 × 1030 × 10','41 200 Pa'], model:'p = 4.0 × 1030 × 10 = <b>41 200 Pa</b>'}
],
s3: [
 {m:3, q:'A gas has a volume of 200 cm³ at a pressure of 100 kPa. It is compressed to 50 cm³ at constant temperature. Calculate the new pressure.', pts:['p1 × V1 = p2 × V2','100 × 200 = p2 × 50','p2 = 400 kPa'], model:'p2 = (100 × 200) ÷ 50 = <b>400 kPa</b>'},
 {m:3, q:'A gas has a pressure of 1.0 × 10⁵ Pa at 300 K. It is heated at constant volume to 450 K. Calculate the new pressure.', pts:['p1 ÷ T1 = p2 ÷ T2 (T in kelvin)','p2 = 1.0 × 10⁵ × 450 ÷ 300','1.5 × 10⁵ Pa'], model:'p2 = 1.0 × 10⁵ × 450 ÷ 300 = <b>1.5 × 10⁵ Pa</b>'},
 {m:3, q:'Using the particle model, explain why the pressure of a gas increases when it is heated in a sealed container.', pts:['Particles gain kinetic energy and move faster','They collide with the walls more often and with more force','So the pressure increases'], model:'The particles gain kinetic energy and move faster. They hit the walls more frequently and with greater force, so the pressure increases.'},
 {m:2, q:'Describe the arrangement and movement of the particles in a liquid.', pts:['Particles are close together','They move randomly and slide past each other'], model:'In a liquid the particles are close together, with no fixed positions. They move randomly and can slide past each other.'}
]
});
