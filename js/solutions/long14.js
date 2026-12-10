/* Chapter 14 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('14-CQ-1', R`
idea: A stretched spring always pulls the block back towards the middle, and the pull grows as the stretch grows. That is exactly the condition for S.H.M. Once we show it, we compare with the standard equation and read off the time period.
## Setting up
Consider a block of mass $m$ on a smooth (frictionless) horizontal surface. It is attached to a light spring of spring constant $k$, whose other end is fixed to a wall.
- **Mean position O:** the spring has its natural length and no net force acts on the block.
- Pull the block to the right through a small displacement $x$ and let it go. It moves back to O, overshoots because of its inertia, compresses the spring, and is pushed back again. So it keeps oscillating about O.
## Proof that the motion is S.H.M.
# Write the restoring force
According to Hooke's law, the force of the spring is proportional to its extension and acts towards the mean position:
: F=-kx
The minus sign shows that the force is opposite to the displacement. Call this equation (1).
# Write Newton's second law
: F=ma
Call this equation (2).
# Compare the two equations
Both are the same force, so
: ma=-kx
Divide both sides by $m$:
: a=-\frac{k}{m}x
Call this equation (3).
# Look at the constants
For a given spring and block, $k$ and $m$ do not change, so $\frac km$ is a constant:
: a=-(\text{constant})\,x
:= a\propto-x
.
The acceleration is directly proportional to the displacement and is always directed towards the mean position. This is the definition of simple harmonic motion, so **the mass attached to the spring executes S.H.M.**
## Angular frequency
Every S.H.M. obeys
: a=-\omega^2x
Compare this with equation (3). The quantity multiplying $x$ must be the same:
: \omega^2=\frac{k}{m}
: \omega=\sqrt{\frac{k}{m}}
## Time period
The **time period** $T$ is the time for one complete oscillation:
: T=\frac{2\pi}{\omega}
Put in the value of $\omega$. Dividing by $\sqrt{k/m}$ is the same as multiplying by $\sqrt{m/k}$:
:= T=2\pi\sqrt{\frac{m}{k}}
## Frequency
The **frequency** $f$ is the number of oscillations in one second. It is the reciprocal of the time period:
: f=\frac1T
:= f=\frac{1}{2\pi}\sqrt{\frac{k}{m}}
## What the result tells us
- A heavier mass oscillates **more slowly** ($T\propto\sqrt m$).
- A stiffer spring (large $k$) oscillates **faster** ($T\propto\frac{1}{\sqrt k}$).
- $T$ does not contain the amplitude, so a big pull and a small pull take the same time.
- $T$ does not contain $g$, so the period would be the same on the Moon.
tip: Draw the block at O and then displaced by $x$, with an arrow for $F=-kx$ pointing back to O. Explain the minus sign in words.
`);

  E('14-CQ-3', R`
idea: When a pendulum is pulled aside, one part of its weight pulls it back along the arc. For small swings this pull is proportional to the displacement, so the motion is S.H.M. Comparing with the standard equation gives the time period.
## Simple pendulum
A **simple pendulum** is a small heavy bob suspended from a rigid support by a light, inextensible string.
The **length** $l$ of the pendulum is the distance from the point of suspension to the centre of the bob.
## Forces on the bob
Pull the bob aside through a small angle $\theta$ and let it go. Two forces act on it:
- its weight $mg$, vertically downward;
- the tension $T$ in the string, along the string.
We split the weight into two components:
- $mg\cos\theta$, along the string. It is balanced by the tension, so it causes no motion along the arc.
- $mg\sin\theta$, along the arc towards the mean position. Nothing balances it, so this is the **restoring force**.
## Proof that the motion is S.H.M.
# Write the restoring force
: F=-mg\sin\theta
The minus sign shows that the force is directed towards the mean position, opposite to the displacement.
# Use Newton's second law
: ma=-mg\sin\theta
The mass $m$ cancels from both sides:
: a=-g\sin\theta
# Use the small angle approximation
When $\theta$ is small (less than about $10^\circ$) and measured in radians, $\sin\theta$ is almost equal to $\theta$. For example, at $5^\circ$: $\theta=0.0873$ rad and $\sin\theta=0.0872$.
: a=-g\theta
# Replace the angle by the displacement
Angle = arc ÷ radius. The radius is $l$, and for a small swing the arc is nearly the displacement $x$:
: \theta=\frac{x}{l}
So
: a=-\frac{g}{l}x
Call this equation (1).
# Look at the constants
$g$ and $l$ are constant at a given place for a given pendulum, so
:= a\propto-x
.
The acceleration is proportional to the displacement and directed towards the mean position. Hence **the motion of a simple pendulum is S.H.M.** (for small amplitude).
## Time period
# Find the angular frequency
For S.H.M. $a=-\omega^2x$. Comparing with equation (1):
: \omega^2=\frac{g}{l}
: \omega=\sqrt{\frac{g}{l}}
# Find the time period
: T=\frac{2\pi}{\omega}
:= T=2\pi\sqrt{\frac{l}{g}}
# Find the frequency
: f=\frac1T=\frac{1}{2\pi}\sqrt{\frac{g}{l}}
## Factors on which the time period depends
- **Length:** $T\propto\sqrt l$. A longer pendulum swings more slowly. To double $T$ the length must be made 4 times.
- **Acceleration due to gravity:** $T\propto\frac{1}{\sqrt g}$. On a mountain or on the Moon $g$ is smaller, so $T$ is larger and a pendulum clock runs slow.
## Factors on which it does not depend
- **Mass of the bob**, because $m$ cancelled out.
- **Amplitude**, as long as the swing is small.
tip: The diagram is essential: show $\theta$, $l$, $T$, $mg$ and both components. Write "for small $\theta$, $\sin\theta\approx\theta$" clearly, because without it the motion is not S.H.M.
`);

  E('14-CQ-4', R`
idea: As the block oscillates, energy keeps changing form: all potential at the ends, all kinetic in the middle. When we add the two at any point, x cancels out, so the total never changes.
## Setting up
A mass $m$ is attached to a spring of constant $k$ and oscillates with amplitude $x_0$ on a frictionless surface. At some instant its displacement is $x$ and its speed is $v$.
- It has **P.E.** because the spring is stretched or compressed.
- It has **K.E.** because it is moving.
## Expression for P.E.
# Find the average force
To stretch the spring slowly we must apply a force equal to $kx$. The force is 0 at the start and $kx$ at the end, and it grows steadily, so
: F_{av}=\frac{0+kx}{2}=\frac12kx
# Find the work done
Work = average force × displacement:
: W=\frac12kx\times x=\frac12kx^2
# Store it as P.E.
This work is stored in the spring as elastic potential energy:
:= P.E.=\frac12kx^2
.
- At the extreme position $x=x_0$, so P.E. is **maximum**: $\frac12kx_0^2$.
- At the mean position $x=0$, so P.E. is **zero**.
## Expression for K.E.
# Write the speed at displacement x
For any S.H.M. $v=\omega\sqrt{x_0^2-x^2}$. For a mass on a spring $\omega=\sqrt{\frac km}$, so
: v=\sqrt{\frac km}\sqrt{x_0^2-x^2}
# Square the speed
Squaring removes the roots:
: v^2=\frac km\left(x_0^2-x^2\right)
# Put it into the K.E. formula
: K.E.=\frac12mv^2=\frac12m\times\frac km\left(x_0^2-x^2\right)
The mass cancels:
:= K.E.=\frac12k\left(x_0^2-x^2\right)
.
- At the mean position $x=0$, so K.E. is **maximum**: $\frac12kx_0^2$.
- At the extreme position $x=x_0$, so K.E. is **zero**. The block stops for an instant before turning back.
## Total energy is constant
# Add the two energies
: E=P.E.+K.E.
: E=\frac12kx^2+\frac12k\left(x_0^2-x^2\right)
# Open the bracket
: E=\frac12kx^2+\frac12kx_0^2-\frac12kx^2
The first and last terms cancel:
:= E=\frac12kx_0^2
.
The result has no $x$ in it. $k$ and $x_0$ are constants, so **the total energy is the same at every point of the motion**. Using $k=m\omega^2$ it can also be written as $E=\frac12m\omega^2x_0^2$.
## Conclusion
- The energy changes back and forth between P.E. and K.E., but the sum stays constant as long as there is no friction.
- The total energy is proportional to the **square of the amplitude**. Doubling the amplitude makes the energy 4 times.
- K.E. and P.E. are equal when $x=\frac{x_0}{\sqrt2}$, which is about $0.71x_0$.
tip: Draw the energy graph: a U-shaped curve for P.E., an upside-down U for K.E. and a horizontal straight line for the total. Mark $-x_0$, 0 and $+x_0$.
`);

  E('14-CQ-5', R`
idea: Every object that can vibrate has its own favourite frequency. If you push it at exactly that frequency, each push adds energy at the right moment and the vibration grows very large. That is resonance. It can be useful, and it can also break things.
## Natural and driving frequency
- **Natural frequency:** the frequency with which a body oscillates when it is displaced and left alone, for example a swing after one push.
- **Driving force:** an external force that repeats regularly. Its frequency is the driving frequency, for example a parent pushing the swing again and again.
When a driving force acts, the body is made to oscillate at the driving frequency. These are **forced oscillations**. How large they become depends on how close the driving frequency is to the natural frequency.
## Definition of resonance
**When the frequency of the driving force becomes equal to the natural frequency of the body, the amplitude of oscillation becomes very large. This is called resonance.**
:= f_{driving}=f_{natural}
## Why the amplitude becomes large
- At resonance every push comes at the right moment, in the direction of motion, so it always **adds** energy.
- The transfer of energy from the driver to the body is maximum.
- The amplitude keeps growing until the energy lost to friction in each cycle equals the energy supplied. With little damping the amplitude becomes very large. With heavy damping it stays small.
At any other frequency some pushes help the motion and some oppose it, so the amplitude stays small.
## Demonstration with pendulums
Hang pendulums A and B of length $l_1$ and pendulums C and D of length $l_2$ from the same horizontal rod. Hang another pendulum P, whose length we can change.
- Make the length of P equal to $l_1$ and set it swinging. The vibration passes through the rod. **A and B** start swinging with large amplitude, because their natural frequency is the same as that of P. C and D hardly move.
- Now make the length of P equal to $l_2$. This time **C and D** swing and A and B stay nearly at rest.
## Advantages (useful resonance)
- **Radio tuning:** turning the knob changes the natural frequency of the receiver circuit. When it equals the frequency of a station, that station's signal becomes strong and is heard clearly.
- **Microwave oven:** waves of about 2450 MHz are absorbed strongly by the water molecules in food, which heats the food quickly.
- **Musical instruments:** the hollow body of a guitar or violin, or the air in a flute, resonates and makes the sound louder.
- **MRI scan:** nuclei in the body absorb radio waves at their resonance frequency, which gives detailed pictures.
- **Swing:** small pushes at the right time build up a large swing.
## Disadvantages (harmful resonance)
- **Bridges:** soldiers break step while crossing a bridge. If their steps matched its natural frequency, it could vibrate so much that it collapses. In 1940 the Tacoma Narrows bridge in the USA was destroyed by large wind-driven oscillations.
- **Aeroplane wings:** if the vibration of the engines or the air matches the natural frequency of the wings, they can be damaged.
- **Earthquakes:** buildings whose natural frequency matches the shaking of the ground sway the most and may fall.
- **Machines:** washing machines and car parts rattle badly at certain speeds.
## How harmful resonance is avoided
Engineers design structures so that their natural frequency is far from any likely driving frequency, or they add damping (shock absorbers) to keep the amplitude small.
tip: Give the definition, the condition (equal frequencies), the reason (maximum energy transfer), and at least three advantages and three disadvantages with one line of explanation each.
`);

  E('14-CQ-6', R`
idea: Phase is like the position of the hand on a clock: it tells you which part of its cycle an oscillator is in. Comparing the phases of two oscillators tells you whether they move together, opposite, or one a little behind the other.
## What phase is
The displacement of a body in S.H.M. can be written as
: x=x_0\cos(\omega t+\varphi)
**The angle $\theta=\omega t+\varphi$ is called the phase.** It tells us two things at any instant:
- the **displacement** of the body from the mean position;
- the **direction** in which it is moving.
The displacement alone is not enough. A pendulum passes through its lowest point twice in each cycle, once going right and once going left. The displacement is the same both times, but the phase is different.
## Initial phase
$\varphi$ is the **initial phase** (phase constant). It is the phase at $t=0$ and tells us where the motion started.
- $\varphi=0$: $x=x_0\cos\omega t$. At $t=0$ the body is at the positive extreme.
- $\varphi=\frac{\pi}{2}$ ($90^\circ$): at $t=0$ the body is at the mean position, moving towards the negative side.
- $\varphi=\pi$ ($180^\circ$): at $t=0$ the body is at the negative extreme.
## How phase shows the stage of the motion
One complete cycle is a phase of $2\pi$ radians. Starting from the positive extreme:
- phase 0: positive extreme, speed zero
- phase $\frac{\pi}{2}$ (time $\frac T4$): mean position, speed maximum
- phase $\pi$ (time $\frac T2$): negative extreme, speed zero
- phase $\frac{3\pi}{2}$ (time $\frac{3T}{4}$): mean position again, moving the other way
- phase $2\pi$ (time $T$): back at the start, and the cycle repeats
## Phase difference
**Phase difference** $\Delta\varphi$ tells us how far one oscillator is ahead of another in its cycle. For two oscillators of the same frequency:
- **In phase** ($\Delta\varphi=0$ or $2\pi$): they reach their extremes together and always move the same way.
- **Out of phase, or antiphase** ($\Delta\varphi=\pi$): one is at the positive extreme when the other is at the negative extreme.
- **$90^\circ$ apart** ($\Delta\varphi=\frac{\pi}{2}$): one is at an extreme when the other is at the mean position.
## Phase and timing
A full cycle is $2\pi$ radians and takes a time $T$. So a phase difference $\Delta\varphi$ is the same as a time gap of
:= \Delta t=\frac{\Delta\varphi}{2\pi}\,T
**Example:** two pendulums have $T=2$ s and a phase difference of $\frac{\pi}{2}$. One reaches its extreme $\frac14$ of a cycle after the other, that is $\Delta t=\frac14*2=0.5$ s later.
## Synchronisation
Two oscillators are **synchronised** when they have the same frequency and their phase difference stays constant. This idea is used in many places:
- **Pushing a swing:** the pushes must be in phase with the motion, otherwise they slow it down.
- **Musicians and loudspeakers:** sounds in phase add up and become louder. Sounds in antiphase cancel, which is how noise-cancelling headphones work.
- **AC supply:** power stations must be in phase with each other before they are joined to the same grid.
- **Light waves:** a constant phase difference between two waves is needed to see interference fringes.
## Phase inside one oscillator
In the same S.H.M., velocity is $\frac{\pi}{2}$ ahead of displacement, and acceleration is $\pi$ away from displacement. That is why the acceleration is always opposite to the displacement.
tip: Define phase, say it gives both displacement **and** direction, explain in phase and antiphase, and use $\Delta t=\frac{\Delta\varphi}{2\pi}T$ for the "timing" part. Two sine curves drawn on one axis help a lot.
`);

  E('14-T-CQ-1', R`
idea: Real oscillations die away because friction and air resistance keep taking energy. How quickly they die away depends on how strong the damping is. A car needs just enough damping to settle in the shortest time without bouncing.
## Damped oscillations
**Oscillations whose amplitude decreases with time because of resistive forces are called damped oscillations.** The resistive forces are called damping forces.
In an ideal oscillation no energy is lost, so the amplitude stays the same for ever. In real life air resistance and friction act opposite to the motion. They do work against the oscillator and change its energy into heat. Since $E=\frac12kx_0^2$, less energy means a smaller amplitude, until the body stops.
**Examples:** a child's swing that is not pushed, a simple pendulum, a plucked guitar string, a tuning fork touched with a finger.
## Light damping
- The resistive force is small.
- The body keeps oscillating many times, and the amplitude becomes a little smaller in every cycle.
- The time period stays almost the same.
- **Example:** a pendulum or a swing in air.
- **Graph:** a wave that gets smaller and smaller inside a shrinking curved envelope.
## Critical damping
- The resistive force has exactly the value at which the body just fails to oscillate.
- The body returns to the mean position in the **shortest possible time**, without crossing it.
- **Examples:** car shock absorbers, the pointer of a good ammeter or weighing scale.
- **Graph:** a curve that falls quickly to zero and stays there.
## Heavy damping
- The resistive force is very large.
- The body does not oscillate, and it returns to the mean position **very slowly**.
- **Examples:** a pendulum in thick oil, a door with a strong door closer.
- **Graph:** a curve that falls slowly and takes a long time to reach zero.
## Critical damping in a car suspension
# Why springs are used
Each wheel is joined to the car by a spring. When the wheel goes over a bump, the spring is compressed and absorbs the shock, so the passengers do not feel a hard jerk.
# Why springs alone are not enough
A compressed spring starts to oscillate. Without damping the car would go on bouncing up and down after every bump. The ride would be uncomfortable, and the tyres would lose their grip on the road.
# What the shock absorber does
A shock absorber is a piston moving in oil, fitted beside each spring. The oil resists the motion and changes the energy of the oscillation into heat. It is designed to give nearly **critical** damping.
# Why not light or heavy damping
- With light damping (worn-out shock absorbers) the car keeps bouncing.
- With heavy damping the suspension is too stiff and returns too slowly. It may not recover before the next bump, and the ride is hard.
- With critical damping the car settles in the shortest time without bouncing, so the ride is smooth and safe.
tip: Draw the three curves on **one** graph, all starting from the same displacement $x_0$, and label them. Only the light damping curve may cross the time axis.
`);

  E('14-T-CQ-2', R`
idea: We start with the equation for displacement. Velocity is how fast displacement changes, and acceleration is how fast velocity changes. A little trigonometry then gives the speed directly from the displacement.
## Definition of S.H.M.
**Simple harmonic motion is an oscillatory motion in which the acceleration is directly proportional to the displacement from the mean position and is always directed towards the mean position.**
: a=-\omega^2x
Here $\omega$ is the angular frequency. The minus sign shows that $a$ and $x$ are in opposite directions.
## Velocity
# Start with the displacement
: x=x_0\sin\omega t
$x_0$ is the amplitude, the largest displacement.
# Find the rate of change of displacement
Velocity is the rate of change of displacement. The rate of change of $\sin\omega t$ is $\omega\cos\omega t$:
: v=\frac{dx}{dt}=x_0\omega\cos\omega t
The largest value of cosine is 1, so the greatest speed is $v_0=x_0\omega$.
## Acceleration
# Find the rate of change of velocity
The rate of change of $\cos\omega t$ is $-\omega\sin\omega t$:
: a=\frac{dv}{dt}=-x_0\omega^2\sin\omega t
# Put back the displacement
Since $x_0\sin\omega t$ is just $x$:
:= a=-\omega^2x
.
This is the defining equation of S.H.M., so $x=x_0\sin\omega t$ really does describe simple harmonic motion.
## Velocity in terms of displacement
# Get the sine from the displacement equation
: \sin\omega t=\frac{x}{x_0}
# Change sine into cosine
From $\sin^2\omega t+\cos^2\omega t=1$:
: \cos\omega t=\sqrt{1-\sin^2\omega t}
: \cos\omega t=\sqrt{1-\frac{x^2}{x_0^2}}
# Put it into the velocity equation
: v=x_0\omega\sqrt{1-\frac{x^2}{x_0^2}}
# Take the amplitude inside the root
$x_0$ becomes $x_0^2$ when it goes inside the square root, and it multiplies both terms:
: v=\omega\sqrt{x_0^2\left(1-\frac{x^2}{x_0^2}\right)}
:= v=\omega\sqrt{x_0^2-x^2}
## Where the speed is maximum
- **Mean position** ($x=0$): $v=\omega\sqrt{x_0^2}=\omega x_0$. This is the **maximum** speed.
- **Extreme positions** ($x=\pm x_0$): $v=\omega\sqrt{x_0^2-x_0^2}=0$. The body stops for an instant before it turns back.
## Where the acceleration is maximum
- **Mean position** ($x=0$): $a=0$, because no restoring force acts there.
- **Extreme positions** ($x=\pm x_0$): the size of $a$ is $\omega^2x_0$. This is the **maximum** acceleration, because the restoring force is greatest there.
So speed and acceleration are never maximum together: where one is greatest, the other is zero.
tip: Do not jump from $v=x_0\omega\cos\omega t$ to the final formula. Show the step $\cos\omega t=\sqrt{1-\sin^2\omega t}$, because that is the heart of the proof.
`);
})();
