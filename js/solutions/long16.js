/* Chapter 16 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('16-CQ-1', R`
idea: Potential at a point is the work needed to bring one unit of positive charge there from infinity. The field of a point charge changes with distance, so we cannot use one value of E for the whole trip. We take a very tiny step, find its work, and then add all the steps.
## Definition
**The absolute electric potential at a point is the work done per unit positive charge in bringing a small test charge from infinity to that point, keeping it in equilibrium.**
: V=\frac{W}{q_0}
Its unit is the volt: 1 V = 1 J C$^{-1}$. The potential at infinity is taken as zero, because the field of the charge is zero there.
## Setting up
Consider a point charge $+q$. Its field points outwards in all directions, and its strength at distance $r$ is
: E=\frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}
The field gets weaker with distance, so it is not constant. Take two points A and B on the same radial line, **very close** to each other, at distances $r_A$ and $r_B$ from $q$. A is nearer. Over this tiny gap $E$ is practically constant.
## Work for one tiny step
# Find the field between A and B
Let $r$ be the distance of the middle point between A and B. Since the points are very close, we can write
: r^2=r_Ar_B
So the field in this small gap is
: E=\frac{1}{4\pi\varepsilon_0}\frac{q}{r_Ar_B}
# Find the work to go from B to A
To move a unit positive charge towards $+q$ we must push against the field. Work per unit charge = field × distance, and the distance is $r_B-r_A$:
: V_A-V_B=E\,(r_B-r_A)
# Put in the value of the field
: V_A-V_B=\frac{q}{4\pi\varepsilon_0}\left(\frac{r_B-r_A}{r_Ar_B}\right)
# Split the fraction
Divide each term on the top by $r_Ar_B$. In the first term $r_B$ cancels, in the second $r_A$ cancels:
:= V_A-V_B=\frac{q}{4\pi\varepsilon_0}\left(\frac{1}{r_A}-\frac{1}{r_B}\right)
## From infinity to the point A
# Add all the tiny steps
The whole path from infinity to A is made of many such steps. When we add them, every middle term appears once with a plus sign and once with a minus sign, so it cancels. Only the first and the last points remain. So the equation above is true even when B is far away.
# Take B to infinity
At infinity $V_B=0$, and
: \frac{1}{r_B}=\frac{1}{\infty}=0
# Write the potential at A
: V_A=\frac{1}{4\pi\varepsilon_0}\frac{q}{r_A}
For any point at distance $r$:
:= V=\frac{1}{4\pi\varepsilon_0}\frac{q}{r}
## What the result tells us
- $V\propto q$: a larger charge gives a higher potential.
- $V\propto\frac1r$: the potential falls as we move away. The field falls faster, as $\frac{1}{r^2}$.
- The potential is **positive** near a positive charge and **negative** near a negative charge.
- Potential is a **scalar**. If there are many charges, we simply add their potentials with signs.
- All points at the same distance $r$ have the same potential.
## Example
Potential at 0.30 m from a charge of $2.0\times10^{-9}$ C, using $\frac{1}{4\pi\varepsilon_0}=9\times10^9$ N m$^2$ C$^{-2}$:
: V=\frac{9e9*2.0e-9}{0.30}
: V=\frac{18}{0.30}=60\U{V}
tip: Draw the charge $q$ with radial field lines, and the points A and B on one line with $r_A$ and $r_B$ marked. State why the field can be taken as constant: "A and B are very close".
`);

  E('16-CQ-2', R`
idea: A capacitor is a store for charge, made of two metal plates with a gap between them. Bigger plates store more charge, and a smaller gap stores more charge. Putting an insulator in the gap makes it store even more.
## Capacitor
**A capacitor is a device used to store electric charge and electrical energy.** It consists of two conductors placed near each other and separated by vacuum, air or another insulator (called a dielectric). In a parallel plate capacitor the conductors are two flat metal plates.
When the plates are joined to a battery, one plate gets a charge $+Q$ and the other an equal charge $-Q$.
## Capacitance
The charge stored is directly proportional to the potential difference between the plates:
: Q\propto V
: Q=CV
:= C=\frac{Q}{V}
**The capacitance $C$ is the charge on one plate that produces a potential difference of one volt between the plates.**
The unit is the **farad**: 1 F = 1 C V$^{-1}$. A capacitor has a capacitance of 1 farad if a charge of 1 coulomb gives a p.d. of 1 volt. One farad is very large, so we use µF, nF and pF.
## Capacitance of a parallel plate capacitor
Let each plate have area $A$, let the distance between them be $d$ (very small), and let there be vacuum or air in between.
# Field from the potential difference
The field between the plates is uniform, so
: E=\frac Vd
Call this equation (1).
# Field from the charge
The charge per unit area of a plate is $\sigma=\frac QA$. By Gauss's law the field between two oppositely charged plates is
: E=\frac{\sigma}{\varepsilon_0}=\frac{Q}{A\varepsilon_0}
Call this equation (2).
# Compare the two equations
Both are the same field:
: \frac Vd=\frac{Q}{A\varepsilon_0}
# Solve for Q ÷ V
Multiply both sides by $A\varepsilon_0$ and divide by $V$:
: \frac QV=\frac{A\varepsilon_0}{d}
The left side is the capacitance:
:= C_{vac}=\frac{A\varepsilon_0}{d}
.
So the capacitance depends only on the shape of the capacitor and the material between its plates:
- **Larger area $A$** gives a larger capacitance.
- **Smaller gap $d$** gives a larger capacitance.
- It does **not** depend on the charge or the voltage.
## Effect of a dielectric
When the space between the plates is filled with an insulator of relative permittivity (dielectric constant) $\varepsilon_r$, the capacitance becomes $\varepsilon_r$ times larger:
:= C_{med}=\frac{A\varepsilon_0\varepsilon_r}{d}
Dividing this by $C_{vac}$ gives the definition of the **dielectric constant**:
: \varepsilon_r=\frac{C_{med}}{C_{vac}}
It has no unit. For vacuum it is 1, for air almost 1, and for mica about 5 to 7.
## Why the capacitance increases
# The atoms are stretched
A dielectric has no free electrons. But in the field between the plates, the electrons of each atom shift slightly towards the positive plate and the nuclei shift slightly the other way. This is called **electric polarization**.
# Charges appear on the surfaces
A thin layer of negative charge appears on the surface of the dielectric facing the positive plate, and a layer of positive charge on the surface facing the negative plate.
# The field becomes weaker
These surface charges make a small field opposite to the original one. The net field $E$ decreases, and so the potential difference $V=Ed$ decreases.
# The capacitance goes up
$Q$ is the same but $V$ is smaller, so $C=\frac QV$ is larger.
## Role of the dielectric
- It **increases the capacitance** by the factor $\varepsilon_r$.
- It **keeps the plates apart** even when the gap is very small.
- It can stand a **higher voltage** than air before it breaks down and conducts.
tip: The question has three parts: definition, derivation and role of the dielectric. Draw two plates with $+Q$, $-Q$, $A$ and $d$ marked, and show the polarised atoms for the last part.
`);

  E('16-CQ-4', R`
idea: Charging a capacitor gets harder as it fills up, because the charge already there pushes back. The work done is stored as energy. On a graph of voltage against charge, this work is the area under the line, which is a triangle.
## Why a charged capacitor has energy
To charge a capacitor we move charge from one plate to the other. The first bit of charge moves easily. After that, each new bit is pushed against the charge already on the plates, so work has to be done. This work is not lost: it is stored in the capacitor as **electrical potential energy**. If the plates are joined by a wire, the energy comes out as heat and a spark.
## The graph
# Draw V against Q
From $Q=CV$ we get
: V=\frac QC
$C$ is constant, so $V\propto Q$. The graph of potential difference against charge is a **straight line through the origin**.
# Take one small strip
At some stage the p.d. between the plates is $V_1$. Move a small extra charge $\Delta Q$ from one plate to the other. Since work = charge × potential difference:
: \Delta W=V_1\,\Delta Q
On the graph this is the area of a thin strip with height $V_1$ and width $\Delta Q$.
# Add all the strips
Divide the whole charging process, from 0 up to the final charge $Q$, into a very large number of such thin strips. The total work is the sum of the areas of all the strips, which is the **total area under the line**.
# Find the area of the triangle
The area under the line is a right-angled triangle with base $Q$ and height $V$:
: W=\frac12\times\text{base}\times\text{height}
: W=\frac12QV
.
This work is stored as potential energy $U$:
:= U=\frac12QV
## Other forms of the formula
# In terms of C and V
Put $Q=CV$:
: U=\frac12(CV)V
:= U=\frac12CV^2
# In terms of Q and C
Put $V=\frac QC$:
: U=\frac12Q\times\frac QC
:= U=\frac{Q^2}{2C}
## Why there is a half
If the p.d. were $V$ all the time, the work would be $QV$. But the p.d. starts at 0 and rises steadily to $V$, so its **average** value is $\frac12V$. That is where the $\frac12$ comes from.
## Where the energy is stored
The energy is stored in the **electric field** between the plates. Put $V=Ed$ and $C=\frac{A\varepsilon_0\varepsilon_r}{d}$ into $U=\frac12CV^2$:
: U=\frac12\left(\frac{A\varepsilon_0\varepsilon_r}{d}\right)(Ed)^2
One $d$ cancels:
: U=\frac12\varepsilon_0\varepsilon_rE^2\,(Ad)
$Ad$ is the volume between the plates, so the energy per unit volume (energy density) is $\frac12\varepsilon_0\varepsilon_rE^2$.
## Example
A 50 µF capacitor charged to 12 V stores
: U=\frac12*50e-6*12^2
: U=3.6e-3\U{J}
tip: The question says "from the area under the graph", so the graph is compulsory. Label the axes, shade the triangle, show one thin strip $\Delta Q$ and write "area = work done = energy stored".
`);

  E('16-CQ-6', R`
idea: A capacitor can store energy slowly and give it back very quickly, and it can smooth out changes in voltage. Household machines use it to start motors, make bright flashes and give steady current.
## What makes a capacitor useful
A capacitor stores charge and energy ($U=\frac12CV^2$) and can release them very fast. It also lets alternating current pass while it blocks direct current. These properties are used in many appliances at home.
## 1. Electric fans, washing machines and water pumps
- These use motors that run on single-phase AC. Such a motor cannot start turning by itself.
- A capacitor is connected in the circuit of one winding. It makes the current in that winding out of step with the current in the other winding.
- The two currents together make a rotating magnetic field, which starts the motor and keeps it running smoothly.
- When the capacitor of a ceiling fan becomes weak, the fan turns slowly or needs a push by hand.
## 2. Refrigerators and air conditioners
- The compressor is hard to start, because it has to push against the pressure of the gas.
- A **start capacitor** of large capacitance gives a strong extra push (torque) for a moment. It is switched off when the motor reaches its speed.
- A **run capacitor** stays in the circuit all the time and makes the motor more efficient.
## 3. Camera flash
- The battery charges a capacitor slowly, in a few seconds.
- When the button is pressed, the capacitor discharges through a tube of xenon gas in about a thousandth of a second.
- The energy is released in such a short time that the power is very large, so the flash is very bright. The battery alone could not do this.
## 4. Chargers, televisions and computers
- These need steady DC, but the mains supply is AC. A circuit of diodes changes AC into DC, but this DC rises and falls.
- A capacitor across the output charges when the voltage rises and discharges when it falls. This fills the gaps and gives an almost steady voltage.
## 5. Radio and television tuning
- A variable capacitor is connected with a coil. Changing its capacitance changes the natural frequency of the circuit.
- When this frequency matches the frequency of a station, that station is received.
## 6. Touchscreens and keyboards
- The screen of a mobile phone has a grid of tiny capacitors under the glass. A finger is a conductor, so it changes the capacitance at the point of touch, and the phone finds the position.
- In many keyboards, pressing a key brings two plates closer. The capacitance increases and the computer knows which key was pressed.
## Safety
A capacitor can stay charged even after the appliance is switched off. The back of a television or a microwave oven should never be opened by an untrained person.
tip: Write each use under its own heading and say **what the capacitor does** there, not just the name of the appliance. Four or five well explained uses are enough.
`);

  E('16-T-CQ-1', R`
idea: Electric potential is like height, and the electric field is like the steepness of the slope. Positive charges "roll downhill" from high potential to low potential. The steeper the change of potential, the stronger the field.
## Electric potential
**The electric potential at a point is the work done per unit positive charge in bringing a small test charge from infinity to that point, keeping it in equilibrium.**
: V=\frac{W}{q_0}
- It is a scalar quantity.
- Its unit is the **volt**. The potential is 1 V if 1 joule of work is done in bringing 1 coulomb of charge: 1 V = 1 J C$^{-1}$.
## Potential difference
The potential difference between two points is the work done per unit positive charge in moving it from one point to the other against the field:
: \Delta V=\frac{W}{q_0}
## Potential gradient
**The rate of change of potential with distance is called the potential gradient.** "Gradient" means slope.
: \text{potential gradient}=\frac{\Delta V}{\Delta r}
Its unit is volt per metre (V m$^{-1}$).
## Relation between E and potential gradient
# Set up the situation
Take a uniform electric field $E$ between two charged plates. A small positive charge $q_0$ is at A, near the negative plate. We move it to B, nearer the positive plate, through a small distance $\Delta r$ **against** the field.
# Find the force needed
The field pushes the charge with a force $q_0E$ along the field. To move it slowly without acceleration, we must apply an equal force in the opposite direction:
: F=-q_0E
The minus sign shows that our force is opposite to $E$.
# Find the work done
Work = force × distance:
: W=F\,\Delta r=-q_0E\,\Delta r
# Divide by the charge
Work per unit charge is the potential difference:
: \Delta V=\frac{W}{q_0}=-E\,\Delta r
# Solve for E
Divide both sides by $\Delta r$ and take the minus sign to the other side:
:= E=-\frac{\Delta V}{\Delta r}
.
**The electric field at a point is equal to the negative of the potential gradient at that point.**
## Meaning of the minus sign
- The electric field always points in the direction in which the potential **decreases**.
- A free positive charge moves from higher to lower potential. A free negative charge moves from lower to higher potential.
- If the potential is the same everywhere in a region, $\Delta V=0$, so $E=0$ there.
## Units of electric field
From $E=\frac{\Delta V}{\Delta r}$ the unit is V m$^{-1}$, and from $E=\frac Fq$ it is N C$^{-1}$. They are the same unit:
: 1\,\frac{\text{V}}{\text{m}}=1\,\frac{\text{J/C}}{\text{m}}
A joule is a newton metre, so the metre cancels and we are left with 1 N C$^{-1}$.
## Example
Two parallel plates 0.30 cm apart are joined to a 6 V battery. The size of the field between them is
: E=\frac{6}{0.30e-2}
: E=2000\U{V m^-1}
tip: Draw two parallel plates with the field arrows from + to −, the charge $q_0$, the points A and B and the distance $\Delta r$. Explain the minus sign in words; it has its own mark.
`);
})();
