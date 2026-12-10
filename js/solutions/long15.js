/* Chapter 15 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('15-T-CQ-1', R`
idea: Huygens gave a simple drawing method. Imagine that every point on a wavefront sends out its own tiny ripple. After a short time, the line that just touches all the ripples is the new wavefront.
## Wavefront
**A wavefront is an imaginary surface joining all the points of a wave that have the same phase of vibration.** For example, the circle formed by one crest of a water ripple is a wavefront.
- A **point source** gives **spherical** wavefronts.
- Very far from the source, a small part of a large sphere looks flat, so the wavefronts are **plane**. Sunlight reaching the Earth has plane wavefronts.
- A line drawn perpendicular to the wavefront, in the direction of travel, is called a **ray**.
## Huygens' principle
The principle has two parts:
- Every point on a wavefront acts as a source of small **secondary wavelets**, which spread out in all directions with the speed of the wave.
- The new position of the wavefront after some time is the surface that **touches (is tangent to) all these secondary wavelets**. This surface is called the envelope.
Only the envelope in the **forward** direction is taken.
## (a) Plane wavefront
# Draw the given wavefront
Let the straight line AB be a plane wavefront at time $t=0$, moving to the right with speed $c$.
# Choose secondary sources
Take several points on AB. Each one starts sending out a wavelet at $t=0$.
# Find the radius of each wavelet
In time $t$ each wavelet travels a distance = speed × time:
: r=ct
Draw an arc of radius $ct$ around every chosen point.
# Draw the common tangent
The line A′B′ that touches all the arcs is the new wavefront. All the arcs have the same radius, so A′B′ is **parallel** to AB at a distance $ct$ ahead of it. A plane wavefront therefore stays plane.
## (b) Spherical wavefront
# Draw the given wavefront
Let S be a point source. At $t=0$ the wavefront is a sphere of radius $r$ with its centre at S. On paper we draw an arc of a circle.
# Draw the wavelets
Take several points on this arc and draw a wavelet of radius $ct$ around each one.
# Draw the envelope
The curve that touches all the wavelets on the outer side is an arc with the same centre S and a larger radius:
: r'=r+ct
So a spherical wavefront stays spherical and grows larger.
## Importance of the principle
- It gives the shape and position of a wavefront at any later time, if its position now is known.
- It explains the reflection and refraction of light.
- It explains why light spreads out after passing through a narrow slit.
tip: This question is marked mostly on the two diagrams. In each one show the old wavefront, 4 or 5 points on it, the wavelets with radius $ct$, the new wavefront and one ray.
`);

  E('15-T-CQ-2', R`
idea: Light from two very close slits overlaps on a screen. Where the two waves arrive in step we see a bright line, and where they arrive opposite we see a dark line. Simple geometry gives the positions of these lines and the gap between them.
## Purpose
Thomas Young performed this experiment in 1801. It gave clear proof that light behaves as a **wave**, because only waves can interfere.
## Experimental arrangement
- **Monochromatic light** (one wavelength $\lambda$) falls on a narrow single slit S.
- Light from S spreads out and falls on two narrow parallel slits $S_1$ and $S_2$, a very small distance $d$ apart.
- Both slits are lit by the same wavefront, so $S_1$ and $S_2$ act as two **coherent sources**: their phase difference stays constant.
- A screen is placed at a large distance $L$ from the slits. Bright and dark parallel bands, called **fringes**, appear on it.
Today a laser can be shone directly on the two slits, because laser light is already coherent.
## Path difference
# Choose a point on the screen
Let O be the centre of the screen, straight opposite the midpoint of the slits, and let P be a point at a height $y$ above O. The direction of P makes an angle $\theta$ with the central line.
# Compare the two paths
Light from $S_2$ travels farther to reach P than light from $S_1$. Since $L$ is much larger than $d$, the two rays are almost parallel, and from the small right-angled triangle at the slits:
: \text{path difference}=d\sin\theta
# Use the small angle
$\theta$ is very small, so $\sin\theta\approx\tan\theta$. From the large triangle $\tan\theta=\frac yL$:
: \text{path difference}=\frac{dy}{L}
## Bright fringes
The waves arrive in step and reinforce each other (constructive interference) when the path difference is a whole number of wavelengths:
: d\sin\theta=m\lambda
with $m=0, 1, 2, 3,\dots$ Put $\frac{dy_m}{L}$ in place of $d\sin\theta$ and solve for $y_m$:
: \frac{dy_m}{L}=m\lambda
:= y_m=\frac{m\lambda L}{d}
For $m=0$, $y=0$: the centre of the screen is always **bright**.
## Dark fringes
The waves arrive opposite to each other and cancel (destructive interference) when the path difference is an odd number of half wavelengths:
: d\sin\theta=\left(m+\frac12\right)\lambda
:= y_m=\left(m+\frac12\right)\frac{\lambda L}{d}
## Fringe spacing
**Fringe spacing $\Delta y$ is the distance between the centres of two neighbouring bright fringes (or two neighbouring dark fringes).**
# Take two neighbouring bright fringes
: y_{m+1}=\frac{(m+1)\lambda L}{d}
: y_m=\frac{m\lambda L}{d}
# Subtract
: \Delta y=y_{m+1}-y_m
: \Delta y=\frac{(m+1)\lambda L}{d}-\frac{m\lambda L}{d}
The $m$ terms cancel and only one $\frac{\lambda L}{d}$ is left:
:= \Delta y=\frac{\lambda L}{d}
Two neighbouring dark fringes give the same result.
## What the result tells us
- There is no $m$ in the formula, so all fringes are **equally spaced**.
- Longer wavelength gives wider fringes: red fringes are wider than blue ones.
- Moving the screen away (larger $L$) makes the fringes wider.
- Bringing the slits closer (smaller $d$) makes the fringes wider.
- With white light the central fringe is white and the others are coloured, because each colour has its own spacing.
- The experiment can be used to measure wavelength: $\lambda=\frac{d\,\Delta y}{L}$.
tip: Draw the slits, the screen, P, $\theta$, $d$, $L$, $y$ and the small triangle marked "path difference = d sin θ". State the approximation $\sin\theta\approx\tan\theta$.
`);

  E('15-T-CQ-3', R`
idea: A thin film reflects light twice: once from its top and once from its bottom. The two reflected waves meet and interfere. At each thickness some colours are strengthened and others are cancelled, so we see colours.
## What is a thin film
**A thin film is a transparent layer whose thickness is comparable with the wavelength of light.** Examples are a soap bubble, a film of oil on water, and the thin layer of air in a cracked glass plate.
## How interference takes place
# Two reflected beams are formed
When a beam of light falls on the film, part of it is reflected from the **top** surface. The rest enters the film, is reflected from the **bottom** surface, and comes out again at the top.
# The two beams are coherent
Both beams come from the same incident wave, so their phase difference is constant. They can produce a steady interference pattern.
# The second beam travels farther
The beam reflected from the bottom crosses the film twice. For light falling straight down on a film of thickness $t$ and refractive index $n$, the extra optical path is
: \text{extra path}=2nt
# One of the beams is turned upside down
When light is reflected from a **denser** medium, its phase changes by $\pi$ ($180^\circ$), which is the same as an extra half wavelength. For a soap film in air this happens at the top surface but not at the bottom surface.
## Conditions for bright and dark
The half wavelength from reflection changes the usual conditions over:
- **Bright** film (constructive interference):
: 2nt=\left(m+\frac12\right)\lambda
- **Dark** film (destructive interference):
: 2nt=m\lambda
Here $m=0, 1, 2,\dots$ So what we see depends on the thickness of the film, its refractive index, the wavelength (colour) of the light and the angle at which we look.
## Why colours are seen in white light
# White light is a mixture
It contains all wavelengths from violet (about 400 nm) to red (about 700 nm).
# Each thickness selects some colours
At a place of given thickness, only certain wavelengths satisfy the bright condition. Those colours are strengthened, while others are cancelled. So that place looks coloured, not white.
# Thickness is different at different places
A soap film is thinner at the top and thicker at the bottom, because the liquid drains down. An oil film also has an uneven thickness. Different places strengthen different colours, so we see beautiful bands of colour.
# The colours change when we move
When we look from a different angle, the path inside the film changes, so the colours seem to shift.
.
Just before a soap film bursts, its top becomes so thin that $2nt$ is almost zero. Only the half wavelength from reflection is left, so all colours cancel and that part looks **black**.
## Why a thick sheet shows no colours
In a thick glass sheet the path difference is thousands of wavelengths. So many wavelengths are strengthened at every point that they mix to give white again.
## Uses
Thin coatings on camera lenses and spectacles are made with just the right thickness to cancel reflected light, so more light passes through.
tip: Mention the phase change of $\pi$ on reflection from a denser medium. It explains why the bright and dark conditions are opposite to those in Young's experiment. Draw a film with the two reflected rays.
`);

  E('15-T-CQ-4', R`
idea: Atoms in a crystal are arranged in neat parallel layers, like the floors of a building. X-rays bounce off each layer. At certain angles all the bounced rays are in step and give a strong beam. The formula for those angles is Bragg's law.
## Why crystals are used
To see diffraction clearly, the gaps must be about the same size as the wavelength. X-rays have a very short wavelength, about $10^{-10}$ m. No man-made slit is that narrow. But the spacing between layers of atoms in a crystal is also about $10^{-10}$ m, so a crystal acts as a natural diffracting device for X-rays.
W.H. Bragg and his son W.L. Bragg used this idea, beginning around 1912 to 1914, to study crystals. They found that X-rays are reflected strongly from the atomic planes, as if the planes were mirrors, but only at certain angles.
## Setting up
- The atoms lie in parallel planes a distance $d$ apart (the **interplanar spacing**).
- X-rays of a single wavelength $\lambda$ fall on the crystal at a **glancing angle** $\theta$, measured from the plane and **not** from the normal.
- One ray is reflected at A on the first plane. Another ray is reflected at C on the second plane, directly below A, so $AC=d$.
## Derivation of Bragg's law
# Find the extra path of the lower ray
Draw perpendiculars AB and AD from A on the lower ray. The lower ray travels farther than the upper one by BC before reflection and CD after reflection:
: \text{path difference}=BC+CD
# Find BC
In the right-angled triangle ABC the angle at A is $\theta$ and $AC=d$:
: \sin\theta=\frac{BC}{AC}
: BC=d\sin\theta
# Find CD
Triangle ADC is the same as triangle ABC, so
: CD=d\sin\theta
# Add them
: \text{path difference}=d\sin\theta+d\sin\theta=2d\sin\theta
# Use the condition for a strong beam
The two reflected rays reinforce each other when the path difference is a whole number of wavelengths:
: \text{path difference}=n\lambda
# Compare the two expressions
:= 2d\sin\theta=n\lambda
.
Here $n=1, 2, 3,\dots$ is called the **order** of reflection. This is **Bragg's law** (Bragg's equation). At other angles the rays from different planes are out of step and cancel, so no strong beam is seen.
## Uses
- **Spacing of atoms:** if $\lambda$ is known and $\theta$ is measured, the distance between the planes is $d=\frac{n\lambda}{2\sin\theta}$.
- **Wavelength of X-rays:** if $d$ is known, $\lambda=\frac{2d\sin\theta}{n}$.
- **Structure of crystals:** the pattern of strong beams shows how the atoms are arranged in a solid.
- **Biology and medicine:** X-ray diffraction helped to find the double helix structure of DNA and the structure of haemoglobin, the oxygen carrier in blood.
tip: Mark $\theta$ between the ray and the **plane**, and show BC and CD clearly. The factor 2 comes from these two equal parts, so both must appear in the proof.
`);

  E('15-T-CQ-5', R`
idea: When two waves meet, they can help each other or cancel each other. With light this gives bright and dark bands, but only if the two sources stay perfectly in step all the time. Such sources are called coherent.
## Interference of light
**When two coherent light waves overlap, they reinforce each other at some points and cancel each other at other points. This is called interference of light.**
It is based on the **principle of superposition**: where two waves meet, the resultant displacement is the sum of their separate displacements. No energy is destroyed. It is only moved from the dark places to the bright places.
## Constructive interference
The crest of one wave falls on the crest of the other, so they add up and we see a **bright** band. The path difference is a whole number of wavelengths:
: \text{path difference}=m\lambda
where $m=0, 1, 2, 3,\dots$
## Destructive interference
The crest of one wave falls on the trough of the other, so they cancel and we see a **dark** band. The path difference is an odd number of half wavelengths:
: \text{path difference}=\left(m+\frac12\right)\lambda
## Conditions for a sustained pattern
"Sustained" means that the bright and dark bands stay in fixed places long enough to be seen.
- **The sources must be coherent.** Their phase difference must stay constant. If it keeps changing, the bands keep moving and the eye sees only uniform light.
- **The light should be monochromatic** (one wavelength). With many wavelengths, the patterns of different colours overlap and become blurred.
- **The waves must be of the same type** and travel in nearly the same direction, so that they overlap.
- **The amplitudes should be nearly equal.** Then cancellation is complete and the dark bands are really dark.
- **The sources must be narrow and close together,** so that the fringes are wide enough to see.
## Coherent sources
**Two sources are coherent if they emit waves of the same frequency with a constant phase difference.**
**Two separate lamps are never coherent.** In a lamp, light is emitted by billions of atoms in short random bursts. The phase changes about $10^8$ times every second, so the phase difference between two lamps is never constant.
## How coherent sources are obtained
The trick is to take light from **one** source and divide it into two parts. If the phase of the source changes, it changes in both parts together, so the phase **difference** stays constant.
- **Division of wavefront:** one wavefront falls on two narrow slits, and each slit acts as a new source. This is used in Young's double slit experiment.
- **Division of amplitude:** a beam is partly reflected and partly transmitted, and the two parts are brought together again. This happens in a thin film such as a soap bubble.
- **Laser:** all parts of a laser beam are in phase, so a laser beam falling on two slits gives two coherent sources directly.
tip: There are four parts in this question: definition, conditions, meaning of coherent, and how to obtain them. Give each part its own heading so the examiner can find it.
`);
})();
