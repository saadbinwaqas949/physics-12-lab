/* Chapter 13 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('13-CQ-1', R`
idea: Gas molecules keep hitting the walls. Each hit is a tiny push. Billions of tiny pushes every second add up to a steady force, and force divided by area is pressure. We find the push of one molecule, add up all the molecules, then divide by the area.
## What we assume
Take a cubical box full of gas:
- Length of each side $=L$, so area of one face $=L^2$ and volume $V=L^3$
- Number of molecules $=N$
- Mass of each molecule $=m$, so total mass of gas $=Nm$
- All collisions with the walls are perfectly elastic (no K.E. is lost)
First we follow **one** molecule moving along the x-axis with velocity $v_x$ towards face A.
## Force of one molecule
# Change in momentum of the molecule
Before hitting the wall its momentum is $mv_x$. The collision is elastic, so it comes back with the same speed in the opposite direction, and its momentum is $-mv_x$.
: \Delta p=-mv_x-(mv_x)=-2mv_x
The molecule lost $2mv_x$. By Newton's third law the wall gets the same amount in the opposite direction, $+2mv_x$.
# Time between two hits on the same wall
After hitting face A the molecule goes to the opposite wall and comes back. It travels $L+L=2L$ at speed $v_x$. Since time = distance ÷ speed:
: \Delta t=\frac{2L}{v_x}
# Force on the wall
Force is the rate of change of momentum:
: F_1=\frac{\Delta p}{\Delta t}=\frac{2mv_x}{2L/v_x}
Dividing by a fraction means multiplying by it upside down, and the 2's cancel:
: F_1=2mv_x\times\frac{v_x}{2L}=\frac{mv_x^2}{L}
## Pressure of all the molecules
# Add the force of all N molecules
Different molecules have different speeds $v_{1x}, v_{2x}, \dots, v_{Nx}$, so we add their forces:
: F=\frac{m}{L}\left(v_{1x}^2+v_{2x}^2+\dots+v_{Nx}^2\right)
# Use the average of the squares
The mean of the squared velocities is the sum divided by $N$:
: \langle v_x^2\rangle=\frac{v_{1x}^2+v_{2x}^2+\dots+v_{Nx}^2}{N}
So the bracket is equal to $N\langle v_x^2\rangle$, and
: F=\frac{Nm}{L}\langle v_x^2\rangle
We average the squares and not the velocities, because as many molecules move left as right and the simple average of $v_x$ would be zero.
# Divide the force by the area
: P=\frac{F}{L^2}=\frac{Nm}{L^3}\langle v_x^2\rangle
But $L^3$ is the volume $V$:
: P=\frac{Nm}{V}\langle v_x^2\rangle
## From one direction to three directions
# Use the random motion of molecules
A real molecule moves in all three directions. By Pythagoras' theorem in three dimensions:
: \langle v^2\rangle=\langle v_x^2\rangle+\langle v_y^2\rangle+\langle v_z^2\rangle
The motion is random, so no direction is special and the three averages are equal. Therefore $\langle v^2\rangle=3\langle v_x^2\rangle$, or
: \langle v_x^2\rangle=\frac13\langle v^2\rangle
# Write the final result
Put this into the pressure equation:
:= P=\frac13\frac{Nm}{V}\langle v^2\rangle
Multiplying both sides by $V$ gives the second form:
: PV=\frac13Nm\langle v^2\rangle
The density of the gas is $\rho=\frac{Nm}{V}$, which gives the third form:
: P=\frac13\rho\langle v^2\rangle
## Pressure and kinetic energy
We can also write $\frac13m\langle v^2\rangle$ as $\frac23$ of $\frac12m\langle v^2\rangle$:
: P=\frac23\frac NV\left\langle\frac12mv^2\right\rangle
So the pressure of a gas is directly proportional to the average translational kinetic energy of its molecules. Faster molecules hit harder and more often, so the pressure is greater.
tip: Draw the cube with face A and one molecule going in and bouncing back. Say clearly where you use "elastic collision", "Newton's third law" and "random motion", because each one is a marking point.
`);

  E('13-CQ-2', R`
idea: Molecules of a gas do not all move at the same speed. The rms speed is a kind of average that goes with the kinetic energy. The most probable speed is the speed that the largest number of molecules have.
## rms speed
**Definition:** the root mean square (rms) speed is the square root of the mean of the squares of the speeds of all the molecules.
: v_{rms}=\sqrt{\langle v^2\rangle}
Read the name backwards to remember how to find it: **square** every speed, take the **mean**, then take the **root**.
## Expression for the rms speed
# Start from the average kinetic energy
Kinetic theory tells us that the average translational K.E. of one molecule at absolute temperature $T$ is
: \frac12m\langle v^2\rangle=\frac32kT
where $k=1.38\times10^{-23}$ J K$^{-1}$ is Boltzmann's constant and $m$ is the mass of one molecule.
# Make the mean square speed the subject
Multiply both sides by 2:
: m\langle v^2\rangle=3kT
Divide both sides by $m$:
: \langle v^2\rangle=\frac{3kT}{m}
# Take the square root
:= v_{rms}=\sqrt{\frac{3kT}{m}}
# Write it for one mole
Multiply the top and the bottom inside the root by Avogadro's number $N_A$. Since $kN_A=R$ (gas constant) and $mN_A=M$ (molar mass):
: v_{rms}=\sqrt{\frac{3RT}{M}}
# Write it in terms of pressure
From $P=\frac13\rho\langle v^2\rangle$ we get $\langle v^2\rangle=\frac{3P}{\rho}$, so
: v_{rms}=\sqrt{\frac{3P}{\rho}}
.
**What it tells us:** $v_{rms}\propto\sqrt T$, so a hotter gas has faster molecules. Also $v_{rms}\propto\frac{1}{\sqrt m}$, so at the same temperature light molecules (hydrogen) move faster than heavy ones (oxygen).
## Most probable speed
**Definition:** the most probable speed $v_p$ is the speed possessed by the largest number of molecules in the gas. On the Maxwell–Boltzmann graph of number of molecules against speed, it is the speed at the **peak** of the curve.
## Expression for the most probable speed
# Write the distribution of speeds
The number of molecules having speed close to $v$ is proportional to
: f(v)=C\,v^2\,e^{-mv^2/2kT}
where $C$ is a constant for a given gas and temperature.
# Find the peak
At the top of a curve the slope is zero, so we differentiate and put the result equal to zero:
: \frac{df}{dv}=C\,v\,e^{-mv^2/2kT}\left(2-\frac{mv^2}{kT}\right)=0
At the peak only the bracket can be zero:
: 2-\frac{mv_p^2}{kT}=0
# Solve for the speed
Take the second term to the other side and multiply by $\frac{kT}{m}$:
: v_p^2=\frac{2kT}{m}
:= v_p=\sqrt{\frac{2kT}{m}}=\sqrt{\frac{2RT}{M}}
## Comparing the speeds
The mean speed is $\bar v=\sqrt{\frac{8kT}{\pi m}}$. All three have $\sqrt{kT/m}$ in them, so we compare only the numbers:
- Most probable speed: $\sqrt2=1.414$
- Mean speed: $\sqrt{8/\pi}=1.596$
- rms speed: $\sqrt3=1.732$
So $v_p$ is the smallest and $v_{rms}$ is the largest, in the ratio 1 : 1.13 : 1.22. The rms speed is the largest because squaring gives extra weight to the fast molecules.
tip: The question asks only for the two expressions, so the two boxed results with their definitions are the main marks. Add the curve with $v_p$ at the peak and $v_{rms}$ to its right.
`);

  E('13-CQ-3', R`
idea: In a gas, some molecules have little energy and some have a lot. Boltzmann's law tells us how many have each amount: most are in low energy states, and the number drops quickly as the energy goes up. Heating the gas lets more molecules reach the high energies.
## What statistical physics does
One small balloon holds about $10^{22}$ molecules. Nobody can follow each one. **Statistical physics** uses probability instead: it does not say what one molecule will do, but it says very accurately what a huge number of them will do on average.
The molecules of a gas collide billions of times every second, so each molecule's energy keeps changing. But when the gas is at a steady temperature (thermal equilibrium), the **fraction** of molecules in each energy state stays the same.
## Statement of the law
**Boltzmann's distribution law:** the probability of finding a molecule in a particular energy state varies exponentially as the negative of the energy divided by $kT$.
:= N\propto e^{-E/kT}
- $N$ = number of molecules having energy $E$
- $k$ = Boltzmann's constant, $1.38\times10^{-23}$ J K$^{-1}$
- $T$ = absolute temperature
The minus sign means that the number gets **smaller** as the energy gets larger.
## Comparing two energy states
# Write the law for each state
Let $N_1$ molecules be in a lower state of energy $E_1$ and $N_2$ molecules in a higher state of energy $E_2$:
: N_1\propto e^{-E_1/kT}
: N_2\propto e^{-E_2/kT}
# Divide the second by the first
The constant of proportionality is the same, so it cancels:
: \frac{N_2}{N_1}=\frac{e^{-E_2/kT}}{e^{-E_1/kT}}
# Combine the powers
When we divide powers of the same base we subtract them:
: \frac{N_2}{N_1}=e^{-(E_2-E_1)/kT}
Write the energy gap as $\Delta E=E_2-E_1$:
:= \frac{N_2}{N_1}=e^{-\Delta E/kT}
.
The factor $e^{-\Delta E/kT}$ is called the **Boltzmann factor**.
## What the result means
- **Low energy states are fuller.** $\Delta E$ is positive, so the Boltzmann factor is less than 1 and $N_2$ is less than $N_1$.
- **Big gaps are hard to jump.** The larger $\Delta E$ is, the fewer molecules are in the upper state.
- **Heating helps.** When $T$ increases, $\Delta E/kT$ becomes smaller and the factor moves closer to 1, so more molecules reach the higher state.
- **Very cold gas.** As $T$ approaches 0 K, nearly all molecules sit in the lowest state.
**Example:** if the gap is equal to $kT$, then $\frac{N_2}{N_1}=e^{-1}=0.37$. For every 100 molecules in the lower state there are only 37 in the upper one. If the gap is $2kT$, only about 14 are in the upper one, because $e^{-2}=0.135$.
## Link with kinetic theory
Collisions keep changing the speed of every molecule, but the average K.E. stays fixed by the temperature:
: \left\langle\frac12mv^2\right\rangle=\frac32kT
When Boltzmann's law is applied to molecular speeds, it gives the **Maxwell–Boltzmann distribution**: a curve with few slow molecules, a peak at the most probable speed and a long tail of fast molecules.
## Uses
- Air gets thinner with height, because fewer molecules have the extra potential energy $mgh$.
- Evaporation and chemical reactions speed up quickly on heating, because many more molecules have the energy needed.
tip: State the law in words, write $N\propto e^{-E/kT}$ with the meaning of each letter, then derive the ratio $N_2/N_1$. Finish with the effect of temperature.
`);

  E('13-CQ-5', R`
idea: We have two equations for the same quantity PV. One comes from molecules hitting the walls and contains their speed. The other is the gas law and contains the temperature. Putting them equal shows that temperature is nothing but the average kinetic energy of the molecules.
## Derivation
# Result from kinetic theory
The pressure of $N$ molecules, each of mass $m$, in a volume $V$ is $P=\frac13\frac{Nm}{V}\langle v^2\rangle$. Multiply both sides by $V$:
: PV=\frac13Nm\langle v^2\rangle
Call this equation (1).
# Result from the ideal gas law
: PV=nRT
Here $n$ is the number of moles. One mole has $N_A$ molecules, so $n=\frac{N}{N_A}$:
: PV=\frac{N}{N_A}RT
The ratio $\frac{R}{N_A}$ is Boltzmann's constant $k$:
: PV=NkT
Call this equation (2).
# Compare the two equations
The left sides of (1) and (2) are the same, so the right sides must be equal:
: \frac13Nm\langle v^2\rangle=NkT
# Cancel the number of molecules
$N$ is on both sides, so it cancels:
: \frac13m\langle v^2\rangle=kT
# Turn the left side into kinetic energy
Kinetic energy has $\frac12$ in it, not $\frac13$. Multiply both sides by $\frac32$, because $\frac32\times\frac13=\frac12$:
: \frac12m\langle v^2\rangle=\frac32kT
The left side is the average translational K.E. of one molecule:
:= \langle K.E.\rangle=\frac32kT
# Read the result
$\frac32$ and $k$ are both constants, so
: \langle K.E.\rangle\propto T
.
**This proves that the absolute temperature of a gas is a direct measure of the average translational K.E. of its molecules.**
## What this means
- If the absolute temperature is doubled, the average K.E. is doubled.
- At absolute zero ($T=0$ K) the average translational K.E. would be zero.
- The result has no $m$ in it, so it does **not** depend on the kind of gas. Hydrogen and oxygen at the same temperature have the same average K.E. Hydrogen molecules are lighter, so they must move faster.
- When we heat a gas, we are making its molecules move faster.
## Example
Average K.E. of a molecule at room temperature, $T=300$ K:
: \langle K.E.\rangle=\frac32*1.38e-23*300
: \langle K.E.\rangle=6.21e-21\U{J}
This is the same for every gas in the room.
tip: Number your equations (1) and (2) and say "comparing equations (1) and (2)". End with the sentence that $T$ is proportional to average K.E., because that is what the question asked you to show.
`);

  E('13-T-CQ-1', R`
idea: The kinetic theory explains a gas as a crowd of tiny, fast balls that fly about, bounce off each other and off the walls, and ignore each other the rest of the time. A real gas fits this picture best when it is thin and hot.
## Kinetic theory of gases
The **kinetic theory of gases** explains the large-scale properties of a gas (pressure, volume, temperature) using the motion of its molecules. It is built on some basic assumptions called postulates. A gas that obeys them exactly is called an **ideal gas**.
## Postulates
- **Huge number:** a gas contains a very large number of identical molecules. This is why averages work so well.
- **Random motion:** the molecules move continuously in all directions, in straight lines, until they hit something.
- **Very small size:** the total volume of the molecules themselves is negligible compared with the volume of the container. A gas is mostly empty space.
- **No forces at a distance:** molecules do not attract or repel each other except at the moment of a collision. So an ideal gas has only kinetic energy and no potential energy.
- **Elastic collisions:** collisions between molecules, and with the walls, are perfectly elastic. Kinetic energy is not lost, so the gas does not slow down by itself.
- **Short collisions:** the time a collision lasts is negligible compared with the time between two collisions.
- **Newton's laws apply:** the motion of molecules follows the ordinary laws of mechanics.
From these it follows that the average kinetic energy of the molecules depends only on the absolute temperature.
## Why a real gas is different
Two of the postulates are not quite true for real gases such as air or carbon dioxide:
- Real molecules **do have a small size**, so they take up some of the space.
- Real molecules **do attract** each other slightly when they are close.
A real gas behaves like an ideal gas when these two effects become too small to matter.
## Condition 1: low pressure
At low pressure the same number of molecules is spread over a large volume. They are far apart, so:
- their own size is negligible compared with the space around them;
- the attraction between them is almost zero, because it acts only over a short range.
## Condition 2: high temperature
At high temperature the molecules move very fast. They pass each other so quickly, and with so much kinetic energy, that the weak attraction cannot change their motion noticeably.
## Conclusion
**A real gas behaves like an ideal gas at low pressure and high temperature.**
At high pressure and low temperature the opposite happens: the molecules are close and slow, they attract each other strongly, and finally the gas turns into a liquid. An ideal gas could never be liquefied.
tip: Write at least five postulates, one line each. For the second part give the two conditions **with a reason** for each; the reason carries the marks.
`);

  E('13-T-CQ-2', R`
idea: Look at smoke through a microscope and each speck jumps about in a crazy zig-zag path. Nothing visible is pushing it. It is being hit by air molecules we cannot see, so this jumping is proof that molecules exist and never stop moving.
## Definition
**Brownian motion** is the continuous, random, zig-zag motion of tiny particles suspended in a liquid or a gas.
It was first seen in 1827 by the botanist Robert Brown, who noticed pollen grains in water moving about under his microscope. He found that even tiny grains of dead material did the same, so the motion has nothing to do with life.
## How we can see it
- Put a little smoke in a small glass cell and light it from the side.
- Look at it through a microscope. The smoke particles appear as bright dots.
- Each dot moves a short distance, changes direction suddenly, moves again, and so on. It never stops.
## Cause
# Molecules hit the particle from all sides
The molecules of the fluid are moving very fast in random directions, so they strike the suspended particle from every side all the time.
# The hits do not balance
The particle is tiny. At any instant a few more molecules may hit it on one side than on the other, or hit it harder. So there is a small **net force** in one direction and the particle moves that way.
# The direction keeps changing
An instant later the extra hits come from another side. The net force changes direction at random, so the particle follows a zig-zag path.
.
A large object, like a football, is also hit by air molecules. But it is hit by so many on every side that the differences cancel out, and its mass is so large that we see no movement.
## Factors that affect it
- **Temperature:** higher temperature means faster molecules and more vigorous motion.
- **Size of particle:** smaller and lighter particles move more.
- **Viscosity:** motion is faster in a thin (less viscous) fluid than in a thick one.
## How it supports the kinetic theory
The kinetic theory says that matter is made of molecules in continuous random motion. Molecules are too small to see, but Brownian motion shows their effect directly:
- The motion never stops, so the molecules must be moving **continuously**.
- The path is irregular, so the motion of molecules must be **random**.
- It becomes faster on heating, so the kinetic energy of molecules must increase with **temperature**.
In 1905 Einstein worked out the mathematics of Brownian motion. Perrin's measurements agreed with it and gave a value for Avogadro's number, which convinced scientists that atoms and molecules are real.
tip: The key phrase is "unequal (unbalanced) collisions of fluid molecules from different sides". Draw one zig-zag path made of straight lines of different lengths.
`);
})();
