/* Chapter 14 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('14-NP-2', R`
ask: A 0.5 kg mass is hung on a spring and the spring stretches by 0.098 m. If we pull the mass a little and let go, it bobs up and down. How long does one full bob take, and how many bobs happen each second?
given:
- Mass | m=0.5\U{kg}
- Extension of the spring | x=0.098\U{m}
- Acceleration due to gravity | g=9.8\U{m s^-2}
find:
- (i) Time period | T=\,?
- (ii) Frequency | f=\,?
idea: The period of a mass on a spring is $T=2\pi\sqrt{\frac mk}$. We know $m$ but not the spring constant $k$, so we find $k$ first from the stretching.
# Find the spring constant from the balance of forces
When the mass hangs at rest, two forces balance: its weight $mg$ pulls down and the spring pulls up with $kx$ (Hooke's law).
: kx=mg
Divide both sides by $x$:
: k=\frac{mg}{x}
# Put in the values
: k=\frac{0.5*9.8}{0.098}
: k=\frac{4.9}{0.098}=50\U{N m^-1}
This means 50 N of force is needed to stretch the spring by 1 m.
## (i) Time period
# Write the formula for a mass on a spring
: T=2\pi\sqrt{\frac{m}{k}}
# Put in the values
: T=2*3.14*\sqrt{\frac{0.5}{50}}
# Work from the inside of the root outwards
Divide first: $0.5\div50=0.01$. Then take the root: $\sqrt{0.01}=0.1$.
: T=2*3.14*0.1
: T=0.628\U{s}
## (ii) Frequency
# Frequency is one divided by the period
The period is the time for one oscillation; the frequency is the number of oscillations in one second. Each is the reciprocal of the other:
: f=\frac{1}{T}
: f=\frac{1}{0.628}=1.59\U{Hz}
check: If one oscillation takes a little over half a second, there must be between 1 and 2 of them in each second. 1.59 fits.
tip: The 0.098 m stretch is used only to find $k$. It is **not** the amplitude of the oscillation.
`);

  S('14-NP-5', R`
ask: How long must the string of a simple pendulum be so that one full swing (there and back) takes exactly one second? How many swings does it make per second?
given:
- Time period | T=1\U{s}
- Acceleration due to gravity | g=9.8\U{m s^-2}
find:
- Length of the pendulum | l=\,?
- Frequency | f=\,?
idea: For a simple pendulum $T=2\pi\sqrt{\frac lg}$. Length is hidden inside the square root, so we square both sides to get it out.
# Write the formula
: T=2\pi\sqrt{\frac{l}{g}}
# Square both sides to remove the root
The 2 and the $\pi$ get squared too: $(2\pi)^2=4\pi^2$.
: T^2=4\pi^2\,\frac{l}{g}
# Make the length the subject
Multiply both sides by $g$:
: gT^2=4\pi^2\,l
Divide both sides by $4\pi^2$:
: l=\frac{gT^2}{4\pi^2}
# Put in the values
: l=\frac{9.8*(1)^2}{4*(3.14)^2}
# Work out top and bottom, then divide
Top: $9.8*1=9.8$. Bottom: $3.14^2=9.86$ and $4*9.86=39.4$.
: l=\frac{9.8}{39.4}=0.249\U{m}
: l\approx0.25\U{m}=25\U{cm}
# Find the frequency
: f=\frac{1}{T}=\frac{1}{1}=1\U{Hz}
check: A seconds pendulum ($T=2$ s) is about 1 m long. Our period is half of that, and length goes with $T^2$, so the length should be one quarter: 0.25 m.
tip: The time period is for a complete swing, there **and** back. One way only is half the period.
`);

  S('14-NP-6', R`
ask: A 5 kg block falls 0.8 m and lands on a spring. The spring squashes, slows the block and stops it for a moment. How far is the spring squashed at that moment?
given:
- Mass of the block | m=5\U{kg}
- Height of fall | h=0.8\U{m}
- Spring constant | k=1960\U{N m^-1}
- Acceleration due to gravity | g=9.8\U{m s^-2}
find:
- Compression of the spring | x=\,?
idea: Use energy, not forces. The block loses gravitational potential energy as it falls. When it stops, all of that energy is stored in the squashed spring. So: energy lost by the block = energy gained by the spring.
# Find the energy the block loses
: P.E.=mgh
: P.E.=5*9.8*0.8
: P.E.=39.2\U{J}
# Write the energy stored in a squashed spring
: \text{Elastic P.E.}=\frac{1}{2}\,kx^2
# Put the two energies equal
No energy is wasted, so:
: mgh=\frac{1}{2}\,kx^2
# Put in the values
: 39.2=\frac{1}{2}*1960*x^2
Half of 1960 is 980:
: 39.2=980\,x^2
# Make x² the subject
Divide both sides by 980:
: x^2=\frac{39.2}{980}=0.04\U{m^2}
# Take the square root
: x=\sqrt{0.04}=0.2\U{m}
The spring is compressed by 20 cm.
check: 20 cm is much smaller than the 80 cm fall. That is reasonable for a stiff spring (it needs 1960 N for each metre).
tip: The answer is $\sqrt{0.04}=0.2$, not 0.02 and not 0.04. Do not forget the square root at the end.
`);

  S('14-X-NP-1', R`
ask: A 0.2 kg mass bobs on a spring and takes 0.5 s for each oscillation. How stiff is the spring? Then, which mass would make it take 1.0 s?
given:
- Mass | m=0.2\U{kg}
- Time period | T=0.5\U{s}
- New time period | T_2=1.0\U{s} | (same spring)
find:
- Spring constant | k=\,?
- New mass | m_2=\,?
idea: $T=2\pi\sqrt{\frac mk}$ contains all three quantities. Square it to free $k$ from the root.
## Spring constant
# Write the formula and square both sides
: T=2\pi\sqrt{\frac{m}{k}}
: T^2=\frac{4\pi^2\,m}{k}
# Make k the subject
Multiply by $k$, then divide by $T^2$:
: k=\frac{4\pi^2\,m}{T^2}
# Put in the values
: k=\frac{4*(3.14)^2*0.2}{(0.5)^2}
Top: $4*9.86*0.2=7.89$. Bottom: $0.5^2=0.25$.
: k=\frac{7.89}{0.25}=31.6\U{N m^-1}
## Mass for a period of 1.0 s
# See how the period depends on the mass
The spring is the same, so $k$ and $4\pi^2$ do not change:
: T^2\propto m
# Compare the two cases
The period goes from 0.5 s to 1.0 s, which is 2 times. So $T^2$ becomes $2^2=4$ times, and the mass must also become 4 times:
: m_2=4*0.2=0.8\U{kg}
check: Put $m=0.8$ kg back: $T=2*3.14\sqrt{0.8\div31.6}=2*3.14*0.159=1.0$ s. Correct.
tip: Double the period needs **four** times the mass, not double. The square root causes this.
`);

  S('14-X-NP-2', R`
ask: A particle moves to and fro in S.H.M. Its furthest distance from the centre is 5 cm and each oscillation takes 0.4 s. How fast is it when it is 3 cm from the centre? What is its biggest acceleration?
given:
- Amplitude | x_0=5\U{cm}=0.05\U{m}
- Time period | T=0.4\U{s}
- Displacement | x=3\U{cm}=0.03\U{m}
find:
- Speed at x = 3 cm | v=\,?
- Maximum acceleration | a_{max}=\,?
idea: Both formulas need the angular frequency $\omega$, so we find it first. Then $v=\omega\sqrt{x_0^2-x^2}$ gives the speed at any point and $a=\omega^2x$ gives the acceleration.
# Find the angular frequency
One full oscillation is $2\pi$ radians and takes $T$ seconds:
: \omega=\frac{2\pi}{T}
: \omega=\frac{2*3.14}{0.4}=15.7\U{rad s^-1}
## Speed at 3 cm
# Write the formula
: v=\omega\sqrt{x_0^2-x^2}
# Put in the values in metres
: v=15.7*\sqrt{(0.05)^2-(0.03)^2}
# Work inside the root first
$0.05^2=0.0025$ and $0.03^2=0.0009$. Subtract: $0.0025-0.0009=0.0016$.
: v=15.7*\sqrt{0.0016}
: v=15.7*0.04
: v=0.628\U{m s^-1}
## Maximum acceleration
# Decide where it is largest
$a=\omega^2x$ (in size), so the acceleration is largest where $x$ is largest: at the end points, where $x=x_0$.
: a_{max}=\omega^2x_0
# Put in the values
: a_{max}=(15.7)^2*0.05
: a_{max}=246.5*0.05=12.3\U{m s^-2}
check: The maximum speed is $\omega x_0=15.7*0.05=0.785$ m/s, at the centre. Our 0.628 m/s at 3 cm is a little smaller, as it should be.
tip: Square each distance **before** subtracting. $\sqrt{0.05^2-0.03^2}$ is 0.04, not 0.02.
`);

  S('14-X-NP-3', R`
ask: A mass oscillates on a spring. Find its total energy, its greatest speed, and how the energy is shared between kinetic and potential when it is 4 cm from the centre.
given:
- Mass | m=1.5\U{kg}
- Spring constant | k=150\U{N m^-1}
- Amplitude | x_0=8\U{cm}=0.08\U{m}
- Displacement | x=4\U{cm}=0.04\U{m}
find:
- Total energy | E=\,?
- Maximum speed | v_{max}=\,?
- K.E. and P.E. at x = 4 cm
idea: In S.H.M. energy only changes form. At the ends it is all potential ($\frac12kx_0^2$), at the centre it is all kinetic, and everywhere the total is the same.
## Total energy
# At the end point all the energy is in the spring
: E=\frac{1}{2}\,kx_0^2
# Put in the values
: E=\frac{1}{2}*150*(0.08)^2
$0.08^2=0.0064$ and half of 150 is 75:
: E=75*0.0064=0.48\U{J}
## Maximum speed
# At the centre all the energy is kinetic
: \frac{1}{2}\,mv_{max}^2=E
Multiply by 2 and divide by $m$:
: v_{max}^2=\frac{2E}{m}
# Put in the values and take the root
: v_{max}^2=\frac{2*0.48}{1.5}=0.64
: v_{max}=\sqrt{0.64}=0.8\U{m s^-1}
## Energies at 4 cm
# Potential energy from the stretch at that point
: P.E.=\frac{1}{2}\,kx^2
: P.E.=\frac{1}{2}*150*(0.04)^2
: P.E.=75*0.0016=0.12\U{J}
# The rest is kinetic energy
: K.E.=E-P.E.
: K.E.=0.48-0.12=0.36\U{J}
check: At half the amplitude the P.E. is one quarter of the total ($0.12\div0.48=\frac14$), because energy goes with $x^2$. The other three quarters are kinetic.
tip: "Half way out" does **not** mean half the energy.
`);

  S('14-X-NP-4', R`
ask: A seconds pendulum takes 2 s for one full swing on Earth. Find its length. Then carry the same pendulum to the Moon, where gravity is weaker, and find its new period.
given:
- Period on Earth | T=2\U{s}
- Gravity on Earth | g=9.8\U{m s^-2}
- Gravity on the Moon | g_m=1.62\U{m s^-2}
find:
- Length | l=\,?
- Period on the Moon | T_m=\,?
idea: $T=2\pi\sqrt{\frac lg}$ is used twice. On Earth we know $T$ and $g$, so we get $l$. The length does not change on the trip, so we then use $l$ with the Moon's $g$.
## Length (on Earth)
# Write the formula and square both sides
: T=2\pi\sqrt{\frac{l}{g}}
: T^2=\frac{4\pi^2\,l}{g}
# Make the length the subject
: l=\frac{gT^2}{4\pi^2}
# Put in the values
: l=\frac{9.8*(2)^2}{4*(3.14)^2}
: l=\frac{39.2}{39.4}=0.994\U{m}
## Period on the Moon
# Use the same length with the Moon's gravity
: T_m=2\pi\sqrt{\frac{l}{g_m}}
: T_m=2*3.14*\sqrt{\frac{0.994}{1.62}}
# Work from the inside outwards
$0.994\div1.62=0.6136$ and $\sqrt{0.6136}=0.783$.
: T_m=2*3.14*0.783
: T_m=4.92\U{s}
check: Gravity on the Moon is about 6 times weaker, and $\sqrt6\approx2.5$, so the swing should take about 2.5 times as long: $2*2.5=5$ s. It does.
tip: Weaker gravity means a **slower** swing, so the period must come out bigger than 2 s.
`);
})();
