/* Chapter 16 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('16-NP-1', R`
ask: A charged particle is at rest in an electric field. The field pushes it and it speeds up. How much kinetic energy does it have after moving 2 m?
given:
- Charge | q=0.1\U{µC}=0.1e-6\U{C}
- Electric field intensity | E=60\U{N C^-1}
- Distance moved | d=2\U{m}
- Starting speed | 0 | (it starts from rest, so its starting K.E. is zero)
find:
- Kinetic energy gained | K.E.=\,?
idea: The field does work on the particle by pushing it. Nothing takes energy away, so all of that work becomes kinetic energy: K.E. gained = work done by the field.
# Start with the work–energy idea
: K.E.=\text{work done by the field}=q\,\Delta V
# Write ΔV using the field
In a uniform field the potential difference is field times distance, $\Delta V=Ed$. So:
: K.E.=q\,(Ed)=qEd
This is the same as force times distance, because the force is $qE$.
# Put in the values
: K.E.=0.1e-6*60*2
# Multiply the numbers
$0.1*60*2=12$:
: K.E.=12e-6\U{J}
# Write it in standard form
: K.E.=1.2e-5\U{J}
check: The force is only $qE=6e-6$ N. Over 2 m that gives $12e-6$ J. A tiny force gives a tiny energy.
tip: The prefix µ (micro) means $10^{-6}$. Writing $10^{-3}$ (milli) by mistake makes the answer 1000 times too big.
`);

  S('16-NP-2', R`
ask: An electron starts from rest and is pulled through a potential difference until it moves at $2e6$ m/s. How many volts are needed?
given:
- Final speed | v=2e6\U{m s^-1}
- Charge of an electron | e=1.6e-19\U{C}
- Mass of an electron | m=9.11e-31\U{kg}
find:
- Potential difference | \Delta V=\,?
idea: The electric work done on the electron ($e\,\Delta V$) becomes its kinetic energy ($\frac12mv^2$). Put them equal and solve for $\Delta V$.
# Put the two energies equal
: e\,\Delta V=\frac{1}{2}\,mv^2
# Make ΔV the subject
Divide both sides by $e$:
: \Delta V=\frac{mv^2}{2e}
# Square the speed first
Square the number and double the power:
: v^2=(2e6)^2=4e12
# Put in the values
: \Delta V=\frac{9.11e-31*4e12}{2*1.6e-19}
# Work out the top and the bottom
Top: $9.11*4=36.44$ and $10^{-31}*10^{12}=10^{-19}$. Bottom: $2*1.6=3.2$.
: \Delta V=\frac{36.44e-19}{3.2e-19}
# Divide
The powers $10^{-19}$ on the top and bottom cancel:
: \Delta V=\frac{36.44}{3.2}=11.4\U{V}
check: Only 11.4 V (about one car battery) gives an electron a speed of 2000 km per second. Electrons are so light that this is normal.
tip: Square the **whole** speed: $(2e6)^2=4e12$, not $2e12$.
`);

  S('16-NP-3', R`
ask: There are three points, A, B and C. We know how much higher A is than B in potential, and how much higher C is than B. How much work is needed to carry a 40 µC charge from C to A?
given:
- Potential of A above B | V_A-V_B=84\U{V}
- Potential of C above B | V_C-V_B=24\U{V}
- Charge | q=40\U{µC}=40e-6\U{C}
find:
- Work done from C to A | W=\,?
idea: Work done in moving a charge is charge times potential difference: $W=q\,\Delta V$. We need the difference between A and C, but the question gives both of them compared with B. So we combine the two.
# Think of potential like height
Take B as the ground floor. A is 84 V "high" and C is 24 V "high". Going from C to A means climbing from 24 to 84.
# Find the potential difference between A and C
Subtract the second fact from the first. $V_B$ cancels:
: V_A-V_C=(V_A-V_B)-(V_C-V_B)
: V_A-V_C=84-24=60\U{V}
# Write the formula for work
: W=q\,(V_A-V_C)
# Put in the values
: W=40e-6*60
# Multiply
$40*60=2400$:
: W=2400e-6\U{J}
# Write it in standard form
: W=2.4e-3\U{J}
check: A positive charge is moved to a **higher** potential, so we must do positive work on it, like lifting a stone.
tip: Some guides work out $V_C-V_A=-60$ V and get $-2.4e-3$ J. That minus sign is for the work done **by the field**. The work we do is $+2.4e-3$ J, which is the book's answer.
`);

  S('16-NP-4', R`
ask: A parallel plate capacitor has some insulating material (a dielectric) between its plates. From its capacitance and its size, find the dielectric constant of that material.
given:
- Capacitance | C=6\U{µF}=6e-6\U{F}
- Area of each plate | A=1.2\U{m^2}
- Distance between the plates | d=9e-6\U{m}
- Permittivity of free space | \varepsilon_0=8.85e-12\U{C^2 N^-1 m^-2} | (a constant)
find:
- Dielectric constant | \varepsilon_r=\,?
idea: With a dielectric between the plates, $C=\frac{A\varepsilon_0\varepsilon_r}{d}$. Only $\varepsilon_r$ is unknown.
# Write the formula
: C=\frac{A\,\varepsilon_0\,\varepsilon_r}{d}
# Make the dielectric constant the subject
Multiply both sides by $d$:
: Cd=A\,\varepsilon_0\,\varepsilon_r
Divide both sides by $A\varepsilon_0$:
: \varepsilon_r=\frac{Cd}{A\,\varepsilon_0}
# Put in the values
: \varepsilon_r=\frac{6e-6*9e-6}{1.2*8.85e-12}
# Work out the top
$6*9=54$ and $10^{-6}*10^{-6}=10^{-12}$:
: 6e-6*9e-6=54e-12
# Work out the bottom
: 1.2*8.85e-12=10.62e-12
# Divide
The powers of ten are the same, so they cancel:
: \varepsilon_r=\frac{54}{10.62}=5.1
check: A dielectric constant is always 1 or more, and solids such as mica or glass have values around 5 to 7. So 5.1 is sensible.
tip: $\varepsilon_r$ is a ratio, so it has **no unit**. Do not write one.
`);

  S('16-NP-5', R`
ask: A 15 µF capacitor is charged up to 300 V. How much energy is now stored in it?
given:
- Capacitance | C=15\U{µF}=15e-6\U{F}
- Potential difference | V=300\U{V}
find:
- Energy stored | U=\,?
idea: The energy stored in a capacitor is $U=\frac12CV^2$. Both $C$ and $V$ are given, so we can use it directly. (The half is there because the voltage grows from 0 to $V$ while charging, so its average is $\frac12V$.)
# Write the formula
: U=\frac{1}{2}\,CV^2
# Put in the values
: U=\frac{1}{2}*15e-6*(300)^2
# Square the voltage first
: (300)^2=90000=9e4
# Multiply
: U=\frac{1}{2}*15e-6*9e4
Numbers: $15*9=135$. Powers: $10^{-6}*10^{4}=10^{-2}$.
: U=\frac{1}{2}*135e-2=\frac{1}{2}*1.35
# Take the half
: U=0.675\U{J}
check: Capacitors store little energy but can release it very fast, as in a camera flash. Less than one joule is normal.
tip: Only the voltage is squared, not the capacitance. And do not lose the $\frac12$.
`);

  S('16-NP-7', R`
ask: A battery charges a capacitor by taking electrons off one plate and putting them on the other. When the voltage is 240 V, how many electrons have been moved?
given:
- Capacitance | C=3\U{µF}=3e-6\U{F}
- Potential difference | V=240\U{V}
- Charge of one electron | e=1.6e-19\U{C}
find:
- Number of electrons | n=\,?
idea: First find the total charge moved, $Q=CV$. Charge comes in packets of size $e$ (it is quantized), so the number of electrons is the total charge divided by the charge of one electron.
# Find the charge on the plates
: Q=CV
: Q=3e-6*240
: Q=720e-6=7.2e-4\U{C}
# Connect the charge to the number of electrons
$n$ electrons, each of charge $e$, carry a total of:
: Q=ne
# Make n the subject
Divide both sides by $e$:
: n=\frac{Q}{e}
# Put in the values
: n=\frac{7.2e-4}{1.6e-19}
# Divide
Numbers: $7.2\div1.6=4.5$. Powers: $10^{-4}\div10^{-19}=10^{-4+19}=10^{15}$.
: n=4.5e15\U{electrons}
check: Multiply back: $4.5e15*1.6e-19=7.2e-4$ C. Correct.
tip: $n$ is a plain number of electrons, so it has no unit like C or V.
`);

  S('16-X-NP-1', R`
ask: A small charge sits in air. Find the electric potential 20 cm from it. Then find the work needed to bring another small charge from very far away to that point.
given:
- Charge that makes the field | Q=8\U{nC}=8e-9\U{C}
- Distance | r=20\U{cm}=0.20\U{m}
- Charge brought in | q=3\U{nC}=3e-9\U{C}
- Coulomb constant | \frac{1}{4\pi\varepsilon_0}=9e9\U{N m^2 C^-2}
find:
- Potential | V=\,?
- Work done | W=\,?
idea: The potential of a point charge is $V=\frac{1}{4\pi\varepsilon_0}\frac Qr$. Potential **means** work done per unit charge in bringing it from infinity, so the work for a charge $q$ is $W=qV$.
## Potential at the point
# Write the formula
: V=\frac{1}{4\pi\varepsilon_0}\,\frac{Q}{r}
# Put in the values
: V=\frac{9e9*8e-9}{0.20}
# Work it out
On top $10^9*10^{-9}=1$, so only $9*8=72$ is left:
: V=\frac{72}{0.20}=360\U{V}
## Work to bring the second charge
# Use the meaning of potential
360 V means 360 joules for every coulomb brought there.
: W=qV
# Put in the values
: W=3e-9*360
: W=1080e-9=1.08e-6\U{J}
check: Both charges are positive, so they repel. We have to push, which means positive work. The answer is positive.
tip: Potential uses $\frac1r$, but electric field uses $\frac1{r^2}$. Do not square the distance here.
`);

  S('16-X-NP-2', R`
ask: Find the capacitance of two flat plates with air between them. Then fill the gap with mica and find the new capacitance.
given:
- Area of each plate | A=0.02\U{m^2}
- Gap between the plates | d=0.5\U{mm}=0.5e-3\U{m}
- Permittivity of free space | \varepsilon_0=8.85e-12\U{F m^-1}
- Dielectric constant of mica | \varepsilon_r=6
find:
- Capacitance with air | C=\,?
- Capacitance with mica | C'=\,?
idea: With air, $C=\frac{\varepsilon_0A}{d}$. A dielectric multiplies the capacitance by $\varepsilon_r$.
## With air
# Write the formula
: C=\frac{\varepsilon_0\,A}{d}
# Put in the values
: C=\frac{8.85e-12*0.02}{0.5e-3}
# Work out the top, then divide
Top: $8.85*0.02=0.177$.
: C=\frac{0.177e-12}{0.5e-3}
Numbers: $0.177\div0.5=0.354$. Powers: $10^{-12}\div10^{-3}=10^{-9}$.
: C=0.354e-9\U{F}=354\U{pF}
## With mica
# Multiply by the dielectric constant
: C'=\varepsilon_r\,C
: C'=6*354\U{pF}=2124\U{pF}
# Change the unit
1000 pF make 1 nF:
: C'=2.12\U{nF}
check: The dielectric must **increase** the capacitance, and it does, 6 times.
tip: 1 pF is $10^{-12}$ F and 1 nF is $10^{-9}$ F. Mixing them up changes the answer 1000 times.
`);

  S('16-X-NP-3', R`
ask: A positive and a negative charge are 30 cm apart. What is the potential energy of the pair? How much work would pull them completely apart?
given:
- First charge | q_1=4\U{µC}=4e-6\U{C}
- Second charge | q_2=-6\U{µC}=-6e-6\U{C}
- Distance between them | r=30\U{cm}=0.30\U{m}
- Coulomb constant | \frac{1}{4\pi\varepsilon_0}=9e9\U{N m^2 C^-2}
find:
- Potential energy | U=\,?
- Work to separate them | W=\,?
idea: The energy of two point charges is $U=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r}$. We keep the signs of the charges. Very far apart their energy is zero, so the work needed is the energy that brings $U$ up to zero.
## Potential energy
# Write the formula
: U=\frac{1}{4\pi\varepsilon_0}\,\frac{q_1\,q_2}{r}
# Multiply the two charges, with signs
Plus times minus is minus. $4*6=24$ and $10^{-6}*10^{-6}=10^{-12}$:
: q_1q_2=-24e-12\U{C^2}
# Put in the values
: U=\frac{9e9*(-24e-12)}{0.30}
Top: $9*24=216$ and $10^{9}*10^{-12}=10^{-3}$, which makes $-0.216$.
: U=\frac{-0.216}{0.30}=-0.72\U{J}
# Understand the minus sign
Opposite charges attract and are "stuck" together. The minus sign means they are 0.72 J **below** the zero level.
## Work to separate them
# Raise the energy to zero
"Completely separated" means infinitely far apart, where $U=0$:
: W=U_{final}-U_{start}
: W=0-(-0.72)
: W=+0.72\U{J}
check: They attract each other, so we must pull. Positive work is needed, and the answer is positive.
tip: Do not drop the minus sign of $-6$ µC. Without it the answer would say that the charges repel.
`);

  S('16-X-NP-4', R`
ask: A camera flash uses a 200 µF capacitor charged to 300 V. It empties in just 2 ms. How much energy does it release, and at what average power?
given:
- Capacitance | C=200\U{µF}=200e-6\U{F}
- Voltage | V=300\U{V}
- Time of the flash | t=2\U{ms}=2e-3\U{s}
find:
- Energy stored | U=\,?
- Average power | P=\,?
idea: Energy in a capacitor is $U=\frac12CV^2$. Power is energy divided by time.
## Energy
# Write the formula
: U=\frac{1}{2}\,CV^2
# Square the voltage
: (300)^2=90000=9e4
# Put in the values
: U=\frac{1}{2}*200e-6*9e4
Half of 200 is 100. Then $100*9=900$ and $10^{-6}*10^{4}=10^{-2}$:
: U=900e-2=9.0\U{J}
## Average power
# Power is energy per second
: P=\frac{U}{t}
# Put in the values
: P=\frac{9.0}{2e-3}
Dividing by $2e-3$ is the same as multiplying by 500:
: P=4500\U{W}=4.5\U{kW}
check: 9 J is a small energy, but it is released in two thousandths of a second, so the power is huge. That is why the flash is so bright.
tip: Change ms to seconds. Using $t=2$ would give only 4.5 W.
`);

  S('16-X-NP-5', R`
ask: A metal ball of radius 9 cm is charged until its potential is 2000 V. How much charge does it hold per volt (its capacitance), and how much charge is on it now?
given:
- Radius | R=9\U{cm}=0.09\U{m}
- Potential | V=2000\U{V}
- Coulomb constant | \frac{1}{4\pi\varepsilon_0}=9e9\U{N m^2 C^-2}
find:
- Capacitance | C=\,?
- Charge | Q=\,?
idea: Capacitance is $C=\frac QV$. We know the potential of a charged sphere, $V=\frac{1}{4\pi\varepsilon_0}\frac QR$, so we can work out $C$ from the radius alone.
## Capacitance
# Start from the potential of a sphere
: V=\frac{1}{4\pi\varepsilon_0}\,\frac{Q}{R}
# Find Q divided by V
Multiply both sides by $4\pi\varepsilon_0R$, then divide by $V$:
: C=\frac{Q}{V}=4\pi\varepsilon_0\,R
# Put in the values
$4\pi\varepsilon_0$ is one over $9e9$, so multiplying by it is the same as dividing by $9e9$:
: C=\frac{0.09}{9e9}
Numbers: $0.09\div9=0.01$. Then $0.01\div10^9=10^{-11}$.
: C=1.0e-11\U{F}=10\U{pF}
## Charge
# Use Q = CV
: Q=CV
: Q=1.0e-11*2000
: Q=2000e-11=2.0e-8\U{C}
check: A whole metal ball has only 10 pF. The farad is a very big unit, so tiny values are normal.
tip: Change the radius to metres first.
`);
})();
