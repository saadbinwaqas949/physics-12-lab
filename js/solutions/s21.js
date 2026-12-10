/* Chapter 21 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('21-NP-1', R`
ask: A star sends out energy in all directions. By the time it reaches the Earth it is spread over a huge area. How much power falls on each square metre here?
given:
- Total power (luminosity) of the star | L=3.6e26\U{W}
- Distance from the star to the Earth | d=1.5e11\U{m}
find:
- Radiant flux | F=\,?
idea: Flux means power per square metre. At distance $d$ the light is spread over a sphere of radius $d$, and the area of a sphere is $4\pi d^2$. So $F=\frac{L}{4\pi d^2}$.
# Write the formula
: F=\frac{L}{4\pi d^2}
# Square the distance
Square the number and double the power:
: d^2=(1.5e11)^2=2.25e22\U{m^2}
# Find the area of the big sphere
: 4\pi d^2=4*3.14*2.25e22
: 4\pi d^2=28.3e22=2.83e23\U{m^2}
# Divide the power by the area
: F=\frac{3.6e26}{2.83e23}
# Divide numbers and powers
Numbers: $3.6\div2.83=1.27$. Powers: $10^{26}\div10^{23}=10^{3}$.
: F=1.27e3\U{W m^-2}
So $F$ is about $1.3e3$ W on every square metre.
check: This star is almost a copy of the Sun at the Sun's distance. The real value for the Sun is about 1360 W/m², so our answer fits well.
tip: Square the distance, including its power of ten: $(10^{11})^2=10^{22}$.
`);

  S('21-NP-2', R`
ask: We know how much power an exploding star really gives out, and how much of it reaches us. The weaker it looks, the farther it is. How far away is it?
given:
- Luminosity | L=1.0e36\U{W}
- Flux received at the Earth | F=2.0e-12\U{W m^-2}
find:
- Distance | d=\,?
idea: A "standard candle" is an object whose true power is known. The flux formula $F=\frac{L}{4\pi d^2}$ then has only one unknown, the distance.
# Write the formula
: F=\frac{L}{4\pi d^2}
# Make d² the subject
Multiply both sides by $d^2$ and divide by $F$:
: d^2=\frac{L}{4\pi F}
# Take the square root of both sides
: d=\sqrt{\frac{L}{4\pi F}}
# Work out the bottom line
: 4\pi F=4*3.14*2.0e-12=25.1e-12
: 4\pi F=2.51e-11
# Divide
One over 2.51 is 0.398, and $10^{36}\div10^{-11}=10^{47}$:
: d^2=\frac{1.0e36}{2.51e-11}=0.398e47
Make the power even, so that its root is easy:
: d^2=3.98e46\U{m^2}
# Take the square root
$\sqrt{3.98}=2.0$ and $\sqrt{10^{46}}=10^{23}$:
: d=\sqrt{3.98e46}=2.0e23\U{m}
check: Light travels about $9.5e15$ m in a year, so this is about 21 million light years. That is in another galaxy, where supernovas are often seen.
tip: Do not stop at $d^2$. Take the square root at the end.
`);

  S('21-NP-3', R`
ask: A star shines most strongly at a wavelength of 500 nm. How hot is its surface?
given:
- Peak wavelength | \lambda_{max}=500\U{nm}=500e-9\U{m}
- Wien's constant | b=2.9e-3\U{m K}
find:
- Surface temperature | T=\,?
idea: Wien's displacement law says that the hotter a body is, the shorter its peak wavelength: $\lambda_{max}T=2.9e-3$ m K.
# Write Wien's law
: \lambda_{max}\,T=2.9e-3\U{m K}
# Make the temperature the subject
Divide both sides by $\lambda_{max}$:
: T=\frac{2.9e-3}{\lambda_{max}}
# Write the wavelength in metres
: \lambda_{max}=500e-9=5.0e-7\U{m}
# Put in the values
: T=\frac{2.9e-3}{5.0e-7}
# Divide
Numbers: $2.9\div5.0=0.58$. Powers: $10^{-3}\div10^{-7}=10^{4}$.
: T=0.58e4=5800\U{K}
check: The Sun also peaks near 500 nm and its surface is about 5800 K. So this star is like the Sun.
tip: $\lambda_{max}$ means the wavelength **where the radiation is strongest**. It is not the longest wavelength of the star.
`);

  S('21-NP-4', R`
ask: We know how big a star is and how hot its surface is. How much power does it give out in total?
given:
- Radius | r=7.0e8\U{m}
- Surface temperature | T=6000\U{K}
- Stefan–Boltzmann constant | \sigma=5.67e-8\U{W m^-2 K^-4}
find:
- Luminosity (total power) | L=\,?
idea: The Stefan–Boltzmann law says each square metre of a hot surface gives $\sigma T^4$ watts. Multiply by the whole surface of the star, $4\pi r^2$: $L=4\pi r^2\sigma T^4$.
# Write the formula
: L=4\pi r^2\,\sigma T^4
# Square the radius
: r^2=(7.0e8)^2=49e16=4.9e17\U{m^2}
# Find the surface area
: 4\pi r^2=4*3.14*4.9e17=6.15e18\U{m^2}
# Find the fourth power of the temperature
Write 6000 as $6e3$. Then $6^4=1296$ and $(10^3)^4=10^{12}$:
: T^4=(6e3)^4=1296e12=1.296e15
# Find the power from each square metre
: \sigma T^4=5.67e-8*1.296e15
: \sigma T^4=7.35e7\U{W m^-2}
# Multiply by the area
: L=6.15e18*7.35e7
Numbers: $6.15*7.35=45.2$. Powers: $10^{18}*10^{7}=10^{25}$.
: L=45.2e25=4.5e26\U{W}
check: The Sun gives $3.8e26$ W. This star has the same size but is slightly hotter, so it should give slightly more. It does.
tip: The temperature is raised to the power **4**, and the radius to the power 2. Do not mix them.
`);

  S('21-NP-5', R`
ask: This time the star's total power and temperature are known. How big is the star?
given:
- Luminosity | L=3.9e26\U{W}
- Surface temperature | T=5800\U{K}
- Stefan–Boltzmann constant | \sigma=5.67e-8\U{W m^-2 K^-4}
find:
- Radius | r=\,?
idea: Use the same law as in 21.4, $L=4\pi r^2\sigma T^4$, and solve it for $r$.
# Write the formula
: L=4\pi r^2\,\sigma T^4
# Make r² the subject
Divide both sides by $4\pi\sigma T^4$:
: r^2=\frac{L}{4\pi\sigma T^4}
# Take the square root
: r=\sqrt{\frac{L}{4\pi\sigma T^4}}
# Find the fourth power of the temperature
: T^4=(5.8e3)^4=1132e12=1.132e15
# Find the power from each square metre
: \sigma T^4=5.67e-8*1.132e15
Numbers: $5.67*1.132=6.42$. Powers: $10^{-8}*10^{15}=10^{7}$.
: \sigma T^4=6.42e7\U{W m^-2}
# Multiply by 4π to finish the bottom line
: 4\pi\sigma T^4=4*3.14*6.42e7
: 4\pi\sigma T^4=80.6e7=8.06e8
# Divide
: r^2=\frac{3.9e26}{8.06e8}=0.484e18
: r^2=48.4e16\U{m^2}
# Take the square root
$\sqrt{48.4}=6.96$ and $\sqrt{10^{16}}=10^{8}$:
: r=\sqrt{48.4e16}=6.96e8\U{m}
So the radius is about $7.0e8$ m.
check: The Sun's radius is $6.96e8$ m. The power and temperature given here are the Sun's, so this is exactly what we should get.
tip: Find $T^4$ separately and write it down. Putting everything into the calculator at once is where most mistakes happen.
`);

  S('21-NP-8', R`
ask: A galaxy is moving away from us at a known speed. The farther a galaxy is, the faster it moves away (Hubble's law). How far is this one?
given:
- Speed of the galaxy | v=2.1e6\U{m s^-1}
- Hubble constant | H_0=70 | km/s for every megaparsec (Mpc)
- One megaparsec | 1\U{Mpc}=3.086e22\U{m}
find:
- Distance | d=\,?
idea: Hubble's law is $v=H_0d$. The Hubble constant is in km/s per Mpc, so change the speed to km/s. The distance then comes out in Mpc, and we change it to metres at the end.
# Change the speed to km/s
Divide by 1000:
: v=\frac{2.1e6}{1000}\U{km s^-1}=2100\U{km s^-1}
# Write Hubble's law
: v=H_0\,d
# Make the distance the subject
Divide both sides by $H_0$:
: d=\frac{v}{H_0}
# Put in the values
: d=\frac{2100}{70}\U{Mpc}=30\U{Mpc}
The "km/s" cancels, and Mpc is left.
# Change to metres
: d=30\U{Mpc}=30*3.086e22
: 30*3.086e22=92.6e22
# Write it in standard form
: 92.6e22=9.26e23\U{m}
check: $H_0=70$ means: at 1 Mpc the speed is 70 km/s. Ours is 30 times faster, so it is 30 times farther: 30 Mpc.
tip: Do not divide $2.1e6$ by 70 directly. One is in **m/s** and the other in **km/s**.
`);

  S('21-X-NP-1', R`
ask: Two stars have different colours. From the wavelength where each shines most, find their temperatures. Then compare how strongly each square metre of them shines.
given:
- Peak wavelength of Betelgeuse | \lambda_B=830\U{nm}=830e-9\U{m}
- Peak wavelength of Rigel | \lambda_R=260\U{nm}=260e-9\U{m}
- Wien's constant | b=2.9e-3\U{m K}
find:
- Temperatures | T_B,\ T_R=\,?
- Ratio of power per unit area
idea: Wien's law, $\lambda_{max}T=b$, gives the temperatures. Stefan's law says that power per square metre is $\sigma T^4$, so the ratio of powers is the ratio of temperatures to the power 4.
## Temperatures
# Rearrange Wien's law
: T=\frac{b}{\lambda_{max}}
# Betelgeuse
: T_B=\frac{2.9e-3}{830e-9}
: T_B=3494\U{K}
That is about 3500 K.
# Rigel
: T_R=\frac{2.9e-3}{260e-9}
: T_R=11154\U{K}
That is about 11 200 K.
# Which is hotter?
Rigel. It has the **shorter** peak wavelength, so it is hotter and looks blue-white. Betelgeuse looks red.
## Power per square metre
# Write the ratio with Stefan's law
: \frac{E_R}{E_B}=\frac{\sigma T_R^4}{\sigma T_B^4}=\left(\frac{T_R}{T_B}\right)^4
# Put in the temperatures
: \frac{T_R}{T_B}=\frac{11200}{3500}=3.2
# Raise it to the power 4
$3.2^2=10.24$ and $10.24^2=104.9$:
: (3.2)^4=104.9
So each square metre of Rigel gives about 105 times more power.
check: 3.2 times hotter sounds small, but the fourth power turns it into about 100 times more energy.
tip: To find a 4th power without a special key, square the number and then square the result.
`);

  S('21-X-NP-2', R`
ask: Hubble's constant is known. (a) How fast is a galaxy 250 Mpc away moving from us? (b) About how old is the universe?
given:
- Hubble constant | H_0=70 | km/s for every Mpc
- Distance of the galaxy | d=250\,\text{Mpc}
- One megaparsec | 1\U{Mpc}=3.086e22\U{m}
find:
- (a) Speed | v=\,?
- (b) Age of the universe | t=\,?
idea: (a) Hubble's law: $v=H_0d$. (b) If galaxies have always moved at the same speed, the time since they were all together is distance ÷ speed $=\frac{d}{H_0d}=\frac{1}{H_0}$.
## (a) Speed
# Write Hubble's law and put in the values
: v=H_0\,d
: v=70*250\U{km s^-1}=17500\U{km s^-1}
The Mpc cancels and km/s is left. In standard form this is $1.75e4$ km/s.
## (b) Age of the universe
# Change the Hubble constant to SI units
Change km to m on the top and Mpc to m on the bottom:
: H=\frac{70*1000}{3.086e22}
# Work it out
Numbers: $7\div3.086=2.27$. Powers: $10^{4}\div10^{22}=10^{-18}$.
: H=2.27e-18\U{s^-1}
The metres cancel and only "per second" is left.
# Turn it upside down to get a time
: t=\frac{1}{H}
: t=\frac{1}{2.27e-18}=4.41e17\U{s}
# Change seconds to years
One year is $365*24*3600=3.15e7$ s:
: \frac{4.41e17}{3.15e7}=1.4e10
So the age is about $1.4e10$ years, or 14 billion years.
check: The accepted age of the universe is 13.8 billion years. Very close.
tip: You cannot use $H_0=70$ directly for the age. It must be in s⁻¹ first.
`);

  S('21-X-NP-3', R`
ask: We can measure how much sunlight falls on each square metre at the Earth. Use it to find the total power of the Sun. Then find how strong the sunlight is on Mars, which is farther away.
given:
- Flux at the Earth | F_E=1360\U{W m^-2}
- Distance of the Earth from the Sun | d_E=1.5e11\U{m}
- Distance of Mars from the Sun | d_M=2.3e11\U{m}
find:
- Luminosity of the Sun | L=\,?
- Flux at Mars | F_M=\,?
idea: $F=\frac{L}{4\pi d^2}$. Use it once at the Earth to get $L$. For Mars, $L$ is the same, so the flux only changes with $\frac{1}{d^2}$.
## Luminosity
# Rearrange the flux formula
Multiply both sides by $4\pi d^2$:
: L=4\pi d_E^2\,F_E
# Square the distance
: d_E^2=(1.5e11)^2=2.25e22
# Put in the values
: L=4*3.14*2.25e22*1360
Numbers: $4*3.14*2.25*1360=38434$.
: L=38434e22=3.84e26\U{W}
## Flux at Mars
# Compare Mars with the Earth
$L$ and $4\pi$ are the same for both, so they cancel in the ratio:
: \frac{F_M}{F_E}=\left(\frac{d_E}{d_M}\right)^2
# Put in the distances
The powers of ten cancel:
: \frac{F_M}{F_E}=\left(\frac{1.5}{2.3}\right)^2=0.425
# Multiply by the flux at the Earth
: F_M=0.425*1360=578\U{W m^-2}
check: Mars is about 1.5 times farther, so it should get about $\frac{1}{1.5^2}=0.44$ of the sunlight. It does, and this is why Mars is cold.
tip: The smaller distance goes on **top** in this ratio. If your answer for Mars is more than 1360, the fraction is upside down.
`);

  S('21-X-NP-4', R`
ask: A star gives out 100 times more power than the Sun, but its surface is cooler. How can that be? It must be much bigger. How many times bigger is its radius?
given:
- Luminosity of the star | L=100\,L_\odot | ($L_\odot$ is the luminosity of the Sun)
- Temperature of the star | T=4000\U{K}
- Temperature of the Sun | T_\odot=5800\U{K}
find:
- Ratio of the radii | \frac{r}{r_\odot}=\,?
idea: Write $L=4\pi r^2\sigma T^4$ for the star and for the Sun, and divide one by the other. The constants $4\pi$ and $\sigma$ cancel, so we do not need their values.
# Write the law for both
: L=4\pi r^2\sigma T^4
: L_\odot=4\pi r_\odot^2\,\sigma T_\odot^4
# Divide the first by the second
$4\pi$ and $\sigma$ cancel:
: \frac{L}{L_\odot}=\frac{r^2}{r_\odot^2}*\frac{T^4}{T_\odot^4}
# Make the ratio of the radii the subject
Move the temperature part to the other side (it turns upside down):
: \frac{r^2}{r_\odot^2}=\frac{L}{L_\odot}*\frac{T_\odot^4}{T^4}
# Take the square root
The square root of a 4th power is a square:
: \frac{r}{r_\odot}=\sqrt{\frac{L}{L_\odot}}*\left(\frac{T_\odot}{T}\right)^2
# Put in the values
: \frac{r}{r_\odot}=\sqrt{100}*\left(\frac{5800}{4000}\right)^2
# Work it out
$\sqrt{100}=10$, $5800\div4000=1.45$ and $1.45^2=2.10$:
: \frac{r}{r_\odot}=10*2.10=21
The star's radius is 21 times the Sun's radius.
check: Its area is $21^2=441$ times the Sun's, but each square metre gives only about $\frac{1}{4.4}$ of the power. $441\div4.4=100$. Correct.
tip: Put the **Sun's** temperature on top in the last formula. A cooler star needs a bigger radius, so the fraction must be more than 1.
`);
})();
