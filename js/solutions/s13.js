/* Chapter 13 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('13-NP-1', R`
ask: We have hydrogen gas at standard temperature and pressure. Its molecules move at many different speeds. We want one number that represents them all: the root mean square (rms) speed.
given:
- Density of hydrogen | \rho=8.957e-2\U{kg m^-3}
- Density of mercury | \rho_{Hg}=13600\U{kg m^-3}
- Acceleration due to gravity | g=9.8\U{m s^-2}
- Height of mercury at standard pressure | h=76\U{cm}=0.76\U{m} | (you must remember this: STP means 76 cm of mercury)
find:
- rms speed | v_{rms}=\,?
idea: The pressure formula of the kinetic theory, $P=\frac13\rho\langle v^2\rangle$, joins the three things in this question: pressure, density and speed. We know the density, we can find the pressure from the mercury column, so only the speed is left.
# Find the standard pressure from the mercury column
A column of liquid of height $h$ presses down with pressure $h\rho g$. Standard pressure holds up 76 cm of mercury, so:
: P=h\,\rho_{Hg}\,g
: P=0.76*13600*9.8
: P=1.013e5\U{N m^-2}
This is the usual "1 atmosphere". If you remember it, you may write it directly.
# Write the pressure formula
: P=\frac{1}{3}\,\rho\,\langle v^2\rangle
Here $\langle v^2\rangle$ is the **mean square speed**: the average of the squares of all the speeds.
# Make the mean square speed the subject
Multiply both sides by 3 to remove the fraction:
: 3P=\rho\,\langle v^2\rangle
Now divide both sides by $\rho$:
: \langle v^2\rangle=\frac{3P}{\rho}
# Put in the values
: \langle v^2\rangle=\frac{3*1.013e5}{8.957e-2}
First do the top line: $3*1.013=3.039$.
: \langle v^2\rangle=\frac{3.039e5}{8.957e-2}
# Divide the numbers, then the powers of ten
Numbers: $3.039\div8.957=0.3393$. Powers: $10^5\div10^{-2}=10^{5+2}=10^7$.
: \langle v^2\rangle=0.3393e7=3.393e6\U{m^2 s^-2}
# Take the square root
"Root mean square" means exactly this: the square root of the mean square speed.
: v_{rms}=\sqrt{\langle v^2\rangle}
: v_{rms}=\sqrt{3.393e6}
Square root of the number: $\sqrt{3.393}=1.842$. Square root of the power: halve it, $\sqrt{10^6}=10^3$.
: v_{rms}=1.842e3\U{m s^-1}
check: 1842 m/s is about 1.8 km every second. Hydrogen is the lightest gas, so its molecules should be very fast (oxygen at the same temperature is only about 460 m/s).
tip: Use the density of **hydrogen** in the speed formula. The density of mercury is only for finding the pressure.
`);

  S('13-NP-2', R`
ask: This is the opposite of 13.1. Now the speed of the oxygen molecules is known and we want the pressure they produce.
given:
- Density of oxygen | \rho=1.44\U{kg m^-3}
- rms speed | v_{rms}=456.4\U{m s^-1}
- Temperature | 0^\circ\text{C} | (STP, not needed in the calculation)
find:
- Pressure of the gas | P=\,?
idea: The same formula, $P=\frac13\rho\langle v^2\rangle$. This time the pressure is already the subject, so we only need the mean square speed.
# Turn the rms speed into the mean square speed
The rms speed is the square root of the mean square speed:
: v_{rms}=\sqrt{\langle v^2\rangle}
Square both sides and the root disappears:
: \langle v^2\rangle=v_{rms}^2
# Square the number
: \langle v^2\rangle=(456.4)^2=208301
: \langle v^2\rangle=2.083e5\U{m^2 s^-2}
# Write the pressure formula
: P=\frac{1}{3}\,\rho\,\langle v^2\rangle
# Put in the values
: P=\frac{1}{3}*1.44*2.083e5
# Multiply first
Numbers: $1.44*2.083=3.0$. The power $10^5$ stays as it is.
: P=\frac{1}{3}*3.0e5
# Then divide by 3
: P=1.0e5\U{N m^-2}
check: This is one atmosphere, which is exactly what the pressure at STP should be.
tip: Do not forget to **square** the speed. Using 456.4 directly is the most common mistake here.
`);

  S('13-NP-3', R`
ask: At STP the molecules have some rms speed. We heat the gas until that speed becomes 3 times as big. What is the new temperature?
given:
- First temperature (STP) | T_1=0^\circ\text{C} | which is 0 + 273 = 273 K
- First rms speed | v_1 | (we do not need its value)
- Final rms speed | v_2=3v_1
find:
- Final temperature | T_2=\,?
idea: The rms speed depends on temperature: $v_{rms}=\sqrt{\frac{3kT}{m}}$. We write it for both temperatures and divide, so that everything we do not know ($k$, $m$ and $v_1$) cancels.
# Change the temperature to kelvin
Gas formulas only work in kelvin, so add 273:
: T_1=0+273=273\U{K}
# See how speed depends on temperature
: v_{rms}=\sqrt{\frac{3kT}{m}}
The gas does not change, so $3$, $k$ and $m$ are all constant. Only $T$ changes:
: v_{rms}\propto\sqrt{T}
# Write it as a ratio for the two temperatures
: \frac{v_1}{v_2}=\sqrt{\frac{T_1}{T_2}}
# Put in what we know
$v_2=3v_1$ and $T_1=273$ K:
: \frac{v_1}{3v_1}=\sqrt{\frac{273}{T_2}}
$v_1$ is on the top and bottom, so it cancels:
: \frac{1}{3}=\sqrt{\frac{273}{T_2}}
# Square both sides to remove the root
$\left(\frac13\right)^2=\frac19$, so:
: \frac{1}{9}=\frac{273}{T_2}
# Cross-multiply
: T_2=9*273=2457\U{K}
# Change back to °C
Subtract 273:
: T_2=2457-273=2184^\circ\text{C}
check: Speed goes with the square root of temperature, so 3 times the speed needs $3^2=9$ times the temperature. And $9*273=2457$.
tip: Never use °C inside the ratio. With $T_1=0$ °C the answer would come out as zero.
`);

  S('13-NP-4', R`
ask: A gas fills a box of volume 1 m³. We know its temperature and its (very tiny) pressure. How many molecules are in each cubic metre?
given:
- Temperature | T=80^\circ\text{C} | which is 80 + 273 = 353 K
- Pressure | P=5e-10\U{N m^-2}
- Volume | V=1\U{m^3}
- Boltzmann constant | k=1.38e-23\U{J K^-1}
find:
- Number of molecules per cubic metre | \frac{N}{V}=\,?
idea: The ideal gas law written for molecules is $PV=NkT$, where $N$ is the number of molecules. "Molecules per cubic metre" is $N$ divided by $V$, so we rearrange the law to get $\frac NV$.
# Change the temperature to kelvin
: T=80+273=353\U{K}
# Write the ideal gas law
: PV=NkT
# Make N/V the subject
Divide both sides by $V$:
: P=\frac{N}{V}\,kT
Divide both sides by $kT$:
: \frac{N}{V}=\frac{P}{kT}
# Put in the values
: \frac{N}{V}=\frac{5e-10}{1.38e-23*353}
# Work out the bottom line
$1.38*353=487.1$, so:
: 1.38e-23*353=487.1e-23=4.871e-21
# Divide
Numbers: $5\div4.871=1.026$. Powers: $10^{-10}\div10^{-21}=10^{-10+21}=10^{11}$.
: \frac{N}{V}=\frac{5e-10}{4.871e-21}
: \frac{N}{V}=1.026e11\U{molecules m^-3}
The book writes this as $1.02e11$.
The volume is 1 m³, so the box holds this many molecules in total.
check: Ordinary air has about $2.5e25$ molecules in a cubic metre. Here the pressure is far, far smaller than atmospheric, so the gas must be far emptier. It is nearly a vacuum.
tip: The powers of ten decide this answer. Dividing by $10^{-21}$ means **adding** 21 to the power on top.
`);

  S('13-X-NP-1', R`
ask: Find the rms speed of nitrogen molecules on a warm day (27 °C).
given:
- Molar mass of nitrogen | M=0.028\U{kg mol^-1}
- Temperature | T=27^\circ\text{C} | which is 27 + 273 = 300 K
- Gas constant | R=8.314\U{J mol^-1 K^-1}
find:
- rms speed | v_{rms}=\,?
idea: We know the temperature, so we use the speed formula with $T$ in it: $v_{rms}=\sqrt{\frac{3kT}{m}}$. The question gives $R$ and $M$ instead of $k$ and $m$. That is fine, because $\frac km=\frac RM$ (both top and bottom are just multiplied by Avogadro's number).
# Change the temperature to kelvin
: T=27+273=300\U{K}
# Write the formula with k and m
: v_{rms}=\sqrt{\frac{3kT}{m}}
# Change it to R and M
$R=N_Ak$ and $M=N_Am$, so $\frac km$ can be replaced by $\frac RM$:
: v_{rms}=\sqrt{\frac{3RT}{M}}
# Put in the values
: v_{rms}=\sqrt{\frac{3*8.314*300}{0.028}}
# Work out the top line
: 3*8.314*300=7483
# Divide by the molar mass
: \frac{7483}{0.028}=267250
# Take the square root
: v_{rms}=\sqrt{267250}=517\U{m s^-1}
check: It is larger than the speed of sound in air (about 340 m/s). That is right: sound is passed on by the molecules, so it cannot travel faster than they do.
tip: $M$ must be in kg/mol. Writing 28 instead of 0.028 gives a speed about 30 times too small.
`);

  S('13-X-NP-2', R`
ask: First find the average moving energy (translational kinetic energy) of one molecule at 127 °C. Then find the total for one whole mole of molecules.
given:
- Temperature | T=127^\circ\text{C} | which is 127 + 273 = 400 K
- Boltzmann constant | k=1.38e-23\U{J K^-1}
- Avogadro's number | N_A=6.02e23\U{mol^-1} | (molecules in one mole)
find:
- Average K.E. of one molecule | \langle K.E.\rangle=\,?
- Total K.E. of one mole | E=\,?
idea: The average translational K.E. of a molecule depends only on temperature: $\langle K.E.\rangle=\frac32kT$. It does not matter which gas it is. For a mole, multiply by the number of molecules in a mole.
# Change the temperature to kelvin
: T=127+273=400\U{K}
## (a) One molecule
# Write the formula
: \langle K.E.\rangle=\frac{3}{2}\,kT
# Put in the values
: \langle K.E.\rangle=\frac{3}{2}*1.38e-23*400
# Multiply
Numbers: $1.5*1.38*400=828$.
: \langle K.E.\rangle=828e-23=8.28e-21\U{J}
## (b) One mole
# Multiply by the number of molecules
One mole has $N_A$ molecules, and each has the energy we just found on average:
: E=N_A*\langle K.E.\rangle
: E=6.02e23*8.28e-21
# Multiply numbers and powers separately
Numbers: $6.02*8.28=49.85$. Powers: $10^{23}*10^{-21}=10^{2}$.
: E=49.85e2=4985\U{J}
: E\approx5.0\U{kJ}
check: The short cut $\frac32RT=1.5*8.314*400=4988$ J gives the same value.
tip: One molecule has an unbelievably small energy ($10^{-21}$ J) and a mole has thousands of joules. If your two answers are close to each other, a power of ten is wrong.
`);

  S('13-X-NP-3', R`
ask: From the pressure and density of oxygen, find the rms speed. Then the gas is squeezed into half the space without changing its temperature. What happens to the pressure and to the speed?
given:
- Pressure | P=2.0e5\U{Pa}
- Density | \rho=2.6\U{kg m^-3}
- New volume | V_2=\frac12V_1 | (same temperature)
find:
- rms speed | v_{rms}=\,?
- New pressure and new rms speed | P_2=\,?
idea: Pressure, density and speed are joined by $P=\frac13\rho\langle v^2\rangle$. For the second part, remember that the speed of the molecules depends only on **temperature**.
## First part: the rms speed
# Start from the pressure formula and rearrange
: P=\frac{1}{3}\,\rho\,\langle v^2\rangle
Multiply by 3 and divide by $\rho$:
: \langle v^2\rangle=\frac{3P}{\rho}
# Put in the values
: \langle v^2\rangle=\frac{3*2.0e5}{2.6}=\frac{6.0e5}{2.6}
: \langle v^2\rangle=2.308e5\U{m^2 s^-2}
# Take the square root
: v_{rms}=\sqrt{2.308e5}=480\U{m s^-1}
## Second part: half the volume
# What happens to the speed?
The temperature is the same, so the average kinetic energy is the same, so the molecules move just as fast as before:
: v_{rms}=480\U{m s^-1}
# What happens to the density?
The same mass of gas is now in half the space. Density is mass divided by volume, so half the volume means **double** the density:
: \rho_2=2*2.6=5.2\U{kg m^-3}
# What happens to the pressure?
In $P=\frac13\rho\langle v^2\rangle$ the speed part has not changed but the density has doubled, so the pressure also doubles:
: P_2=2*2.0e5=4.0e5\U{Pa}
check: Boyle's law says the same: at constant temperature, half the volume gives double the pressure.
tip: Squeezing a gas slowly does **not** make the molecules faster. They only hit the walls more often because there are more of them in each cubic metre.
`);
})();
