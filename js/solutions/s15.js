/* Chapter 15 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('15-NP-1', R`
ask: Light passes through two slits and makes bright fringes on a very tall screen. Near the middle the fringes are 3.53 cm apart. How far apart are the 49th and 50th bright fringes, which are very far up the screen?
given:
- Wavelength | \lambda=500\U{nm}=500e-9\U{m}
- Distance from slits to screen | L=2.00\U{m}
- Fringe spacing near the centre | \Delta y=3.53\U{cm}=0.0353\U{m}
- Orders of the two fringes | m=49 \text{ and } 50
find:
- Distance between fringes 49 and 50 | y_{50}-y_{49}=\,?
idea: The easy formula $\Delta y=\frac{\lambda L}{d}$ is only true **near the centre**, where the angles are small. We use it there to find the slit separation $d$. Fringes 49 and 50 are at large angles, so for them we go back to the exact condition for bright fringes, $d\sin\theta=m\lambda$, and then use the triangle $y=L\tan\theta$.
## Find the slit separation (near the centre)
# Rearrange the fringe spacing formula
: \Delta y=\frac{\lambda L}{d}
Swap $d$ and $\Delta y$:
: d=\frac{\lambda L}{\Delta y}
# Put in the values
: d=\frac{500e-9*2.00}{0.0353}
: d=2.833e-5\U{m}
## Position of the 49th bright fringe
# Find the sine of its angle
: \sin\theta=\frac{m\lambda}{d}
: \sin\theta_{49}=\frac{49*500e-9}{2.833e-5}=0.8648
# Find the angle, then its tangent
Use $\sin^{-1}$ on the calculator:
: \theta_{49}=59.86^\circ
: \tan\theta_{49}=1.7227
# Find the height on the screen
The slits, the centre of the screen and the fringe make a right-angled triangle with base $L$ and height $y$:
: y_{49}=L\tan\theta_{49}
: y_{49}=2.00*1.7227=3.4454\U{m}
## Position of the 50th bright fringe
# Do the same with m = 50
: \sin\theta_{50}=\frac{50*500e-9}{2.833e-5}=0.8825
: \theta_{50}=61.94^\circ
: \tan\theta_{50}=1.8764
: y_{50}=2.00*1.8764=3.7528\U{m}
## Distance between them
# Subtract the two positions
: y_{50}-y_{49}=3.7528-3.4454
: y_{50}-y_{49}=0.307\U{m}=30.7\U{cm}
check: These fringes are more than 3 m up the screen while the screen is only 2 m away, so the light arrives at about 60°. At such a slant the fringes spread out a lot, so 30.7 cm instead of 3.53 cm is expected.
tip: Some guide books simply write 3.53 cm, saying "neighbouring fringes are always one fringe spacing apart". That is true only near the centre. The words "near the centre" and "very tall screen" in the question tell you not to do this.
`);

  S('15-NP-2', R`
ask: Light of wavelength 502 nm goes through a double slit. The 20th bright fringe is 10.6 mm from the central bright fringe. How far apart are the two slits?
given:
- Wavelength | \lambda=502\U{nm}=502e-9\U{m}
- Distance from slits to screen | L=1.20\U{m}
- Order of the fringe | m=20
- Distance of the 20th fringe from the centre | y_{20}=10.6\U{mm}=10.6e-3\U{m}
find:
- Slit separation | d=\,?
idea: The position of the $m$-th bright fringe is $y_m=\frac{m\lambda L}{d}$. Everything in it is known except $d$.
# Write the formula for bright fringes
: y_m=\frac{m\lambda L}{d}
# Make d the subject
Multiply both sides by $d$:
: y_m\,d=m\lambda L
Divide both sides by $y_m$:
: d=\frac{m\lambda L}{y_m}
# Put in the values in metres
: d=\frac{20*502e-9*1.20}{10.6e-3}
# Work out the top line
$20*502*1.20=12048$, so:
: 20*502e-9*1.20=12048e-9=1.2048e-5
# Divide
Numbers: $1.2048\div10.6=0.1137$. Powers: $10^{-5}\div10^{-3}=10^{-2}$.
: d=\frac{1.2048e-5}{10.6e-3}=1.137e-3\U{m}
# Change to millimetres
: d=1.14e-3\U{m}=1.14\U{mm}
check: One fringe spacing here is $10.6\div20=0.53$ mm. Small fringes need slits fairly far apart (about 1 mm), so this is sensible.
tip: "Not counting the central one" means the central fringe is number 0. So the 20th fringe has $m=20$, not 19 or 21.
`);

  S('15-NP-3', R`
ask: On a screen 1.80 m away, neighbouring dark fringes are 3.90 mm apart. How far apart are the slits?
given:
- Wavelength | \lambda=450\U{nm}=450e-9\U{m}
- Distance from slits to screen | L=1.80\U{m}
- Distance between dark fringes | \Delta y=3.90\U{mm}=3.90e-3\U{m}
find:
- Slit separation | d=\,?
idea: The distance from one dark fringe to the next is the **fringe spacing**. It is the same for dark and bright fringes: $\Delta y=\frac{\lambda L}{d}$.
# Write the fringe spacing formula
: \Delta y=\frac{\lambda L}{d}
# Make d the subject
Multiply both sides by $d$, then divide both sides by $\Delta y$:
: d=\frac{\lambda L}{\Delta y}
# Put in the values in metres
: d=\frac{450e-9*1.80}{3.90e-3}
# Work out the top line
$450*1.80=810$:
: 450e-9*1.80=810e-9=8.10e-7
# Divide
Numbers: $8.10\div3.90=2.08$. Powers: $10^{-7}\div10^{-3}=10^{-4}$.
: d=\frac{8.10e-7}{3.90e-3}=2.08e-4\U{m}
# Change to millimetres
: d=2.08e-4\U{m}=0.208\U{mm}
check: These fringes are wide (nearly 4 mm), so the slits must be close together. 0.2 mm is right.
tip: Change nm **and** mm to metres before putting them in.
`);

  S('15-NP-4', R`
ask: We know the slits, the screen and the light. How far is the third dark line from the second dark line?
given:
- Slit separation | d=0.450\U{mm}=0.450e-3\U{m}
- Distance from slits to screen | L=75.0\U{cm}=0.750\U{m}
- Wavelength | \lambda=500\U{nm}=500e-9\U{m}
find:
- Distance between the 2nd and 3rd dark lines | \Delta y=\,?
idea: The 2nd and 3rd dark lines are neighbours, and the distance between any two neighbouring dark lines is one fringe spacing: $\Delta y=\frac{\lambda L}{d}$.
# See why it is one fringe spacing
Dark lines are at $y_m=\left(m+\frac12\right)\frac{\lambda L}{d}$. For the second dark line $m=1$, and for the third $m=2$:
: y_3-y_2=\left(2+\frac12\right)\frac{\lambda L}{d}-\left(1+\frac12\right)\frac{\lambda L}{d}
The halves cancel and exactly one $\frac{\lambda L}{d}$ is left:
: \Delta y=\frac{\lambda L}{d}
# Put in the values in metres
: \Delta y=\frac{500e-9*0.750}{0.450e-3}
# Work out the top line
$500*0.750=375$:
: 500e-9*0.750=375e-9=3.75e-7
# Divide
$0.450e-3$ is the same as $4.50e-4$. Numbers: $3.75\div4.50=0.833$. Powers: $10^{-7}\div10^{-4}=10^{-3}$.
: \Delta y=\frac{3.75e-7}{4.50e-4}=0.833e-3\U{m}
# Write the answer neatly
: \Delta y=8.33e-4\U{m}=0.833\U{mm}
check: A little under 1 mm is a typical fringe spacing in a laboratory.
tip: You do not need to find where each dark line is. "Second and third", "first and second", "fifth and sixth" all give the same distance.
`);

  S('15-X-NP-1', R`
ask: The 5th bright fringe is 11.8 mm from the central one. Use this to find the wavelength of the light.
given:
- Slit separation | d=0.25\U{mm}=0.25e-3\U{m}
- Distance from slits to screen | L=1.0\U{m}
- Order of the fringe | m=5
- Position of the 5th bright fringe | y_5=11.8\U{mm}=11.8e-3\U{m}
find:
- Wavelength | \lambda=\,?
idea: Bright fringes are at $y_m=\frac{m\lambda L}{d}$. This time $\lambda$ is the unknown.
# Write the formula for bright fringes
: y_m=\frac{m\lambda L}{d}
# Make the wavelength the subject
Multiply both sides by $d$:
: y_m\,d=m\lambda L
Divide both sides by $mL$:
: \lambda=\frac{y_m\,d}{mL}
# Put in the values
: \lambda=\frac{11.8e-3*0.25e-3}{5*1.0}
# Work out the top line
Numbers: $11.8*0.25=2.95$. Powers: $10^{-3}*10^{-3}=10^{-6}$.
: \lambda=\frac{2.95e-6}{5}
# Divide
: \lambda=0.59e-6\U{m}=5.9e-7\U{m}
# Change to nanometres
$1$ nm $=10^{-9}$ m, so:
: \lambda=590\U{nm}
check: Visible light is between 400 nm and 700 nm. 590 nm is yellow light, so the answer is possible.
tip: If your wavelength is not between about 400 and 700 nm in a visible-light question, look for a unit you forgot to change.
`);

  S('15-X-NP-2', R`
ask: A thin film of oil on water looks bright red when you look straight down at it. What is the thinnest the film could be?
given:
- Refractive index of the oil | n=1.45
- Wavelength (in air) | \lambda=650\U{nm}
- Phase change | \text{half a wave} | (at the top surface only)
find:
- Minimum thickness | t=\,?
idea: Light is reflected from the top and from the bottom of the film, and the two rays meet. The ray inside travels the thickness twice (down and up), so its extra optical path is $2nt$. One ray is also flipped by half a wave at the top surface, and that changes the usual rule: bright needs $2nt=\left(m+\frac12\right)\lambda$.
# Write the condition for a bright film
: 2nt=\left(m+\frac{1}{2}\right)\lambda
Here $m$ can be 0, 1, 2, 3 and so on.
# Choose m for the thinnest film
The thickness is smallest when $m$ is smallest, so $m=0$:
: 2nt=\frac{\lambda}{2}
# Make t the subject
Divide both sides by $2n$:
: t=\frac{\lambda}{4n}
# Put in the values
: t=\frac{650\U{nm}}{4*1.45}
# Work it out
: t=\frac{650\U{nm}}{5.8}=112\U{nm}
: t=1.12e-7\U{m}
check: The film is about 6 times thinner than the wavelength of the light. Thin-film colours only appear when the film is as thin as this.
tip: If you forget the half-wave flip you would write $2nt=\lambda$ and get 224 nm, which is double the right answer. For 224 nm this film would look **dark** in red light.
`);

  S('15-X-NP-3', R`
ask: X-rays shine on a crystal and reflect strongly at 7.2°. This is the first-order reflection. How far apart are the layers of atoms? At which angle will the second-order reflection appear?
given:
- Wavelength of the X-rays | \lambda=0.071\U{nm}=0.071e-9\U{m}
- Glancing angle for first order | \theta_1=7.2^\circ | with $n=1$
find:
- Spacing of the planes | d=\,?
- Angle for second order | \theta_2=\,?
idea: Bragg's equation, $2d\sin\theta=n\lambda$, tells us when the rays reflected from neighbouring layers of atoms add up. We use it twice: first to find $d$, then to find the new angle.
## Spacing of the planes
# Write Bragg's equation
: 2d\sin\theta=n\lambda
# Make d the subject
Divide both sides by $2\sin\theta$:
: d=\frac{n\lambda}{2\sin\theta}
# Put in the first-order values
: d=\frac{1*0.071e-9}{2*\sin7.2^\circ}
From the calculator (in **degree** mode) $\sin7.2^\circ=0.1253$:
: d=\frac{0.071e-9}{0.2506}=0.283e-9\U{m}
: d=2.83e-10\U{m}
## Angle for second order
# Use Bragg's equation again with n = 2
: \sin\theta_2=\frac{n\lambda}{2d}
: \sin\theta_2=\frac{2*0.071e-9}{2*0.283e-9}
# Work out the sine, then the angle
: \sin\theta_2=\frac{0.071}{0.283}=0.251
: \theta_2=\sin^{-1}(0.251)=14.5^\circ
check: Atoms in crystals are a few times $10^{-10}$ m apart, so $2.83e-10$ m is right (it is the spacing in common salt).
tip: The second-order angle is **not** exactly double the first ($14.4^\circ$). It is the **sine** that doubles, not the angle.
`);

  S('15-X-NP-4', R`
ask: Fringes are 1.5 mm apart in air. The whole experiment is put under water. What is the new fringe spacing?
given:
- Fringe spacing in air | \Delta y=1.5\U{mm}
- Wavelength in air | \lambda=600\U{nm}
- Refractive index of water | n=1.33
find:
- Fringe spacing in water | \Delta y'=\,?
idea: Light slows down in water, so its wavelength becomes shorter: $\lambda'=\frac{\lambda}{n}$. The fringe spacing $\frac{\lambda L}{d}$ depends on the wavelength, and $L$ and $d$ do not change.
# Find the wavelength in water
: \lambda'=\frac{\lambda}{n}
: \lambda'=\frac{600\U{nm}}{1.33}=451\U{nm}
# See what the fringe spacing depends on
: \Delta y=\frac{\lambda L}{d}
$L$ and $d$ are the same as before, so:
: \Delta y\propto\lambda
# Compare water with air
: \frac{\Delta y'}{\Delta y}=\frac{\lambda'}{\lambda}=\frac{1}{n}
# Make the new spacing the subject
: \Delta y'=\frac{\Delta y}{n}
# Put in the values
: \Delta y'=\frac{1.5\U{mm}}{1.33}=1.13\U{mm}
check: The wavelength got shorter, so the fringes must come closer together. 1.13 mm is less than 1.5 mm.
tip: The frequency (and so the colour) of the light does not change in water. Only the speed and the wavelength do.
`);
})();
