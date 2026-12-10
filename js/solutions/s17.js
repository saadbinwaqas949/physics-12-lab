/* Chapter 17 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('17-NP-2', R`
ask: The equation of an alternating current is given. Read its rms value and its frequency from the equation.
given:
- Equation of the current | I=420\sin(100\pi t)
find:
- (a) rms current | I_{rms}=\,?
- (b) Frequency | f=\,?
idea: Every sine current has the same shape: $I=I_0\sin(\omega t)$. Compare our equation with it, part by part, and it tells us the peak value $I_0$ and the angular frequency $\omega$. Then $I_{rms}=\frac{I_0}{\sqrt2}$ and $\omega=2\pi f$.
# Write the two equations together and compare
: \text{Given:}\quad I=420\sin(100\pi t)
: \text{Standard:}\quad I=I_0\sin(\omega t)
# Read off the peak current
The number in front of the sine is the peak:
: I_0=420\U{A}
# Read off the angular frequency
The number multiplying $t$ is $\omega$:
: \omega=100\pi\U{rad s^-1}
## (a) rms current
# Write the formula
: I_{rms}=\frac{I_0}{\sqrt{2}}
# Put in the value
: I_{rms}=\frac{420}{1.414}=297\U{A}
## (b) Frequency
# Write the formula and make f the subject
: \omega=2\pi f
Divide both sides by $2\pi$:
: f=\frac{\omega}{2\pi}
# Put in the value
: f=\frac{100\pi}{2\pi}
$\pi$ cancels and $100\div2=50$:
: f=50\U{Hz}
check: The rms value must be smaller than the peak: 297 A is 0.707 of 420 A. And 50 Hz is the mains frequency in Pakistan.
tip: $100\pi$ is the **angular** frequency, not the frequency. Divide by $2\pi$.
`);

  S('17-NP-3', R`
ask: An alternating current flows in the first (primary) coil of a transformer. Because it keeps changing, it makes a voltage in the second (secondary) coil. What is the average size of that voltage?
given:
- Frequency | f=50\U{Hz}
- Peak current in the primary | I_0=1\U{A}
- Mutual inductance | M=1.5\U{H}
find:
- Mean induced voltage | \varepsilon_{mean}=\,?
idea: The voltage in the second coil depends on how fast the current in the first coil changes: $\varepsilon=M\frac{\Delta I}{\Delta t}$. Over a whole cycle the plus and minus parts cancel, so "mean" is taken while the current goes one way, from 0 up to its peak. That takes a quarter of a cycle.
# Find the time of one full cycle
: T=\frac{1}{f}
: T=\frac{1}{50}=0.02\U{s}
# Find the time from zero to peak
A sine wave goes 0 → peak → 0 → negative peak → 0. The first part is one quarter of the cycle:
: \Delta t=\frac{T}{4}
: \Delta t=\frac{0.02}{4}=0.005\U{s}
# Find the change in current
In that time the current rises from 0 to 1 A:
: \Delta I=1-0=1\U{A}
# Write the formula for mutual induction
: \varepsilon_{mean}=M\,\frac{\Delta I}{\Delta t}
(The minus sign in $\varepsilon=-M\frac{\Delta I}{\Delta t}$ only shows the direction. We want the size.)
# Put in the values
: \varepsilon_{mean}=1.5*\frac{1}{0.005}
# Work it out
$1\div0.005=200$, so the current changes at 200 A per second:
: \varepsilon_{mean}=1.5*200=300\U{V}
check: Guide books often do it another way and get the same value: the peak voltage is $M\omega I_0=1.5*2\pi*50*1=471$ V, and the mean of a sine over half a cycle is $\frac2\pi$ of the peak, so $\frac2\pi*471=300$ V.
tip: Do not use the whole period 0.02 s. The current reaches its peak in only a **quarter** of that time.
`);

  S('17-NP-4', R`
ask: A capacitor is connected to an AC supply. How strongly does it oppose the current (its reactance)? How much current flows?
given:
- Voltage of the source | V=220\U{V}
- Frequency | f=2\U{kHz}=2000\U{Hz}
- Capacitance | C=10\U{µF}=10e-6\U{F}
find:
- (a) Reactance of the capacitor | X_C=\,?
- (b) Current | I=\,?
idea: The opposition of a capacitor to AC is $X_C=\frac{1}{2\pi fC}$. It is measured in ohms and works like a resistance, so the current comes from Ohm's law with $X_C$ in place of $R$.
## (a) Reactance
# Write the formula
: X_C=\frac{1}{2\pi fC}
# Put in the values
: X_C=\frac{1}{2*3.14*2000*10e-6}
# Work out the bottom line
$2*3.14*2000*10=125600$, so:
: 2*3.14*2000*10e-6=125600e-6=0.1256
# Divide
: X_C=\frac{1}{0.1256}=7.96\U{Ω}
## (b) Current
# Write Ohm's law for a capacitor
: V=I\,X_C
Divide both sides by $X_C$:
: I=\frac{V}{X_C}
# Put in the values
: I=\frac{220}{7.96}=27.6\U{A}
check: The frequency is high, so a capacitor should hardly oppose the current. A small reactance (8 Ω) and a large current (28 A) agree with that.
tip: Change both kHz and µF. Also, $X_C$ is **one over** the product: a common mistake is to stop at 0.1256.
`);

  S('17-NP-5', R`
ask: The current in a coil drops from 50 mA to 30 mA. A changing current makes the coil produce its own voltage (self-induction). How big is this voltage and which way does it act?
given:
- Inductance | L=150\U{mH}=0.150\U{H}
- First current | I_1=50\U{mA}=0.050\U{A}
- Final current | I_2=30\U{mA}=0.030\U{A}
- Time taken | \Delta t=164\U{ms}=0.164\U{s}
find:
- (a) Size of the induced emf | \varepsilon=\,?
- (b) Its direction
idea: The self-induced emf is $\varepsilon=L\frac{\Delta I}{\Delta t}$ in size. Its direction comes from Lenz's law: the coil always fights the **change**.
## (a) Size
# Find the change in current
: \Delta I=0.050-0.030=0.020\U{A}
# Write the formula
: \varepsilon=L\,\frac{\Delta I}{\Delta t}
# Put in the values
: \varepsilon=0.150*\frac{0.020}{0.164}
# Work out the rate of change first
: \frac{0.020}{0.164}=0.122\U{A s^-1}
# Multiply by the inductance
: \varepsilon=0.150*0.122=0.0183\U{V}
Multiply by 1000 to change volts to millivolts:
: \varepsilon=18.3\U{mV}
## (b) Direction
# Use Lenz's law
The current is **decreasing**. The coil does not like this change, so it tries to keep the current going. To do that it must push in the **same direction as the original current**.
check: The current changes slowly (only 0.122 A per second), so a small voltage of a few millivolts is right.
tip: If the current were **increasing**, the induced emf would be in the opposite direction. Always ask "is it rising or falling?" first.
`);

  S('17-X-NP-1', R`
ask: A coil with almost no resistance is joined to the mains. How much does it oppose the AC, and how much current flows? What changes if the frequency is doubled?
given:
- Inductance | L=0.2\U{H}
- Voltage (rms) | V=220\U{V}
- Frequency | f=50\U{Hz} | then 100 Hz
find:
- Reactance | X_L=\,?
- rms current | I=\,?
- Current at 100 Hz | I'=\,?
idea: The opposition of a coil to AC is $X_L=2\pi fL$. With no resistance, the current is simply $I=\frac{V}{X_L}$.
## At 50 Hz
# Write the formula for inductive reactance
: X_L=2\pi fL
# Put in the values
: X_L=2*3.14*50*0.2
: X_L=62.8\U{Ω}
# Find the current
: I=\frac{V}{X_L}
: I=\frac{220}{62.8}=3.50\U{A}
## At 100 Hz
# See what happens to the reactance
$X_L$ is proportional to $f$. Double the frequency gives double the reactance:
: X_L'=2*62.8=125.6\U{Ω}
# Find the new current
: I'=\frac{220}{125.6}=1.75\U{A}
check: Twice the opposition gives half the current: $3.50\div2=1.75$ A.
tip: A coil opposes **high** frequencies more. A capacitor does the opposite. Do not mix up the two formulas.
`);

  S('17-X-NP-2', R`
ask: A resistor, a coil and a capacitor are joined one after another to an AC supply. Find the total opposition (impedance), the current, and the angle between voltage and current.
given:
- Resistance | R=40\U{Ω}
- Inductance | L=0.5\U{H}
- Capacitance | C=20\U{µF}=20e-6\U{F}
- Voltage | V=200\U{V}
- Frequency | f=50\U{Hz}
find:
- Impedance | Z=\,?
- Current | I=\,?
- Phase angle | \varphi=\,?
idea: First find the two reactances. The coil and the capacitor act in **opposite** directions, so we subtract them: $X_L-X_C$. The resistance is at a right angle to that, so we add them like the sides of a right-angled triangle: $Z=\sqrt{R^2+(X_L-X_C)^2}$.
## Impedance
# Find the reactance of the coil
: X_L=2\pi fL
: X_L=2*3.14*50*0.5=157\U{Ω}
# Find the reactance of the capacitor
: X_C=\frac{1}{2\pi fC}
: X_C=\frac{1}{2*3.14*50*20e-6}
Bottom: $2*3.14*50*20=6280$, so it is $6280e-6=0.00628$.
: X_C=\frac{1}{0.00628}=159\U{Ω}
# Subtract the reactances
: X_L-X_C=157-159=-2\U{Ω}
The minus sign means the capacitor is slightly stronger.
# Find the impedance
: Z=\sqrt{R^2+(X_L-X_C)^2}
: Z=\sqrt{(40)^2+(2)^2}
: Z=\sqrt{1600+4}=\sqrt{1604}=40.05\U{Ω}
## Current
# Use Ohm's law with Z
: I=\frac{V}{Z}
: I=\frac{200}{40.05}=4.99\U{A}
So the current is about 5.0 A.
## Phase angle
# Write the formula
: \tan\varphi=\frac{X_L-X_C}{R}
# Put in the values
: \tan\varphi=\frac{-2}{40}=-0.05
: \varphi=\tan^{-1}(-0.05)=-2.9^\circ
The current is ahead of the voltage by about 3°, because the capacitor wins by a little.
check: $X_L$ and $X_C$ almost cancel, so the circuit behaves nearly like the 40 Ω resistor alone. The circuit is almost at resonance.
tip: Never add all three as $40+157+159$. They do not act in the same direction.
`);

  S('17-X-NP-3', R`
ask: At one special frequency the coil and the capacitor cancel each other and the current is largest. Find that frequency and that current.
given:
- Inductance | L=25\U{mH}=0.025\U{H}
- Capacitance | C=0.1\U{µF}=0.1e-6\U{F}
- Resistance | R=10\U{Ω}
- Supply voltage | V=5\U{V}
find:
- Resonance frequency | f_0=\,?
- Current at resonance | I=\,?
idea: At resonance $X_L=X_C$. Writing that out and solving for the frequency gives $f_0=\frac{1}{2\pi\sqrt{LC}}$.
## Resonance frequency
# Start from $X_L=X_C$
: 2\pi f_0L=\frac{1}{2\pi f_0C}
# Solve for the frequency
Multiply both sides by $f_0$ and divide by $2\pi L$:
: f_0^2=\frac{1}{4\pi^2LC}
Take the square root:
: f_0=\frac{1}{2\pi\sqrt{LC}}
# Work out LC first
: LC=0.025*0.1e-6=2.5e-9
# Take its square root
$2.5e-9$ is the same as $25e-10$, which has an easy root:
: \sqrt{25e-10}=5e-5
# Put it in the formula
: f_0=\frac{1}{2*3.14*5e-5}
: f_0=\frac{1}{3.14e-4}=3185\U{Hz}
: f_0=3.18\U{kHz}
## Current at resonance
# The impedance is only R
The two reactances cancel, so nothing but the resistor opposes the current:
: Z=R=10\U{Ω}
# Use Ohm's law
: I=\frac{V}{R}
: I=\frac{5}{10}=0.5\U{A}
check: Small $L$ and small $C$ give a high resonance frequency. A few kHz is right for these values.
tip: To take the root of a power of ten, make the power **even** first ($10^{-9}$ is awkward, $10^{-10}$ is easy).
`);

  S('17-X-NP-4', R`
ask: The mains is called "220 V", but that is the rms value. Find the real peak voltage, the currents, and the average and the greatest power in a 110 Ω resistor.
given:
- rms voltage | V_{rms}=220\U{V}
- Resistance | R=110\U{Ω}
- Frequency | 50\U{Hz} | (not needed)
find:
- Peak voltage | V_0=\,?
- rms current and peak current | I_{rms},\ I_0=\,?
- Mean power and peak power | P_{mean},\ P_0=\,?
idea: Peak value $=\sqrt2\,*$ rms value. Ohm's law works with rms values. The rms values give the **mean** power, and the peak values give the **peak** power.
## Voltage and current
# Find the peak voltage
: V_0=\sqrt{2}\,V_{rms}
: V_0=1.414*220=311\U{V}
# Find the rms current with Ohm's law
: I_{rms}=\frac{V_{rms}}{R}
: I_{rms}=\frac{220}{110}=2\U{A}
# Find the peak current
: I_0=\sqrt{2}\,I_{rms}
: I_0=1.414*2=2.83\U{A}
## Power
# Mean power uses the rms values
: P_{mean}=V_{rms}\,I_{rms}
: P_{mean}=220*2=440\U{W}
# Peak power uses the peak values
: P_0=V_0\,I_0
: P_0=311*2.83=880\U{W}
check: In a resistor the mean power is always half of the peak power: $880\div2=440$ W.
tip: Never mix them, for example peak voltage with rms current.
`);

  S('17-X-NP-5', R`
ask: A coil carrying a current stores energy in its magnetic field. How much? Then the current is cut off very quickly. What average voltage does the coil produce?
given:
- Inductance | L=0.4\U{H}
- Current | I=3\U{A}
- Time to switch off | \Delta t=2\U{ms}=2e-3\U{s}
find:
- Energy stored | U=\,?
- Average induced emf | \varepsilon=\,?
idea: The energy in an inductor is $U=\frac12LI^2$ (it looks like $\frac12mv^2$). The induced emf is $\varepsilon=L\frac{\Delta I}{\Delta t}$.
## Energy
# Write the formula
: U=\frac{1}{2}\,LI^2
# Put in the values
: U=\frac{1}{2}*0.4*(3)^2
Square first: $3^2=9$.
: U=0.2*9=1.8\U{J}
## Induced emf
# Find the change in current
The current falls from 3 A to 0:
: \Delta I=3-0=3\U{A}
# Write the formula
: \varepsilon=L\,\frac{\Delta I}{\Delta t}
# Put in the values
: \varepsilon=0.4*\frac{3}{2e-3}
: \varepsilon=0.4*1500=600\U{V}
check: The voltage is large because the current stops so quickly. This is why a spark can jump across a switch when a big coil is turned off.
tip: Square the current only in the energy formula, not in the emf formula.
`);

  S('17-X-NP-6', R`
ask: Which capacitor has a reactance of 100 Ω at 50 Hz? What is the reactance of the same capacitor at 1 kHz?
given:
- Reactance | X_C=100\U{Ω}
- Frequency | f=50\U{Hz}
- New frequency | f'=1\U{kHz}=1000\U{Hz}
find:
- Capacitance | C=\,?
- New reactance | X_C'=\,?
idea: Use $X_C=\frac{1}{2\pi fC}$. First solve it for $C$. Then notice that $X_C$ gets smaller in the same ratio as $f$ gets bigger.
## Capacitance
# Write the formula
: X_C=\frac{1}{2\pi fC}
# Make C the subject
$C$ and $X_C$ simply change places:
: C=\frac{1}{2\pi f\,X_C}
# Put in the values
: C=\frac{1}{2*3.14*50*100}
: C=\frac{1}{31400}=3.18e-5\U{F}
# Change to microfarads
: C=31.8e-6\U{F}=31.8\U{µF}
## Reactance at 1 kHz
# Compare the two frequencies
: \frac{f'}{f}=\frac{1000}{50}=20
# Divide the reactance by the same number
$X_C$ is proportional to $\frac1f$, so 20 times the frequency means 20 times less reactance:
: X_C'=\frac{100}{20}=5\U{Ω}
check: Putting $f=1000$ Hz and $C=31.8$ µF directly into the formula also gives 5 Ω.
tip: For a capacitor, higher frequency means **less** opposition.
`);

  S('17-X-NP-7', R`
ask: Two coils are near each other. The current in the first coil grows from 0 to 4 A in 0.05 s. What average voltage appears in the second coil?
given:
- Mutual inductance | M=0.15\U{H}
- Current in the first coil at the start | I_1=0
- Current in the first coil at the end | I_2=4\U{A}
- Time taken | \Delta t=0.05\U{s}
find:
- Induced emf in the second coil | \varepsilon_s=\,?
idea: This is mutual induction: a changing current in the primary coil makes an emf in the secondary. Its size is $\varepsilon_s=M\frac{\Delta I_p}{\Delta t}$.
# Find the change in the primary current
: \Delta I_p=4-0=4\U{A}
# Find how fast it changes
: \frac{\Delta I_p}{\Delta t}=\frac{4}{0.05}=80\U{A s^-1}
# Write the formula
: \varepsilon_s=M\,\frac{\Delta I_p}{\Delta t}
The full formula has a minus sign. It shows that the emf opposes the change (Lenz's law). Here we only want the size.
# Put in the values
: \varepsilon_s=0.15*80
: \varepsilon_s=12\U{V}
check: If the current rose in half the time, the rate would double and so would the voltage. Faster change, bigger emf.
tip: Once the current stays steady at 4 A, the emf is **zero**. Only a changing current induces a voltage.
`);
})();
