/* Chapter 17 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('17-CQ-1', R`
idea: With AC, a capacitor is charged one way, emptied, charged the other way and emptied again, over and over. So charge keeps moving back and forth in the wires even though nothing crosses the gap. The current is biggest when the voltage is changing fastest, and that is why it runs a quarter cycle ahead of the voltage.
## How AC "passes" through a capacitor
With **DC**, charge flows only until the capacitor is full. Then the current stops, so a capacitor blocks DC.
With **AC**, the voltage keeps changing its size and direction. The plates are charged in one direction, then discharged, then charged in the opposite direction. Electrons move to and fro in the wires all the time, and this is an alternating current. No electron crosses the insulator between the plates.
## Equation of the current
# Write the applied voltage
: V=V_0\sin\omega t
# Find the charge at any instant
$q=CV$ is true at every instant:
: q=CV_0\sin\omega t
# Find the current
Current is the rate of flow of charge:
: I=\frac{\Delta q}{\Delta t}
$C$ and $V_0$ are constants, and the rate of change of $\sin\omega t$ is $\omega\cos\omega t$:
: I=\omega CV_0\cos\omega t
# Write the peak current
The largest value of cosine is 1, so the peak current is
: I_0=\omega CV_0
: I=I_0\cos\omega t
# Change cosine into sine
Since $\cos\omega t=\sin\left(\omega t+\frac\pi2\right)$:
:= I=I_0\sin\left(\omega t+\frac{\pi}{2}\right)
.
Compare this with $V=V_0\sin\omega t$. The phase of the current is larger by $\frac\pi2$, so **in a capacitor the current leads the voltage by $90^\circ$ ($\frac\pi2$ rad)**.
## Why the current leads the voltage
Follow one cycle:
- **Start (V = 0, rising):** the capacitor is empty and the voltage is changing fastest, so charge rushes in. The current is **maximum**.
- **Quarter cycle (V = maximum):** the capacitor is full, and for an instant the voltage is not changing. No charge flows, so the current is **zero**.
- **Next quarter (V falling):** the capacitor discharges, so the current flows in the **opposite** direction. It is greatest when $V$ passes through zero again.
So the current reaches each peak a quarter of a cycle ($\frac T4$) **before** the voltage does.
## Capacitive reactance
**The opposition offered by a capacitor to the flow of AC is called capacitive reactance, $X_C$.** It is the ratio of rms voltage to rms current:
: X_C=\frac{V_{rms}}{I_{rms}}
# Change rms values into peak values
$V_{rms}=0.707V_0$ and $I_{rms}=0.707I_0$, so 0.707 cancels:
: X_C=\frac{V_0}{I_0}
# Put in the peak current
: X_C=\frac{V_0}{\omega CV_0}
$V_0$ cancels:
:= X_C=\frac{1}{\omega C}=\frac{1}{2\pi fC}
.
The unit is the ohm.
- **High frequency:** $X_C$ is small, so the current is large.
- **Low frequency:** $X_C$ is large, so the current is small.
- **DC ($f=0$):** $X_C$ is infinite, so no current flows.
- A larger capacitance gives a smaller reactance.
## Power
In one quarter cycle the capacitor takes energy from the source and stores it in its electric field. In the next quarter it gives the energy back. So the **average power used by a pure capacitor is zero**.
tip: Draw three things: the circuit, the V and I curves (I ahead by a quarter cycle) and the phasor diagram with I at $90^\circ$ ahead of V. Remember "CIVIL": in C, I comes before V.
`);

  E('17-CQ-2', R`
idea: A coil does not like its current to change. When the current tries to grow or fall, the coil makes a back voltage that opposes the change. So the current is always a little late: it follows the voltage a quarter cycle behind.
## Inductor in an AC circuit
An **inductor** is a coil of wire with a large self-inductance $L$ and a very small resistance. When AC flows in it:
- the current keeps changing, so the magnetic flux through the coil keeps changing;
- by Faraday's law an emf is induced in the coil itself;
- by Lenz's law this emf opposes the change of current, so it is called the **back emf**.
Its size is
: \varepsilon=L\frac{\Delta I}{\Delta t}
In an ideal inductor there is no resistance, so the applied voltage has only one job: to balance the back emf at every instant.
: V=L\frac{\Delta I}{\Delta t}
## Equation of the voltage
# Write the current
: I=I_0\sin\omega t
# Find how fast the current changes
The rate of change of $\sin\omega t$ is $\omega\cos\omega t$:
: \frac{\Delta I}{\Delta t}=\omega I_0\cos\omega t
# Put it into the voltage equation
: V=\omega LI_0\cos\omega t
# Write the peak voltage
The largest value of cosine is 1, so
: V_0=\omega LI_0
: V=V_0\cos\omega t
# Change cosine into sine
:= V=V_0\sin\left(\omega t+\frac{\pi}{2}\right)
.
The phase of the voltage is larger than that of the current by $\frac\pi2$. So the voltage leads the current, or in other words **in an inductor the current lags behind the voltage by $90^\circ$ ($\frac\pi2$ rad)**.
## Why the current lags
- **When the current is zero** it is changing fastest. The back emf is then maximum, so the applied voltage must also be **maximum**.
- **When the current is maximum** it is not changing for an instant. The back emf is zero, so the applied voltage is also **zero**.
So the voltage reaches its peak first, and the current reaches its peak a quarter of a cycle ($\frac T4$) later. The coil's opposition to change is what delays the current.
## Inductive reactance
**The opposition offered by an inductor to the flow of AC is called inductive reactance, $X_L$.**
: X_L=\frac{V_{rms}}{I_{rms}}
# Change rms values into peak values
The factor 0.707 is in both, so it cancels:
: X_L=\frac{V_0}{I_0}
# Put in the peak voltage
: X_L=\frac{\omega LI_0}{I_0}
$I_0$ cancels:
:= X_L=\omega L=2\pi fL
.
The unit is the ohm.
- **High frequency:** the current changes quickly, the back emf is large, so $X_L$ is large and the current is small.
- **Low frequency:** $X_L$ is small.
- **DC ($f=0$):** $X_L=0$. A coil lets steady DC pass easily.
- A larger inductance gives a larger reactance.
This is the opposite of a capacitor, which blocks DC and passes high frequencies.
## Power
While the current is growing, the coil takes energy from the source and stores it in its magnetic field. While the current is falling, it gives the energy back. So the **average power used by a pure inductor is zero**. That is why a coil (choke) is used to limit AC without wasting energy as heat.
tip: Draw the circuit, the V and I curves (I behind by a quarter cycle) and the phasor diagram. Remember "CIVIL": in L, V comes before I.
`);

  E('17-CQ-5', R`
idea: A diode is a one-way gate for current. Four diodes joined in a diamond always send the current through the load in the same direction, whichever way the AC is pushing. So both halves of the AC wave become useful.
## Rectification
**Rectification is the process of converting alternating current (AC) into direct current (DC).** A device that does this is called a rectifier. It uses PN-junction diodes, because a diode conducts only in one direction:
- **Forward biased:** very small resistance, so current flows.
- **Reverse biased:** very large resistance, so almost no current flows.
## Full-wave rectification
**When both halves of the input AC cycle send current through the load in the same direction, the process is called full-wave rectification.**
In half-wave rectification only one half of each cycle is used and the other half is wasted. In full-wave rectification nothing is wasted.
## Circuit of the bridge rectifier
- Four diodes $D_1$, $D_2$, $D_3$ and $D_4$ are joined in a closed loop shaped like a diamond, called a **bridge**.
- The AC supply (usually the secondary coil of a transformer) is connected across two opposite corners, A and B.
- The load resistance $R$ is connected across the other two corners.
- At any moment only **two** diodes conduct, and they are in series with the load.
## Working
# Positive half cycle
From $0$ to $\frac T2$, terminal A is positive and B is negative. $D_1$ and $D_3$ are forward biased and conduct. $D_2$ and $D_4$ are reverse biased and do not conduct.
The path of the current is: A → $D_1$ → load $R$ (downwards) → $D_3$ → B.
# Negative half cycle
From $\frac T2$ to $T$ the supply reverses, so A is negative and B is positive. Now $D_2$ and $D_4$ are forward biased and conduct. $D_1$ and $D_3$ are off.
The path of the current is: B → $D_2$ → load $R$ (downwards) → $D_4$ → A.
# Compare the two halves
In both cases the current passes through $R$ in the **same direction**. So the voltage across the load never becomes negative. It is a direct voltage.
## Input and output graphs
- **Input:** a complete sine wave, going above and below zero.
- **Output:** a row of humps, all above zero, with no gap between them. Each negative half of the input has been turned upwards.
There are two humps for every input cycle, so the output frequency is twice the input frequency. For 50 Hz mains the output has 100 humps per second.
## Making the output smooth
The output flows in one direction but its size still rises and falls. It is called **pulsating DC**. To make it steady, a capacitor is connected in parallel with the load:
- When the voltage rises, the capacitor charges to the peak value.
- When the voltage falls, the capacitor discharges slowly through the load and fills the gap until the next peak.
A larger capacitor gives a smoother output.
## Uses
Mobile phone and laptop chargers, battery chargers, UPS systems, televisions, and every device that works on DC but is plugged into AC mains.
tip: The book asks for **three** drawings: the circuit, the input signal and the output signal. Show the arrows for both half cycles and name the pair of diodes that conducts in each. The names given to the diodes may differ from book to book; what matters is that opposite diodes of the bridge conduct together.
`);

  E('17-CQ-6', R`
idea: Three parts, a resistor, a coil and a capacitor, share the same current. The coil and the capacitor pull the voltage in opposite directions, so they partly cancel. At one special frequency they cancel completely and the current becomes as large as possible. That is resonance.
## The circuit
A resistor $R$, an inductor $L$ and a capacitor $C$ are joined one after the other to an AC source. This is an **RLC series circuit**. In a series circuit the **same current** $I$ passes through all three, so we take the current as the reference.
## Voltage across each part
- **Resistor:** $V_R=IR$, **in phase** with the current.
- **Inductor:** $V_L=IX_L$, **leads** the current by $90^\circ$, where $X_L=2\pi fL$.
- **Capacitor:** $V_C=IX_C$, **lags** behind the current by $90^\circ$, where $X_C=\frac{1}{2\pi fC}$.
So $V_L$ and $V_C$ are $180^\circ$ apart: they act in exactly opposite directions.
## Impedance of the circuit
# Draw the phasors
Draw $I$ along the horizontal line. $V_R$ lies along $I$, $V_L$ points straight up and $V_C$ points straight down. Take $V_L$ larger than $V_C$. Their resultant is $V_L-V_C$, pointing up.
# Add them with Pythagoras' theorem
$V_R$ and $(V_L-V_C)$ are at right angles:
: V^2=V_R^2+(V_L-V_C)^2
# Put in the values
: V^2=(IR)^2+(IX_L-IX_C)^2
$I^2$ is common in both terms:
: V^2=I^2\left[R^2+(X_L-X_C)^2\right]
# Take the square root
: V=I\sqrt{R^2+(X_L-X_C)^2}
# Divide by the current
Impedance is $Z=\frac VI$:
:= Z=\sqrt{R^2+(X_L-X_C)^2}
.
**Impedance** is the total opposition of the circuit to AC. Its unit is the ohm.
## Phase angle
The angle between the applied voltage and the current is found from the same triangle:
: \tan\varphi=\frac{V_L-V_C}{V_R}=\frac{X_L-X_C}{R}
- $X_L$ greater than $X_C$: the circuit is **inductive**, and the current lags the voltage.
- $X_C$ greater than $X_L$: the circuit is **capacitive**, and the current leads the voltage.
- $X_L$ equal to $X_C$: the circuit behaves like a pure **resistor**, and current and voltage are in phase.
## Effect of frequency
$X_L$ increases with frequency and $X_C$ decreases with frequency. At low frequency the capacitor limits the current, and at high frequency the coil limits it. In between there is one frequency at which the two are equal.
## Resonance
**The condition in which $X_L=X_C$, so that the current is maximum, is called resonance. The frequency at which it happens is the resonance frequency $f_0$.**
# Put the reactances equal
: 2\pi f_0L=\frac{1}{2\pi f_0C}
# Collect the frequency on one side
Multiply both sides by $2\pi f_0$ and divide by $L$:
: (2\pi f_0)^2=\frac{1}{LC}
# Take the square root
: 2\pi f_0=\frac{1}{\sqrt{LC}}
:= f_0=\frac{1}{2\pi\sqrt{LC}}
## Properties at resonance
- The impedance is **minimum** and equal to the resistance: $Z=R$.
- The current is **maximum**: $I=\frac VR$.
- Current and voltage are **in phase**, so the power factor is 1.
- $V_L$ and $V_C$ are equal and opposite, so they cancel. Each one alone can be larger than the supply voltage.
- If the frequency is changed either way from $f_0$, the current falls.
## Use
It is used in the tuning circuit of a radio or television. Turning the knob changes $C$. When $f_0$ equals the frequency of a station, the current for that station becomes large and all other stations stay weak.
tip: Draw the circuit, the phasor diagram and the curve of current against frequency with its peak at $f_0$. Give at least four properties at resonance.
`);

  E('17-T-CQ-1', R`
idea: In an AC circuit the power keeps rising and falling between zero and a maximum. Because the curve is perfectly symmetrical, its average is exactly half way up. From this we get the rms value, which is the peak divided by the square root of 2.
## Power in a resistor
When AC flows through a resistor, heat is produced in both half cycles, because heating does not depend on the direction of the current. The power at any instant is
: P=I^2R
## Maximum power
# Write the alternating current
: I=I_0\sin\omega t
Here $I_0$ is the peak value of the current.
# Put it into the power formula
: P=I_0^2R\sin^2\omega t
# Find the largest value
The greatest value of $\sin^2\omega t$ is 1, so
:= P_{max}=I_0^2R
## Mean power
# Find the mean value of the sine squared
$\sin^2\omega t$ goes up and down between 0 and 1, and its curve is the same shape above and below the line $\frac12$. We can also prove it. For every angle
: \sin^2\omega t+\cos^2\omega t=1
Over a full cycle the sine and cosine curves have the same shape, only shifted, so their squares have the same mean. Two equal means add up to 1, so each one is
: \langle\sin^2\omega t\rangle=\frac12
# Find the mean power
$I_0^2R$ is a constant, so
: P_{mean}=I_0^2R\times\frac12
: P_{mean}=\frac12I_0^2R
# Compare with the maximum power
:= P_{mean}=\frac12P_{max}
.
**The mean power in a resistive load is half the maximum power.**
## Relation between peak and rms current
**The rms value of an alternating current is the steady direct current that would produce heat in a resistor at the same average rate.**
# Write the heating effect of the steady current
: P_{mean}=I_{rms}^2R
# Compare with the result above
: I_{rms}^2R=\frac12I_0^2R
$R$ cancels:
: I_{rms}^2=\frac{I_0^2}{2}
# Take the square root
:= I_{rms}=\frac{I_0}{\sqrt2}=0.707I_0
.
In the same way, for voltage:
: V_{rms}=\frac{V_0}{\sqrt2}=0.707V_0
So the rms value is about 70% of the peak value. Multiplying the two rms values gives the mean power directly: $P_{mean}=V_{rms}I_{rms}$.
## Example
Our mains supply is 220 V. This is the rms value. The peak voltage is
: V_0=\sqrt2*220
: V_0=311\U{V}
So the voltage in our homes actually swings between +311 V and −311 V.
tip: Sketch power against time: a curve that is always positive, touching 0 and $P_{max}$, with a dashed line at $\frac12P_{max}$ labelled "mean power".
`);

  E('17-T-CQ-2', R`
idea: When the current in a coil changes, its own magnetic field changes, and this makes a voltage in the same coil that fights the change. To push current into the coil against this voltage, the battery does work. That work is stored in the magnetic field.
## Self-induction
**The phenomenon in which a changing current in a coil induces an emf in the same coil is called self-induction.**
Connect a coil in series with a battery, a switch and a rheostat. When the rheostat is moved quickly, the current in the coil changes. The magnetic field of the coil changes, so the flux through its own turns changes, and an emf is induced in it. By Lenz's law this emf opposes the change of current, so it is also called **back emf**.
## Self-inductance
# Relate flux and current
Let $\Phi$ be the flux through one turn. The total flux through $N$ turns is $N\Phi$. The magnetic field is proportional to the current, so
: N\Phi\propto I
: N\Phi=LI
The constant $L$ is the **self-inductance** of the coil.
# Use Faraday's law
: \varepsilon=-N\frac{\Delta\Phi}{\Delta t}=-\frac{\Delta(N\Phi)}{\Delta t}
Put $LI$ in place of $N\Phi$. $L$ is constant:
:= \varepsilon=-L\frac{\Delta I}{\Delta t}
The minus sign shows that the induced emf opposes the change of current.
# Solve for L
Taking only the size:
: L=\frac{\varepsilon}{\Delta I/\Delta t}
.
**Self-inductance is the ratio of the emf induced in a coil to the rate of change of current in the same coil.**
## Unit
The SI unit is the **henry (H)**. **The self-inductance of a coil is one henry if a current changing at the rate of 1 A s$^{-1}$ induces an emf of 1 V in it.** So 1 H = 1 V s A$^{-1}$.
## What self-inductance depends on
- The number of turns of the coil
- Its area of cross-section and its length
- The material of the core: a soft iron core makes $L$ much larger
## Energy stored in an inductor
When the switch is closed, the current does not jump to its final value at once. It grows from 0 to $I$ in a time $t$, and during this time the battery has to push charge against the back emf.
# Find the back emf
The current changes by $I-0=I$ in time $t$. Its size is
: \varepsilon=L\frac{I}{t}
# Find the charge that flows
The current grows steadily from 0 to $I$, so its average value is $\frac{0+I}{2}=\frac I2$. Charge = average current × time:
: q=\frac I2\,t
# Find the work done
Work = charge × emf:
: W=q\,\varepsilon=\left(\frac I2\,t\right)\left(\frac{LI}{t}\right)
# Simplify
The time $t$ cancels:
: W=\frac12LI^2
.
This work is stored in the **magnetic field** of the coil as energy:
:= U=\frac12LI^2
## What the result tells us
- Energy is proportional to the **square** of the current. Double the current and the energy is 4 times.
- When the current is switched off, the field collapses and the energy comes back. That is why a spark is often seen at a switch.
- Compare it with a capacitor: $U=\frac12CV^2$ is stored in an electric field, $U=\frac12LI^2$ in a magnetic field.
## Example
A coil of 0.50 H carrying 2.0 A stores
: U=\frac12*0.50*2.0^2
: U=1.0\U{J}
tip: Give the definition, then $N\Phi=LI$, then Faraday's law, then the definition of the henry in words. In the last part explain why the average current is $\frac I2$.
`);

  E('17-T-CQ-3', R`
idea: Two coils are placed close together but not joined. When the current in the first coil changes, its magnetic field through the second coil changes, and a voltage appears in the second coil. This is how a transformer and a wireless charger work.
## Mutual induction
**The phenomenon in which a changing current in one coil induces an emf in another nearby coil is called mutual induction.**
## Arrangement
- The **primary coil** is connected to a battery, a switch and a rheostat.
- The **secondary coil** is placed close to it and connected only to a galvanometer. It has no battery.
When the current in the primary is steady, the galvanometer shows no reading. When the current is changed with the rheostat or the switch, the galvanometer needle moves. This shows that only a **changing** current induces an emf.
## Mutual inductance
# Relate the flux to the primary current
Let $N_s$ be the number of turns of the secondary and $\Phi_s$ the flux through each turn. The field is produced by the primary current $I_p$, so
: N_s\Phi_s\propto I_p
: N_s\Phi_s=MI_p
The constant $M$ is the **mutual inductance** of the two coils.
# Use Faraday's law for the secondary
: \varepsilon_s=-N_s\frac{\Delta\Phi_s}{\Delta t}=-\frac{\Delta(N_s\Phi_s)}{\Delta t}
# Put in the flux
$M$ is constant, so
:= \varepsilon_s=-M\frac{\Delta I_p}{\Delta t}
The minus sign shows that the induced emf opposes the change that produces it (Lenz's law).
# Solve for M
Taking only the size:
: M=\frac{\varepsilon_s}{\Delta I_p/\Delta t}
.
**Mutual inductance is the ratio of the emf induced in the secondary to the rate of change of current in the primary.**
## Unit
The SI unit is the **henry (H)**. **The mutual inductance of two coils is one henry if a current changing at 1 A s$^{-1}$ in the primary induces an emf of 1 V in the secondary.**
## Factors on which it depends
- The number of turns of both coils
- The area of cross-section of the coils
- The distance between them: closer coils have a larger $M$
- How they are turned relative to each other: $M$ is greatest when their axes are in the same line
- The material of the core: a soft iron core makes $M$ much larger, because it carries nearly all the flux to the secondary
## Applications
- **Transformer:** AC in the primary induces a larger or smaller alternating voltage in the secondary.
- **Wireless phone charger:** a coil in the pad induces a current in a coil inside the phone.
- **Metal detector:** a piece of metal changes the mutual induction between two coils, and an alarm sounds.
- **Heart pacemaker:** some types can be charged from outside the body, without wires.
- **Induction coil:** gives the very high voltage needed for a spark in a car engine.
A transformer does not work on steady DC, because a steady current gives no change of flux.
## Example
If $M=0.20$ H and the primary current changes at 50 A s$^{-1}$, the size of the emf in the secondary is
: \varepsilon_s=0.20*50=10\U{V}
tip: Draw the two coils side by side with the battery, switch and rheostat on the primary and the galvanometer on the secondary. The derivation is the same as for self-induction, only with subscripts p and s.
`);

  E('17-T-CQ-4', R`
idea: In AC circuits the voltages across the parts do not reach their peaks at the same time. So we cannot simply add them like ordinary numbers. We add them like arrows at right angles, using Pythagoras' theorem, and that gives the square root formula.
## Impedance
**The total opposition offered by a circuit to the flow of alternating current is called impedance.** It includes the resistance $R$ and the reactances $X_L$ and $X_C$. It is the ratio of the rms voltage to the rms current:
:= Z=\frac{V_{rms}}{I_{rms}}
Its unit is the ohm.
## Why R and X cannot simply be added
Take $R$, $L$ and $C$ in series. The same current $I$ passes through each, but the voltages are out of step with one another:
- $V_R=IR$ is **in phase** with the current. It is at its peak when the current is at its peak.
- $V_L=IX_L$ **leads** the current by $90^\circ$. It reaches its peak a quarter cycle before the current.
- $V_C=IX_C$ **lags** the current by $90^\circ$. It reaches its peak a quarter cycle after the current.
When $V_R$ is at its maximum, $V_L$ and $V_C$ are both zero. So the total voltage is never equal to the simple sum $V_R+V_L+V_C$. The correct way is to treat them as **phasors** (rotating vectors) and add them as vectors.
## Phasor diagram
# Draw the current as reference
Draw $I$ along the horizontal axis.
# Draw the three voltages
$V_R$ lies along $I$. $V_L$ points vertically up. $V_C$ points vertically down.
# Combine the opposite ones
$V_L$ and $V_C$ are in the same line but opposite, so they are subtracted: the resultant is $V_L-V_C$.
# Add the two that are at right angles
$V_R$ and $(V_L-V_C)$ are the two sides of a right-angled triangle, and the applied voltage $V$ is the hypotenuse. By Pythagoras' theorem:
: V=\sqrt{V_R^2+(V_L-V_C)^2}
## Expression for impedance
# Put in the values of the voltages
: V=\sqrt{(IR)^2+(IX_L-IX_C)^2}
# Take the current out of the root
$I^2$ is common, and it comes out of the root as $I$:
: V=I\sqrt{R^2+(X_L-X_C)^2}
# Divide by the current
: Z=\frac VI
:= Z=\sqrt{R^2+(X_L-X_C)^2}
.
If every side of the voltage triangle is divided by $I$, we get the **impedance triangle**: its base is $R$, its height is $X_L-X_C$ and its hypotenuse is $Z$.
## Phase angle
**The phase angle $\varphi$ is the angle between the applied voltage and the current.** From the triangle:
: \tan\varphi=\frac{X_L-X_C}{R}
:= \varphi=\tan^{-1}\left(\frac{X_L-X_C}{R}\right)
- $\varphi$ positive ($X_L$ greater than $X_C$): the voltage leads the current.
- $\varphi$ negative ($X_C$ greater than $X_L$): the current leads the voltage.
- $\varphi=0$ ($X_L=X_C$): voltage and current are in phase, and $Z=R$.
The phase angle decides how much power is used: $P=V_{rms}I_{rms}\cos\varphi$, where $\cos\varphi=\frac RZ$ is the power factor. Only the resistor uses power.
## Example
Let $R=3\ \Omega$, $X_L=6\ \Omega$ and $X_C=2\ \Omega$. Simple adding would give 11 Ω, which is wrong. The correct value is
: Z=\sqrt{3^2+(6-2)^2}
: Z=\sqrt{9+16}=5\U{Ω}
tip: The word "why" is the heart of this question. Write clearly that the voltages do not reach their peaks at the same time, so they must be added as vectors and not as numbers.
`);
})();
