/* Chapter 20 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('20-NP-1', R`
ask: An electron inside an atom falls from a higher energy level to a lower one. The energy it loses comes out as one photon of light. What is the wavelength of that light?
given:
- Energy of the first (higher) level | E_1=-3.5e-19\U{J}
- Energy of the second (lower) level | E_2=-1.20e-18\U{J}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Wavelength of the light | \lambda=\,?
idea: Energy of the photon = energy of the first level − energy of the second level. Then $E=\frac{hc}{\lambda}$ gives the wavelength.
# Write both energies with the same power of ten
This makes them easy to subtract:
: E_2=-1.20e-18=-12.0e-19\U{J}
# Find the energy of the photon
: \Delta E=E_1-E_2
: \Delta E=-3.5e-19-(-12.0e-19)
Minus a minus is a plus: $-3.5+12.0=8.5$.
: \Delta E=8.5e-19\U{J}
# Write the photon formula
: \Delta E=\frac{hc}{\lambda}
# Make the wavelength the subject
$\Delta E$ and $\lambda$ change places:
: \lambda=\frac{hc}{\Delta E}
# Put in the values
: \lambda=\frac{6.63e-34*3e8}{8.5e-19}
# Work out the top line, then divide
Top: $6.63*3=19.89$ and $10^{-34}*10^{8}=10^{-26}$.
: \lambda=\frac{19.89e-26}{8.5e-19}
Numbers: $19.89\div8.5=2.34$. Powers: $10^{-26}\div10^{-19}=10^{-7}$.
: \lambda=2.34e-7\U{m}
# Change to nanometres
: \lambda=234\U{nm}
check: $-3.5e-19$ is **higher** than $-12e-19$ (less negative), so the electron falls and light is given out. 234 nm is ultraviolet.
tip: Be careful with the signs. Adding the two sizes ($3.5+12=15.5$) is the usual mistake.
`);

  S('20-NP-2', R`
ask: In an X-ray tube, electrons are speeded up by 3000 V and then crash into a metal target, where they give out X-rays. What is the shortest wavelength these X-rays can have?
given:
- Accelerating voltage | V=3000\U{V}
- Charge of an electron | e=1.6e-19\U{C}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Minimum wavelength | \lambda_{min}=\,?
idea: Each electron arrives with kinetic energy $eV$. The strongest possible photon is made when one electron loses **all** of this energy at once. Most energy means shortest wavelength: $eV=\frac{hc}{\lambda_{min}}$.
# Find the energy of one electron
: K.E.=eV
: K.E.=1.6e-19*3000
: K.E.=4800e-19=4.8e-16\U{J}
# Give all of it to one photon
: eV=\frac{hc}{\lambda_{min}}
# Make the wavelength the subject
: \lambda_{min}=\frac{hc}{eV}
# Put in the values
: \lambda_{min}=\frac{6.63e-34*3e8}{4.8e-16}
# Work out the top line, then divide
Top: $19.89e-26$. Numbers: $19.89\div4.8=4.14$. Powers: $10^{-26}\div10^{-16}=10^{-10}$.
: \lambda_{min}=4.14e-10\U{m}
check: X-ray wavelengths are about the size of an atom ($10^{-10}$ m), so this is right.
tip: Higher voltage gives a **shorter** wavelength. The metal of the target does not matter for this minimum.
`);

  S('20-NP-3', R`
ask: When an electron in a copper atom drops between two inner levels, the atom gives out an X-ray of known wavelength. How far apart are the two levels in energy?
given:
- Wavelength of the X-ray | \lambda=1.377e-10\U{m}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Energy difference | \Delta E=\,? | (in keV)
idea: The photon carries away exactly the energy difference between the two levels. So find the energy of the photon: $\Delta E=\frac{hc}{\lambda}$.
# Write the formula
: \Delta E=hf=\frac{hc}{\lambda}
# Put in the values
: \Delta E=\frac{6.63e-34*3e8}{1.377e-10}
# Work out the top line
: 6.63e-34*3e8=19.89e-26
# Divide
Numbers: $19.89\div1.377=14.44$. Powers: $10^{-26}\div10^{-10}=10^{-16}$.
: \Delta E=14.44e-16=1.444e-15\U{J}
# Change joules to electron volts
Divide by $1.6e-19$:
: \Delta E=\frac{1.444e-15}{1.6e-19}\U{eV}=9025\U{eV}
# Change to keV
Divide by 1000:
: \Delta E=9.03\U{keV}
check: Jumps of outer electrons give only a few eV (visible light). Inner electrons are held by the nucleus much more strongly, so thousands of eV is expected.
tip: The prefix is a small k: **k**eV. The K in "K-alpha" is the name of the innermost shell.
`);

  S('20-NP-4', R`
ask: Electrons speeded up by 40 kV hit a tungsten target. As they brake they give out X-rays ("bremsstrahlung" is German for braking radiation). Find the shortest wavelength.
given:
- Accelerating voltage | V=40\U{kV}=40000\U{V}
- Charge of an electron | e=1.6e-19\U{C}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Shortest wavelength | \lambda_{min}=\,?
idea: The same idea as 20.2. The shortest wavelength is made when an electron stops in a single hit and all of its energy $eV$ becomes one photon.
# Find the energy of one electron
: K.E.=eV
: K.E.=1.6e-19*40000
Numbers: $1.6*4=6.4$. Powers: $10^{-19}*10^{4}=10^{-15}$.
: K.E.=6.4e-15\U{J}
# Put it equal to the photon energy
: eV=\frac{hc}{\lambda_{min}}
# Make the wavelength the subject
: \lambda_{min}=\frac{hc}{eV}
# Put in the values
: \lambda_{min}=\frac{6.63e-34*3e8}{6.4e-15}
# Work out the top line, then divide
Top: $19.89e-26$. Numbers: $19.89\div6.4=3.11$. Powers: $10^{-26}\div10^{-15}=10^{-11}$.
: \lambda_{min}=3.11e-11\U{m}
# Write it like the book
: \lambda_{min}=0.31e-10\U{m}
check: Compare with 20.2: the voltage is $40000\div3000=13.3$ times bigger, so the wavelength should be 13.3 times smaller: $4.14\div13.3=0.31$. Correct.
tip: The word "tungsten" is extra information. Only the voltage decides the shortest wavelength.
`);

  S('20-X-NP-1', R`
ask: An ultrasound pulse goes into the eye, bounces off the back and returns after 30 µs. How long is the eye?
given:
- Total time (going and coming back) | t=30\U{µs}=30e-6\U{s}
- Speed of sound in the eye | v=1500\U{m s^-1}
find:
- Length of the eye | d=\,?
idea: Distance = speed × time. But the pulse covers the length **twice**, going in and coming back. So the length is half of the total distance.
# Write the total distance
: \text{Total distance}=v\,t
# The total distance is twice the length
: 2d=v\,t
# Make d the subject
Divide both sides by 2:
: d=\frac{v\,t}{2}
# Put in the values
: d=\frac{1500*30e-6}{2}
# Work out the top line
$1500*30=45000$:
: 1500*30e-6=45000e-6=0.045
# Divide by 2
: d=\frac{0.045}{2}=0.0225\U{m}
# Change to centimetres
: d=2.25\U{cm}
check: A human eye is about 2.4 cm from front to back, so this is a realistic value.
tip: Forgetting to divide by 2 is the most common mistake in every echo question.
`);

  S('20-X-NP-2', R`
ask: Find the wavelength of 5 MHz ultrasound inside the body. Then explain why higher frequencies are chosen for parts close to the skin.
given:
- Frequency | f=5\U{MHz}=5e6\U{Hz}
- Speed in soft tissue | v=1540\U{m s^-1}
find:
- Wavelength | \lambda=\,?
- Reason for using high frequencies near the surface
idea: For every wave, speed = frequency × wavelength.
# Write the wave equation
: v=f\,\lambda
# Make the wavelength the subject
Divide both sides by $f$:
: \lambda=\frac{v}{f}
# Put in the values
: \lambda=\frac{1540}{5e6}
# Divide
$1540\div5=308$, and one over $10^6$ is $10^{-6}$:
: \lambda=308e-6=3.08e-4\U{m}
# Change to millimetres
: \lambda=0.31\U{mm}
# Why is a high frequency good?
A wave cannot show details smaller than about its own wavelength. Higher frequency means shorter wavelength, so the picture is **sharper**.
# Why only near the surface?
High-frequency ultrasound is absorbed more quickly by the body, so it fades before it can go deep. It works well for shallow parts. For deep organs a lower frequency is used.
check: 0.31 mm is small enough to show structures of about a millimetre, which is what doctors need.
tip: M (mega) is $10^6$ and m (milli) is $10^{-3}$. The size of the letter matters.
`);

  S('20-X-NP-3', R`
ask: An X-ray tube works at 25 kV. What are the greatest energy and the greatest frequency of its X-rays?
given:
- Tube voltage | V=25\U{kV}=25e3\U{V}
- Charge of an electron | e=1.6e-19\U{C}
- Planck's constant | h=6.63e-34\U{J s}
find:
- (a) Maximum photon energy | E_{max}=\,?
- (b) Maximum frequency | f_{max}=\,?
idea: A photon can have at most the whole energy of one electron, which is $eV$. Then $E=hf$ gives the frequency.
## (a) Maximum energy
# Write the formula
: E_{max}=eV
# Put in the values
: E_{max}=1.6e-19*25e3
Numbers: $1.6*25=40$. Powers: $10^{-19}*10^{3}=10^{-16}$.
: E_{max}=40e-16=4.0e-15\U{J}
# Give it in keV
One electron going through 25 000 V gains 25 000 eV by definition:
: E_{max}=25\U{keV}
## (b) Maximum frequency
# Write the photon formula
: E_{max}=h\,f_{max}
Divide both sides by $h$:
: f_{max}=\frac{E_{max}}{h}
# Put in the values
: f_{max}=\frac{4.0e-15}{6.63e-34}
Numbers: $4.0\div6.63=0.603$. Powers: $10^{-15}\div10^{-34}=10^{19}$.
: f_{max}=0.603e19=6.03e18\U{Hz}
check: Visible light is near $5e14$ Hz. X-rays are about ten thousand times higher, so $6e18$ Hz is right.
tip: A quick rule: the number of kV of the tube is also the number of keV of the strongest photon.
`);

  S('20-X-NP-4', R`
ask: Every 1.5 cm of muscle stops half of an X-ray beam. How much of the beam gets through 6 cm?
given:
- Thickness that halves the beam | x_{1/2}=1.5\U{cm}
- Total thickness | x=6\U{cm}
find:
- Fraction that gets through | \frac{I}{I_0}=\,?
idea: This works like half-life, but with thickness in place of time. Count how many halving layers there are, then halve that many times.
# Count the halving layers
: n=\frac{x}{x_{1/2}}
: n=\frac{6}{1.5}=4
# See what each layer does
After layer 1 one half is left, after layer 2 one quarter, after layer 3 one eighth, after layer 4 one sixteenth.
# Write it as a formula
: \frac{I}{I_0}=\left(\frac{1}{2}\right)^{n}
# Put in the value
: \frac{I}{I_0}=\left(\frac{1}{2}\right)^{4}=\frac{1}{16}
# Change to a percentage
: \frac{1}{16}=0.0625=6.25\U{%}
check: Most of the beam (about 94%) is stopped. This is why thick parts of the body look lighter on an X-ray film.
tip: Four layers do **not** stop $4*50\%=200\%$. Each layer stops half of what **reaches it**.
`);
})();
