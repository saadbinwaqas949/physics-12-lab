/* Chapter 18 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('18-CQ-1', R`
idea: Light can knock electrons out of a metal, but only if its frequency is high enough. Making dim blue light works; very bright red light does not. Einstein explained this by saying that light comes in packets (photons), and one photon gives all its energy to one electron.
## Photoelectric effect
**The emission of electrons from a metal surface when light of suitable frequency falls on it is called the photoelectric effect.** The emitted electrons are called **photoelectrons**.
## Experimental arrangement
- An evacuated glass tube contains two electrodes. There is no air, so the electrons can travel freely.
- The metal plate that receives the light is the **cathode** (joined to the negative terminal). The other electrode is the **anode** or collector (joined to the positive terminal).
- A battery with a variable resistor lets us change the voltage $V$ between the electrodes. It can also be reversed.
- A voltmeter measures $V$ and a microammeter measures the small current.
## Working
When monochromatic light falls on the cathode, electrons come out and are attracted by the anode. A current flows, called the **photoelectric current**. It stops when the light is cut off, so it is caused by the light.
## Maximum kinetic energy and stopping potential
Now reverse the battery, so that the collector becomes negative and repels the electrons. As this voltage is increased, fewer electrons get across. At a certain voltage $V_0$ even the fastest ones are stopped and the current becomes zero.
**The negative potential of the collector at which the photoelectric current becomes zero is called the stopping potential $V_0$.**
The work done against this voltage equals the greatest K.E. of the electrons:
: \frac12mv_{max}^2=eV_0
## Experimental results
- **Threshold frequency:** for each metal there is a minimum frequency $f_0$. Below it no electrons come out, however bright the light is.
- **Frequency:** the maximum K.E. of the electrons increases with the frequency of light. It does **not** depend on the brightness (intensity).
- **Intensity:** the number of electrons per second, and so the current, is proportional to the intensity.
- **No delay:** electrons come out at the same instant the light falls, even if it is very weak.
## Why the wave theory failed
According to the wave theory, brighter light carries more energy, so it should give faster electrons, and light of any frequency should work if we wait long enough. Both predictions are wrong.
## Einstein's explanation
# Light is made of photons
Light of frequency $f$ consists of tiny packets of energy called photons. The energy of each photon is
: E=hf
where $h=6.63\times10^{-34}$ J s is Planck's constant.
# One photon is absorbed by one electron
The electron takes the whole energy of the photon or nothing at all. It cannot collect energy from several photons.
# The energy is used in two parts
Some energy is needed to free the electron from the metal. **The minimum energy needed to remove an electron from a metal surface is called the work function $\phi$.** The rest becomes the K.E. of the electron:
: \text{photon energy}=\text{work function}+\text{maximum K.E.}
:= hf=\phi+\frac12mv_{max}^2
.
This is **Einstein's photoelectric equation**.
## Equation in terms of threshold frequency
# Use the limiting case
At the threshold frequency the photon has just enough energy to free the electron, so K.E. is zero:
: hf_0=\phi
# Put it into the equation
: \frac12mv_{max}^2=hf-hf_0
: \frac12mv_{max}^2=h(f-f_0)
.
A graph of maximum K.E. against frequency is a straight line. Its slope is $h$, and it cuts the frequency axis at $f_0$.
## How the equation explains the results
- **Below $f_0$** the photon energy $hf$ is less than $\phi$, so no electron can escape.
- **Higher frequency** means a more energetic photon, so a larger K.E. Intensity is not in the equation, so it has no effect on K.E.
- **Higher intensity** means more photons per second, so more electrons and more current.
- **No delay,** because the energy is delivered in one single hit.
So the photoelectric effect proves the **particle nature of light**. Einstein received the 1921 Nobel Prize for this explanation.
tip: Divide the answer into definition, apparatus (with diagram), results, Einstein's equation and the explanation of the results. Draw the graph of K.E. against $f$ as well.
`);

  E('18-CQ-2', R`
idea: Light was known to be a wave, yet it also behaves like particles. De Broglie asked the opposite question: can particles behave like waves? The answer is yes. The wave of a cricket ball is far too small to notice, but the wave of an electron can be measured.
## de Broglie's hypothesis
In 1924 the French physicist Louis de Broglie suggested that, just as light has a double nature, **material particles should also have wave properties**. The wave that goes with a moving particle is called a **matter wave** or de Broglie wave.
## de Broglie wavelength
# Start with the photon
The momentum of a photon of wavelength $\lambda$ is
: p=\frac h\lambda
# Apply the same relation to a particle
A particle of mass $m$ moving with speed $v$ has momentum $p=mv$. De Broglie used the same relation:
: mv=\frac h\lambda
# Solve for the wavelength
:= \lambda=\frac hp=\frac{h}{mv}
.
The wavelength is small for a heavy or fast particle and large for a light or slow one.
## Wavelength of a large object
A bullet of mass 20 g moves at 330 m s$^{-1}$:
: \lambda=\frac{6.63e-34}{20e-3*330}
: \lambda=1.0e-34\U{m}
This is billions of times smaller than a nucleus. There is no way to detect it, so a bullet never shows wave behaviour.
## Wavelength of an electron
An electron moves at $1\times10^6$ m s$^{-1}$:
: \lambda=\frac{6.63e-34}{9.11e-31*1e6}
: \lambda=7.3e-10\U{m}
This is about the spacing of atoms in a crystal, and similar to the wavelength of X-rays. So it can be measured with a crystal.
## Experimental proof
- **Davisson and Germer** fired electrons at a nickel crystal. The electrons came off strongly at certain angles only, just like X-rays.
- **G.P. Thomson** passed electrons through a thin metal foil and obtained bright and dark rings.
Diffraction is a property of waves. The measured wavelength agreed with $\frac{h}{mv}$, so de Broglie was right. He received the Nobel Prize in 1929.
## Wave–particle duality
**Matter and radiation both have a dual nature: they behave as waves in some experiments and as particles in others. This is called wave–particle duality.**
## Light as a wave and as a particle
- **Wave nature:** interference and diffraction can be explained only if light is a wave.
- **Particle nature:** the photoelectric effect and the Compton effect can be explained only if light consists of photons.
## Electrons as particles and as waves
- **Particle nature:** J.J. Thomson measured the charge to mass ratio of the electron. It has a definite mass and charge and leaves a track.
- **Wave nature:** electrons are diffracted by crystals.
## How the two natures fit together
- Niels Bohr's **principle of complementarity** says that both natures are needed for a complete description, but **one experiment shows only one of them at a time**.
- The two natures are joined by Planck's constant. In $E=hf$ and $p=\frac h\lambda$, the left sides ($E$ and $p$) belong to a particle, and the right sides ($f$ and $\lambda$) belong to a wave.
- Wave behaviour is noticeable when the wavelength is comparable with the size of the obstacle or slit. Otherwise the particle behaviour is seen.
tip: The question has two halves. Spend the first on $\lambda=\frac{h}{mv}$ with one large and one small example, and the second on duality with two proofs for each nature.
`);

  E('18-CQ-5', R`
idea: To see an electron you must hit it with light, and the hit itself knocks the electron away. So if you find out where it is, you spoil the knowledge of how it was moving. This limit comes from nature and not from bad instruments.
## Statement
**The position and the momentum of a particle cannot both be measured at the same time with perfect accuracy.** Werner Heisenberg gave this principle in 1927.
In mathematical form: the product of the uncertainty $\Delta x$ in position and the uncertainty $\Delta p$ in momentum, at the same instant, is approximately equal to Planck's constant.
:= \Delta x\,\Delta p\approx h
"Uncertainty" means the range within which the true value lies.
## Explanation
Suppose we want to find an electron with light of wavelength $\lambda$. At least one photon must hit the electron and reach our eye or instrument.
# Uncertainty in position
Light is a wave, so it cannot show any detail smaller than about one wavelength:
: \Delta x\approx\lambda
# Uncertainty in momentum
The photon has momentum $\frac h\lambda$. When it hits the electron, it can give it any part of this momentum, up to all of it. We cannot know how much:
: \Delta p\approx\frac h\lambda
# Multiply the two
: \Delta x\,\Delta p\approx\lambda\times\frac h\lambda
The wavelength cancels:
: \Delta x\,\Delta p\approx h
.
## The choice we face
- **Short wavelength:** the position is found accurately, but the photon has a large momentum and kicks the electron hard. $\Delta p$ becomes large.
- **Long wavelength:** the kick is gentle, so the momentum is known better, but the position becomes blurred. $\Delta x$ becomes large.
If one uncertainty is made smaller, the other always becomes larger.
## Energy and time form
There is a second form of the principle. If a particle stays in a state for a time $\Delta t$, its energy is uncertain by $\Delta E$:
:= \Delta E\,\Delta t\approx h
A state that lasts a very short time does not have an exact energy.
**The smallest possible value:** Heisenberg's more careful calculation in your textbook gives $\Delta x\,\Delta p\ge\hbar$, where $\hbar=\frac{h}{2\pi}=1.05\times10^{-34}$ J s. (Modern books give the exact limit as half of this, $\frac{h}{4\pi}$.) All these forms carry the same idea.
## Not a fault of the instrument
Even a perfect instrument could not beat this limit. It comes from the wave–particle nature of matter and light.
## Why we do not notice it in daily life
$h$ is extremely small. Light falling on a tennis ball does not change its path at all, because the momentum of photons is nothing compared with that of the ball. For an electron, one single photon changes the motion completely.
## Significance in particle physics
- **No electron inside the nucleus.** If an electron were inside a nucleus, $\Delta x$ would be about $10^{-14}$ m. Then
: \Delta p\approx\frac{6.63e-34}{1e-14}=6.63e-20\U{N s}
- An electron with so much momentum would have an energy far larger than any electron found in an atom. So electrons cannot exist inside the nucleus.
- **No exact orbits.** We cannot say that an electron moves along a fixed circle. We can only speak of the **probability** of finding it at a place, and so we use the idea of an electron cloud.
- **Size of atoms.** If an electron were squeezed very close to the nucleus, its momentum and energy would become very large. This keeps atoms from collapsing.
- **Short-lived particles.** Some particles live for such a short time that their energy, and so their mass, is not sharp. This follows from $\Delta E\,\Delta t\approx h$.
- **Measurement itself has a limit.** In the world of atoms, the act of measuring changes the thing being measured.
tip: Write the statement in words **and** as a formula, then explain it with the photon hitting the electron. The proof that electrons cannot be inside the nucleus is the best example for "significance".
`);

  E('18-T-CQ-1', R`
idea: Compton fired X-rays at graphite and found that some of them came out with a longer wavelength. He explained it like a billiard ball collision: the X-ray photon hits an electron, gives it some energy and bounces off with less. Waves cannot do this, but particles can.
## Compton effect
**The increase in the wavelength of X-rays when they are scattered by loosely bound electrons is called the Compton effect.** It was discovered by Arthur Holly Compton in 1923.
## Experiment
# Produce the beam
A narrow beam of X-rays of a single wavelength $\lambda$ is made to fall on a graphite target.
# Scattering
The electrons in graphite are loosely bound, so to the energetic X-rays they look like free electrons at rest. The X-rays are scattered in all directions.
# Measure the wavelength
A detector that can turn around the target measures the wavelength of X-rays scattered at different angles $\theta$ from the original direction.
## Observations
- The scattered beam contains X-rays of the original wavelength $\lambda$ and also X-rays of a **longer** wavelength $\lambda'$.
- The change $\Delta\lambda=\lambda'-\lambda$, called the **Compton shift**, becomes larger as the angle $\theta$ increases.
- The shift does not depend on the original wavelength or on the target material.
## Why the wave theory failed
According to the wave theory, the X-ray wave makes the electrons vibrate at its own frequency, and they should give out waves of the **same** frequency. So the wavelength should not change at all. But it does.
## Compton's explanation
Compton treated the X-rays as a stream of photons. Each photon has
: E=\frac{hc}{\lambda}
: p=\frac h\lambda
The photon collides with a stationary electron, just as one ball hits another. The collision is elastic, so both energy and momentum are conserved.
# Conservation of energy
The photon gives some energy to the electron and leaves with less. If $m_0$ is the rest mass of the electron and $m$ its mass when it is moving:
: \frac{hc}{\lambda}-\frac{hc}{\lambda'}=(m-m_0)c^2
The right side is the K.E. given to the electron.
# Conservation of momentum along the original direction
The photon goes off at angle $\theta$ and the electron at angle $\varphi$:
: \frac h\lambda=\frac{h}{\lambda'}\cos\theta+mv\cos\varphi
# Conservation of momentum at right angles
There was no momentum in this direction at first:
: 0=\frac{h}{\lambda'}\sin\theta-mv\sin\varphi
# Solve the three equations
Removing $v$ and $\varphi$ from these equations gives
:= \Delta\lambda=\lambda'-\lambda=\frac{h}{m_0c}(1-\cos\theta)
## Compton wavelength
The quantity $\frac{h}{m_0c}$ is called the **Compton wavelength** of the electron:
: \frac{h}{m_0c}=\frac{6.63e-34}{9.11e-31*3e8}=2.43e-12\U{m}
- $\theta=0^\circ$: $\cos\theta=1$, so $\Delta\lambda=0$. A photon that is not turned loses nothing.
- $\theta=90^\circ$: $\cos\theta=0$, so $\Delta\lambda=2.43$ pm.
- $\theta=180^\circ$: $\cos\theta=-1$, so $\Delta\lambda=4.86$ pm. This is the **maximum** shift, when the photon bounces straight back.
## How it shows that photons carry momentum
- The formula was obtained by giving the photon a momentum $p=\frac h\lambda$ and using conservation of momentum.
- The measured wavelengths agree exactly with this formula.
- The electron is seen to recoil, so it must have received momentum from the photon.
Therefore a photon carries momentum $\frac h\lambda$ and behaves like a **particle** in a collision. Compton was awarded the Nobel Prize in 1927.
## Why it is not seen with visible light
The shift is only about 0.002 nm. For visible light of 500 nm this is far too small to notice. For X-rays of about 0.1 nm it is a few percent and easy to measure.
tip: Draw the collision: photon coming in, electron at rest, photon leaving at $\theta$ and electron at $\varphi$. Write both conservation laws, then the shift formula with its three special cases.
`);

  E('18-T-CQ-2', R`
idea: De Broglie said that moving particles have waves. If that is true, electrons should show diffraction, which only waves can do. Davisson and Germer bounced electrons off a crystal and found exactly the diffraction he had predicted.
## de Broglie's hypothesis
**Every moving particle has a wave associated with it. Its wavelength is equal to Planck's constant divided by the momentum of the particle.**
:= \lambda=\frac hp=\frac{h}{mv}
These waves are called matter waves. The wavelength is large enough to measure only for very light particles such as electrons.
## Why a crystal is needed
The wavelength of a typical electron beam is about $10^{-10}$ m. Waves are diffracted clearly only by gaps of about their own size. The spacing of atoms in a crystal is also about $10^{-10}$ m, so a crystal is the right tool.
## Davisson and Germer experiment
**Apparatus:**
- an **electron gun**: a heated filament gives electrons, and a voltage $V$ accelerates them;
- a **nickel crystal** that scatters the beam;
- a **detector** that moves along a circular scale and measures the number of electrons at each angle;
- everything is in a vacuum.
**Observation:** the electrons were not scattered equally in all directions. With $V=54$ V there was a strong maximum at one particular angle. This is just what happens when X-rays are diffracted by a crystal.
## Wavelength predicted by de Broglie
# Find the momentum from the voltage
The K.E. gained by an electron is equal to the work done by the voltage:
: \frac12mv^2=eV
Multiply both sides by $2m$:
: m^2v^2=2meV
: mv=\sqrt{2meV}
# Put it into the de Broglie equation
:= \lambda=\frac{h}{\sqrt{2meV}}
# Put in the values for 54 V
First the quantity under the root:
: eV=1.6e-19*54=8.64e-18\U{J}
: 2meV=2*9.11e-31*8.64e-18
: 2meV=1.57e-47
Its square root is $\sqrt{1.57*10^{-47}}=3.97*10^{-24}$, so
: \lambda=\frac{6.63e-34}{3.97e-24}=1.67e-10\U{m}
## Wavelength measured in the experiment
# Use Bragg's law
For nickel the spacing between the reflecting planes is $d=0.91\times10^{-10}$ m. The maximum was at a glancing angle of $65^\circ$, and it was of the first order ($m=1$):
: 2d\sin\theta=m\lambda
# Put in the values
: \lambda=2*0.91e-10*\sin 65^\circ
: \lambda=1.65e-10\U{m}
.
The predicted value ($1.67\times10^{-10}$ m) and the measured value ($1.65\times10^{-10}$ m) agree very closely. So electrons really do behave as waves with $\lambda=\frac{h}{mv}$.
## G.P. Thomson's experiment
G.P. Thomson passed a beam of fast electrons through a very thin metal foil onto a photographic plate. He obtained a pattern of bright and dark **rings**, the same as the pattern X-rays give with the same foil. Diffraction has since been observed with neutrons and whole atoms too.
## Conclusion
Particles have a wave nature. De Broglie received the Nobel Prize in 1929, and Davisson and G.P. Thomson shared it in 1937.
tip: Show **both** wavelengths, the predicted one and the measured one, and say that they agree. That comparison is the verification the question asks for. Draw the electron gun, crystal and detector.
`);

  E('18-T-CQ-3', R`
idea: Energy of light does not flow like water from a tap. It comes in separate drops. Each drop is a photon with energy hf. Although a photon has no rest mass, it still carries momentum, and that is why light can push things.
## Background
A hot body gives out radiation. The old (classical) theory treated the energy as a continuous flow, and it could not explain how the brightness of the radiation depends on wavelength. In 1900 Max Planck solved the problem with a completely new idea.
## Planck's quantum theory
- Energy is radiated or absorbed in small separate packets called **quanta** (one packet is a quantum), and **not continuously**.
- The energy of each quantum is proportional to the frequency of the radiation:
:= E=hf
- Here $h=6.63\times10^{-34}$ J s is **Planck's constant**.
- A body can give out or take in only a **whole number** of quanta: $hf, 2hf, 3hf$ and so on, but never half a quantum.
Planck received the Nobel Prize in 1918. We do not notice these steps in daily life because $h$ is so small: a 100 W lamp gives out more than $10^{20}$ photons every second, so its light looks continuous.
## The photon
Planck thought that the packets were a property of the atoms that give out the radiation. In 1905 Einstein went further and said that the packets are a property of **light itself**.
**A photon is a tiny packet (quantum) of electromagnetic energy.**
Properties of a photon:
- Its energy is $E=hf=\frac{hc}{\lambda}$.
- It always travels at the speed of light $c$ in vacuum.
- Its rest mass is zero and it has no charge.
- It has momentum.
- It can be absorbed only as a whole.
## Momentum of a photon
# Use Einstein's mass–energy relation
: E=mc^2
Write $c^2$ as $c\times c$:
: E=(mc)\,c
# Recognise the momentum
Momentum is mass × velocity. For a photon moving at speed $c$ the momentum is $p=mc$:
: E=pc
# Use the energy of the photon
We also know that $E=hf$, so
: pc=hf
Divide by $c$:
: p=\frac{hf}{c}
# Write it in terms of wavelength
Since $c=f\lambda$, we have $\frac fc=\frac1\lambda$:
:= p=\frac h\lambda
.
Short wavelength light, such as X-rays and gamma rays, has a large momentum. Radio waves have a very small momentum.
## What this means
Because a photon has momentum, light pushes on any surface it hits. This is called **radiation pressure**.
- The tail of a comet points away from the Sun, partly because of the push of sunlight.
- A spacecraft with a large thin mirror (a solar sail) can be pushed along by sunlight.
- In the Compton effect a photon gives part of its momentum to an electron.
## Example
Photon of green light, $\lambda=500$ nm:
: E=\frac{6.63e-34*3e8}{500e-9}=3.98e-19\U{J}
: p=\frac{6.63e-34}{500e-9}=1.33e-27\U{N s}
Both values are very small, which is why single photons are not noticed.
tip: State Planck's theory in points, define the photon, then derive the momentum in four short steps. Do not write that the photon has zero mass without the word **rest**.
`);
})();
