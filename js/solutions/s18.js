/* Chapter 18 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('18-NP-1', R`
ask: Light comes in tiny packets called photons. One photon has a wavelength of 350 nm. How much energy does it carry? Give the answer in joules and in electron volts.
given:
- Wavelength | \lambda=350\U{nm}=350e-9\U{m}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Energy of the photon | E=\,? | (in J and in eV)
idea: The energy of a photon is $E=hf$. We are given the wavelength, not the frequency. For light $f=\frac c\lambda$, so the formula becomes $E=\frac{hc}{\lambda}$.
# Write the energy of a photon
: E=hf
# Replace the frequency by the wavelength
From $c=f\lambda$ we get $f=\frac c\lambda$:
: E=\frac{hc}{\lambda}
# Put in the values
: E=\frac{6.63e-34*3e8}{350e-9}
# Work out the top line
Numbers: $6.63*3=19.89$. Powers: $10^{-34}*10^{8}=10^{-26}$.
: 6.63e-34*3e8=19.89e-26=1.989e-25
This value of $hc$ is used in nearly every question of this chapter.
# Divide by the wavelength
Numbers: $19.89\div350=0.0568$. Powers: $10^{-26}\div10^{-9}=10^{-17}$.
: E=0.0568e-17=5.68e-19\U{J}
# Change joules to electron volts
$1$ eV $=1.6e-19$ J, so **divide** by $1.6e-19$:
: E=\frac{5.68e-19}{1.6e-19}\U{eV}=3.55\U{eV}
check: Photons of visible light have about 1.8 to 3.1 eV. 350 nm is just beyond violet (ultraviolet), so a little more than 3.1 eV is right.
tip: J to eV: divide by $1.6e-19$. eV to J: multiply. If your energy in eV is a tiny number like $10^{-38}$, you multiplied by mistake.
`);

  S('18-NP-3', R`
ask: This is the opposite of 18.1. The energy of a photon is given. Find its wavelength.
given:
- Energy of the photon | E=10e-19\U{J}=1.0e-18\U{J}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Wavelength | \lambda=\,?
idea: The same formula, $E=\frac{hc}{\lambda}$, but now $\lambda$ is the unknown.
# Write the formula
: E=\frac{hc}{\lambda}
# Make the wavelength the subject
Multiply both sides by $\lambda$:
: E\,\lambda=hc
Divide both sides by $E$:
: \lambda=\frac{hc}{E}
# Put in the values
: \lambda=\frac{6.63e-34*3e8}{1.0e-18}
# Work out the top line
: 6.63e-34*3e8=19.89e-26
# Divide
Powers: $10^{-26}\div10^{-18}=10^{-26+18}=10^{-8}$.
: \lambda=19.89e-8=1.99e-7\U{m}
# Change to nanometres
: \lambda=199\U{nm}
check: This photon has more energy than the one in 18.1, so its wavelength must be shorter. 199 nm is shorter than 350 nm. It is ultraviolet light.
tip: The book also prints "(124 nm)" beside the question. That does not fit the data; the correct answer is $1.99e-7$ m.
`);

  S('18-NP-4', R`
ask: To pull an electron out of sodium, light must have at least a certain frequency, called the threshold frequency. Find it from the work function.
given:
- Work function of sodium | \phi=2.28\U{eV}
- Planck's constant | h=6.63e-34\U{J s}
find:
- Threshold frequency | f_0=\,?
idea: The work function $\phi$ is the smallest energy that frees an electron. A photon of the threshold frequency has exactly that energy and nothing extra: $hf_0=\phi$.
# Change the work function to joules
$h$ is in joule seconds, so the energy must be in joules. Multiply by $1.6e-19$:
: \phi=2.28*1.6e-19
: \phi=3.65e-19\U{J}
# Write the condition for the threshold
: \phi=hf_0
# Make the frequency the subject
Divide both sides by $h$:
: f_0=\frac{\phi}{h}
# Put in the values
: f_0=\frac{3.65e-19}{6.63e-34}
# Divide
Numbers: $3.65\div6.63=0.55$. Powers: $10^{-19}\div10^{-34}=10^{15}$.
: f_0=0.55e15=5.5e14\U{Hz}
check: Visible light has frequencies from about $4e14$ to $7.5e14$ Hz. So sodium gives out electrons with green light but not with red. That is what experiments show.
tip: If you leave $\phi$ in eV the answer is wrong by a factor of $10^{19}$. Always change to joules first.
`);

  S('18-NP-5', R`
ask: Tungsten gives out electrons only if the light's wavelength is short enough. What is the **longest** wavelength that still works?
given:
- Work function of tungsten | \phi=4.54\U{eV}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Longest wavelength | \lambda_0=\,?
idea: Long wavelength means low photon energy. The longest wavelength that works is the one whose photon energy is **just equal** to the work function: $\phi=\frac{hc}{\lambda_0}$.
# Change the work function to joules
: \phi=4.54*1.6e-19
: \phi=7.26e-19\U{J}
# Write the threshold condition
: \phi=hf_0
Put $f_0=\frac{c}{\lambda_0}$:
: \phi=\frac{hc}{\lambda_0}
# Make the wavelength the subject
$\phi$ and $\lambda_0$ change places:
: \lambda_0=\frac{hc}{\phi}
# Put in the values
: \lambda_0=\frac{6.63e-34*3e8}{7.26e-19}
Top line: $19.89e-26$.
# Divide
Numbers: $19.89\div7.26=2.74$. Powers: $10^{-26}\div10^{-19}=10^{-7}$.
: \lambda_0=2.74e-7\U{m}
# Change to nanometres
: \lambda_0=274e-9\U{m}=274\U{nm}
check: 274 nm is ultraviolet. Tungsten holds its electrons tightly (4.54 eV), so visible light cannot free them.
tip: "Longest wavelength", "threshold wavelength" and "cut-off wavelength" all mean the same thing. The book prints 273 nm; the small difference is only rounding.
`);

  S('18-NP-6', R`
ask: An electron starts from rest and is pulled through 550 V. What is its momentum at the end? Moving particles also behave like waves, so what is the wavelength of this electron?
given:
- Accelerating voltage | V=550\U{V}
- Charge of an electron | e=1.6e-19\U{C}
- Mass of an electron | m=9.11e-31\U{kg}
- Planck's constant | h=6.63e-34\U{J s}
find:
- Final momentum | p=\,?
- de Broglie wavelength | \lambda=\,?
idea: The voltage gives the electron kinetic energy $eV$. From kinetic energy we get momentum, using $K.E.=\frac{p^2}{2m}$. From momentum we get wavelength, using de Broglie's formula $\lambda=\frac hp$.
## Momentum
# Find the kinetic energy
: K.E.=eV
: K.E.=1.6e-19*550
: K.E.=880e-19=8.8e-17\U{J}
# Connect kinetic energy to momentum
Start from $K.E.=\frac12mv^2$ and multiply top and bottom by $m$:
: K.E.=\frac{m^2v^2}{2m}
$mv$ is the momentum $p$, so $m^2v^2=p^2$:
: K.E.=\frac{p^2}{2m}
# Make p the subject
Multiply by $2m$, then take the square root:
: p=\sqrt{2m\,(K.E.)}
# Put in the values
: p=\sqrt{2*9.11e-31*8.8e-17}
Numbers: $2*9.11*8.8=160.3$. Powers: $10^{-31}*10^{-17}=10^{-48}$.
: p=\sqrt{160.3e-48}
# Take the root
$\sqrt{160.3}=12.66$ and $\sqrt{10^{-48}}=10^{-24}$:
: p=12.66e-24=1.27e-23\U{N s}
## Wavelength
# Use de Broglie's formula
: \lambda=\frac{h}{p}
: \lambda=\frac{6.63e-34}{1.27e-23}
# Divide
Numbers: $6.63\div1.27=5.22$. Powers: $10^{-34}\div10^{-23}=10^{-11}$.
: \lambda=5.22e-11\U{m}
check: This wavelength is about half the size of an atom. That is why fast electrons can show details that light cannot.
tip: The energy $eV$ is **not** the momentum. You must go through $p=\sqrt{2m(K.E.)}$. The unit N s is the same as kg m/s.
`);

  S('18-NP-9', R`
ask: Light of wavelength 450 nm falls on a metal that needs 3.5 eV to free an electron. Do any electrons come out?
given:
- Work function | \phi=3.5\U{eV}
- Wavelength of the light | \lambda=450\U{nm}=450e-9\U{m}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Are electrons emitted? |
idea: One photon gives its energy to one electron. So find the energy of one photon and compare it with the work function. If it is smaller, no electron can escape.
# Write the energy of a photon
: E=hf=\frac{hc}{\lambda}
# Put in the values
: E=\frac{6.63e-34*3e8}{450e-9}
# Work it out
Top line: $19.89e-26$. Then $19.89\div450=0.0442$ and $10^{-26}\div10^{-9}=10^{-17}$:
: E=0.0442e-17=4.42e-19\U{J}
# Change to electron volts
The work function is in eV, so we put the photon energy in eV too. Divide by $1.6e-19$:
: E=\frac{4.42e-19}{1.6e-19}\U{eV}=2.76\U{eV}
# Compare with the work function
Photon energy $=2.76$ eV. Energy needed $=3.5$ eV.
: 2.76\U{eV}<3.5\U{eV}
# Write the conclusion
Each photon has less energy than an electron needs. So **no electrons are emitted**.
check: The threshold wavelength of this metal is $\frac{hc}{\phi}=355$ nm. Our 450 nm is longer than that, so again there is no emission.
tip: Making the light **brighter** does not help. It sends more photons, but each one is still too weak. Write this line for full marks.
`);

  S('18-NP-10', R`
ask: An X-ray photon of 90 keV hits carbon and bounces off an electron (Compton scattering). Find its wavelength before the hit, and after it when it turns by 30° and by 60°.
given:
- Energy of the photon | E=90\U{keV}
- Scattering angles | \theta=30^\circ \text{ and } 60^\circ
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
- Rest mass of an electron | m_0=9.11e-31\U{kg}
find:
- Incident wavelength | \lambda=\,?
- Scattered wavelength at 30° and at 60° | \lambda'=\,?
idea: The incident wavelength comes from $E=\frac{hc}{\lambda}$. In the collision the photon gives some energy to the electron, so its wavelength gets longer by $\Delta\lambda=\frac{h}{m_0c}(1-\cos\theta)$.
## Wavelength of the incident photon
# Change the energy to joules
: E=90e3*1.6e-19
: E=1.44e-14\U{J}
# Rearrange $E=\frac{hc}{\lambda}$ and put in the values
: \lambda=\frac{hc}{E}
: \lambda=\frac{6.63e-34*3e8}{1.44e-14}
Numbers: $19.89\div1.44=13.81$. Powers: $10^{-26}\div10^{-14}=10^{-12}$.
: \lambda=13.8e-12\U{m}=13.8\U{pm}
## The constant in Compton's formula
# Work out $\frac{h}{m_0c}$ once, because we need it twice
: \frac{h}{m_0c}=\frac{6.63e-34}{9.11e-31*3e8}
: \frac{h}{m_0c}=2.43e-12\U{m}=2.43\U{pm}
## (a) Scattered at 30°
# Find the change in wavelength
: \Delta\lambda=\frac{h}{m_0c}\,(1-\cos\theta)
$\cos30^\circ=0.866$, so $1-0.866=0.134$:
: \Delta\lambda_{30}=2.43\U{pm}*0.134=0.33\U{pm}
# Add it to the old wavelength
: \lambda'=\lambda+\Delta\lambda
: \lambda'_{30}=13.8\U{pm}+0.33\U{pm}
: \lambda'_{30}=14.1\U{pm}
## (b) Scattered at 60°
# Find the change in wavelength
$\cos60^\circ=0.5$, so $1-0.5=0.5$:
: \Delta\lambda_{60}=2.43\U{pm}*0.5=1.21\U{pm}
# Add it to the old wavelength
: \lambda'_{60}=13.8\U{pm}+1.21\U{pm}
: \lambda'_{60}=15.0\U{pm}
check: Both scattered wavelengths are longer than 13.8 pm, and the bigger angle gives the bigger change. Both are as they should be.
tip: **Add** the change, never subtract it. The photon loses energy, and less energy means a longer wavelength.
`);

  S('18-X-NP-1', R`
ask: Ultraviolet light frees electrons from a metal. What is the greatest kinetic energy the electrons can have? What voltage would just stop them?
given:
- Wavelength | \lambda=250\U{nm}=250e-9\U{m}
- Work function | \phi=3.0\U{eV}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Maximum kinetic energy | K.E._{max}=\,?
- Stopping potential | V_0=\,?
idea: Einstein's photoelectric equation: photon energy = work function + kinetic energy. The photon pays the "exit fee" $\phi$, and what is left is the electron's kinetic energy.
# Find the photon energy in joules
: E=\frac{hc}{\lambda}
: E=\frac{6.63e-34*3e8}{250e-9}
: E=7.96e-19\U{J}
# Change it to electron volts
: E=\frac{7.96e-19}{1.6e-19}\U{eV}=4.97\U{eV}
# Write the photoelectric equation
: E=\phi+K.E._{max}
So:
: K.E._{max}=E-\phi
# Put in the values
Both are in eV, so we can subtract directly:
: K.E._{max}=4.97\U{eV}-3.0\U{eV}=1.97\U{eV}
# Write it in joules too
: K.E._{max}=1.97*1.6e-19=3.15e-19\U{J}
# Find the stopping potential
The stopping potential takes away all the kinetic energy of the fastest electrons:
: eV_0=K.E._{max}
An electron with 1.97 **eV** of energy is stopped by 1.97 **V**:
: V_0=1.97\U{V}
check: $4.97$ eV is more than $3.0$ eV, so electrons do come out. The kinetic energy is smaller than the photon energy, as it must be.
tip: Subtract only when both energies are in the **same unit**.
`);

  S('18-X-NP-2', R`
ask: Every moving object has a wavelength. Find it for a fast electron and for a cricket ball, and compare.
given:
- Speed of the electron | v_e=2e6\U{m s^-1}
- Mass of the electron | m_e=9.11e-31\U{kg}
- Mass of the ball | m_b=0.15\U{kg}
- Speed of the ball | v_b=40\U{m s^-1}
- Planck's constant | h=6.63e-34\U{J s}
find:
- (a) Wavelength of the electron | \lambda_e=\,?
- (b) Wavelength of the ball | \lambda_b=\,?
idea: De Broglie's formula: $\lambda=\frac hp=\frac{h}{mv}$. Big momentum means small wavelength.
## (a) The electron
# Find its momentum
: p=mv
: p_e=9.11e-31*2e6=18.22e-25
: p_e=1.82e-24\U{kg m s^-1}
# Divide h by the momentum
: \lambda_e=\frac{6.63e-34}{1.82e-24}
Numbers: $6.63\div1.82=3.64$. Powers: $10^{-34}\div10^{-24}=10^{-10}$.
: \lambda_e=3.64e-10\U{m}
## (b) The cricket ball
# Find its momentum
: p_b=0.15*40=6\U{kg m s^-1}
# Divide h by the momentum
: \lambda_b=\frac{6.63e-34}{6}
: \lambda_b=1.1e-34\U{m}
# Compare
The electron's wavelength is about the size of an atom, so crystals can show its wave behaviour. The ball's wavelength is far smaller than even a nucleus ($10^{-15}$ m), so nobody can ever notice it.
check: The ball has enormously more momentum than the electron, so its wavelength should be enormously smaller. It is.
tip: Multiply the mass and speed first, then divide. Do not multiply $h$ by the speed.
`);

  S('18-X-NP-3', R`
ask: A 60 W lamp gives out yellow light. Light is made of photons. How many photons leave the lamp each second?
given:
- Power of the lamp | P=60\U{W} | (60 joules every second)
- Wavelength | \lambda=590\U{nm}=590e-9\U{m}
- Planck's constant | h=6.63e-34\U{J s}
- Speed of light | c=3e8\U{m s^-1}
find:
- Photons per second | n=\,?
idea: The lamp gives 60 J of light each second. If we know the energy of one photon, we only need to divide: total energy per second ÷ energy of one photon.
# Find the energy of one photon
: E=\frac{hc}{\lambda}
: E=\frac{6.63e-34*3e8}{590e-9}
# Work it out
$19.89\div590=0.0337$ and $10^{-26}\div10^{-9}=10^{-17}$:
: E=0.0337e-17=3.37e-19\U{J}
# Connect power and photons
In one second $n$ photons leave, each with energy $E$:
: P=nE
# Make n the subject
: n=\frac{P}{E}
# Put in the values
: n=\frac{60}{3.37e-19}
Numbers: $60\div3.37=17.8$. One over $10^{-19}$ is $10^{19}$.
: n=17.8e19=1.78e20
So about $1.78e20$ photons leave the lamp every second.
check: The number is gigantic because one photon is so weak. That is why light looks smooth and not like separate grains.
tip: Power already means "energy in **one second**", so no extra time is needed.
`);

  S('18-X-NP-4', R`
ask: X-rays of wavelength 20 pm hit electrons and turn through 90°. What is their new wavelength? How much energy did the electron get?
given:
- Incident wavelength | \lambda=20\U{pm}=20e-12\U{m}
- Scattering angle | \theta=90^\circ
- Compton constant | \frac{h}{m_0c}=2.43\U{pm}=2.43e-12\U{m}
- hc | hc=1.989e-25\U{J m}
find:
- Scattered wavelength | \lambda'=\,?
- Energy given to the electron | \Delta E=\,?
idea: Use Compton's formula for the new wavelength. Then use energy conservation: whatever energy the photon lost, the electron gained.
## Scattered wavelength
# Find the change in wavelength
: \Delta\lambda=\frac{h}{m_0c}\,(1-\cos\theta)
$\cos90^\circ=0$, so the bracket is 1:
: \Delta\lambda=2.43\U{pm}*(1-0)=2.43\U{pm}
# Add it to the old wavelength
: \lambda'=\lambda+\Delta\lambda
: \lambda'=20\U{pm}+2.43\U{pm}
: \lambda'=22.43\U{pm}
## Energy given to the electron
# Photon energy before the hit
: E=\frac{hc}{\lambda}
: E=\frac{1.989e-25}{20e-12}=9.95e-15\U{J}
# Photon energy after the hit
: E'=\frac{1.989e-25}{22.43e-12}=8.87e-15\U{J}
# Subtract
: \Delta E=E-E'
: \Delta E=9.95e-15-8.87e-15
: \Delta E=1.08e-15\U{J}
# Change to keV
Divide by $1.6e-19$ to get eV, then by 1000 to get keV:
: \Delta E=\frac{1.08e-15}{1.6e-19}\U{eV}=6750\U{eV}
: \Delta E\approx6.7\U{keV}
check: The photon kept most of its energy (about 89%) and the electron took the rest (about 11%).
tip: You cannot find the energy by putting $\Delta\lambda$ into $\frac{hc}{\lambda}$. Work out the two energies separately and then subtract.
`);
})();
