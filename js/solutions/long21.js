/* Chapter 21 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('21-CQ-1', R`
idea: Luminosity is the real power of a star, like the "100 W" printed on a bulb. How bright it looks to us also depends on how far away it is, because the light spreads out over a bigger and bigger area. Twice as far means four times dimmer.
## Luminosity
**The total energy given out by a star per second in the form of electromagnetic radiation is called its luminosity, $L$.**
- Its unit is the watt (W). The Sun has $L=3.85\times10^{26}$ W.
- It is a property of the star itself. It does **not** depend on our distance from it.
For a star of radius $r$ and surface temperature $T$:
:= L=4\pi r^2\sigma T^4
where $\sigma=5.67\times10^{-8}$ W m$^{-2}$ K$^{-4}$.
## How luminosity helps us to understand stars
- **Size:** if $L$ and $T$ are known, the radius of the star can be calculated from the formula.
- **Type of star:** a cool star with a very high luminosity must be huge (a giant). A hot star with a low luminosity must be very small (a dwarf).
- **Mass and life:** for ordinary stars, a higher luminosity means a greater mass. Such stars use up their fuel faster and live for a shorter time.
- **Distance:** if we know $L$ and measure how bright the star looks, we can find how far away it is.
Two stars may look equally bright in the sky, yet one may be a small star nearby and the other a giant far away. Only luminosity tells us the truth.
## Radiant flux intensity
**The power received per unit area on a surface at right angles to the radiation is called the radiant flux intensity, $F$.** This is the apparent brightness of the star. Its unit is W m$^{-2}$.
## Inverse-square law
# Imagine a large sphere
A star sends light equally in all directions. At a distance $d$ the light has spread over a sphere of radius $d$, with the star at its centre. The surface area of this sphere is
: A=4\pi d^2
# Divide the power by the area
All the power $L$ passes through this area:
: F=\frac{\text{power}}{\text{area}}
:= F=\frac{L}{4\pi d^2}
# Read the result
$L$ and $4\pi$ are constant for a given star, so
: F\propto\frac{1}{d^2}
.
This is the **inverse-square law**: the apparent brightness is inversely proportional to the square of the distance.
- Distance 2 times: brightness $\frac14$
- Distance 3 times: brightness $\frac19$
- Distance 10 times: brightness $\frac1{100}$
## Example: the Sun seen from the Earth
Given $L=3.85\times10^{26}$ W and $d=1.5\times10^{11}$ m.
# Find the area of the sphere
: 4\pi d^2=4*3.14*(1.5e11)^2
: 4\pi d^2=2.83e23\U{m^2}
# Divide the luminosity by the area
: F=\frac{3.85e26}{2.83e23}
: F=1.36e3\U{W m^-2}
.
So every square metre at the top of the Earth's atmosphere, facing the Sun, receives about 1360 joules each second.
If the same Sun were 10 times farther away, its brightness would be 100 times smaller:
: F=\frac{1.36e3}{100}=13.6\U{W m^-2}
tip: Make the difference clear: **luminosity** belongs to the star, **flux** depends on the distance too. Draw the light spreading over areas 1, 4 and 9 at distances $d$, $2d$ and $3d$.
`);

  E('21-CQ-2', R`
idea: If you see a candle at night and you know how bright a candle really is, you can guess how far away it is from how dim it looks. Astronomers do the same with special stars whose real brightness is known. These are called standard candles.
## Standard candle
**An astronomical object whose luminosity is known is called a standard candle.**
Distances to galaxies are so large that no direct measurement is possible. Light from the nearest big galaxy takes about 2.5 million years to reach us. Standard candles solve this problem.
## How the distance is measured
# Find a standard candle in the galaxy
Astronomers look through a telescope for a known type of object, such as a Cepheid variable star or a Type Ia supernova.
# Find its luminosity
The luminosity $L$ is known from the type of object, or from something easy to measure, such as the time period of its brightness.
# Measure its apparent brightness
A detector on the telescope measures the radiant flux intensity $F$, the power received per square metre on the Earth.
# Use the inverse-square law
: F=\frac{L}{4\pi d^2}
# Solve for the distance
Multiply both sides by $d^2$ and divide by $F$:
: d^2=\frac{L}{4\pi F}
:= d=\sqrt{\frac{L}{4\pi F}}
.
All the stars of a galaxy are at nearly the same distance from us. So the distance of the candle is the distance of the galaxy.
## What makes an object suitable
- **Known luminosity:** its true luminosity must be known, or must be easy to find from another measurement.
- **Same everywhere:** all objects of that type must have the same luminosity, or follow the same rule, in every galaxy.
- **Very bright:** it must be bright enough to be seen from a very large distance.
- **Easy to recognise:** it must have some special sign, such as a regular change of brightness.
## Example 1: Cepheid variables
- These are giant stars that become brighter and dimmer regularly, with periods from about 1 to 100 days.
- In 1912 Henrietta Leavitt discovered that the **longer the period, the greater the luminosity**.
- So we only need to time the changes: period → luminosity → distance.
- Edwin Hubble used them in the 1920s to show that other galaxies lie far outside our own.
## Example 2: Type Ia supernovae
- These are exploding stars. They all reach nearly the same greatest luminosity, about $10^{36}$ W.
- This is billions of times the luminosity of the Sun, so they can be seen in galaxies billions of light-years away.
## Worked example
A Type Ia supernova has $L=1.0\times10^{36}$ W. Its measured flux is $F=2.0\times10^{-12}$ W m$^{-2}$. Find its distance.
# Put in the values
: d^2=\frac{1.0e36}{4*3.14*2.0e-12}
# Work out the bottom line
: 4*3.14*2.0e-12=2.51e-11
# Divide
: d^2=\frac{1.0e36}{2.51e-11}=3.98e46\U{m^2}
# Take the square root
: d=2.0e23\U{m}
One light-year is $9.46\times10^{15}$ m, so this is about 21 million light-years.
tip: Answer all three parts: method (with the formula), qualities of a good candle, and an example. Mention the period–luminosity relation of Cepheids, because examiners look for it.
`);

  E('21-CQ-3', R`
idea: Heat an iron rod: it first glows red, then yellow, then white. The hotter it is, the shorter the wavelength at which it shines most. Stars do the same, so the colour of a star is a thermometer.
## A star as a blackbody
**A blackbody is an object that absorbs all the radiation falling on it and, when hot, gives out radiation of all wavelengths.** The radiation from a star is very close to that of a blackbody.
When we draw the intensity of this radiation against wavelength, we get a smooth curve with one peak. **The wavelength at the peak, where the radiation is strongest, is called $\lambda_{max}$.**
Be careful: $\lambda_{max}$ is **not** the longest wavelength. It is the wavelength of **maximum intensity**.
## Wien's displacement law
**The wavelength at which a blackbody radiates most strongly is inversely proportional to its absolute temperature.**
: \lambda_{max}\propto\frac1T
:= \lambda_{max}T=b
Here $b=2.9\times10^{-3}$ m K is Wien's constant.
## Relationship between peak wavelength and temperature
- **Hotter star:** shorter $\lambda_{max}$. The peak moves towards blue.
- **Cooler star:** longer $\lambda_{max}$. The peak moves towards red.
- If $T$ is doubled, $\lambda_{max}$ becomes half.
The law is called a "displacement" law because the peak is displaced (shifted) when the temperature changes.
The whole curve of a hotter body is also higher, so it gives out more energy at every wavelength.
## Finding the temperature of a star
# Collect the light
A telescope collects the light of the star, and a spectrometer spreads it into its wavelengths.
# Draw the curve
The intensity is measured at each wavelength and plotted.
# Read the peak
The wavelength of the highest point is $\lambda_{max}$.
# Use Wien's law
Divide both sides of $\lambda_{max}T=b$ by $\lambda_{max}$:
:= T=\frac{2.9\times10^{-3}}{\lambda_{max}}
.
We need only the light of the star, so the temperature can be found without going anywhere near it. Distance does not matter either: it makes the star look dimmer but does not move the peak.
## Example 1: the Sun
The peak of sunlight is at about 500 nm $=500\times10^{-9}$ m:
: T=\frac{2.9e-3}{500e-9}=5800\U{K}
## Example 2: a red star
A star has its peak at 830 nm, just beyond the red end of visible light:
: T=\frac{2.9e-3}{830e-9}=3500\U{K}
The longer wavelength means that it is cooler than the Sun.
## Example 3: a blue star
A star has its peak at 250 nm, in the ultraviolet. This is half the Sun's value, so the temperature must be double:
: T=\frac{2.9e-3}{250e-9}=11600\U{K}
## Colour and temperature
- **Red** stars: about 3000 K (coolest)
- **Yellow** stars such as the Sun: about 6000 K
- **White** stars: about 10 000 K
- **Blue** stars: above about 15 000 K (hottest)
This may seem strange, because in daily life we use blue for cold and red for hot. For stars it is the other way round.
tip: Draw two blackbody curves on the same axes. The hotter one must be **higher**, with its peak shifted to the **left**. Change nm into metres before you use the formula.
`);

  E('21-CQ-4', R`
idea: The power of a star depends on two things: how big its surface is and how hot it is. Temperature matters far more, because it is raised to the fourth power. If we know any two of luminosity, radius and temperature, we can find the third.
## Stefan–Boltzmann law
**The total energy radiated per second per unit area of a blackbody is directly proportional to the fourth power of its absolute temperature.**
: \text{power per unit area}=\sigma T^4
Here $\sigma=5.67\times10^{-8}$ W m$^{-2}$ K$^{-4}$ is the Stefan–Boltzmann constant.
## Luminosity of a star
# Find the surface area
A star is a sphere of radius $r$:
: A=4\pi r^2
# Multiply by the power per unit area
Total power = area × power from each square metre:
:= L=4\pi r^2\sigma T^4
## What the formula tells us
- $L\propto r^2$: if the radius is doubled, the luminosity is $2^2=4$ times.
- $L\propto T^4$: if the temperature is doubled, the luminosity is $2^4=16$ times.
So a small rise in temperature makes a star much more luminous.
## Finding the radius
# Find the temperature
Measure $\lambda_{max}$ in the light of the star and use Wien's law:
: T=\frac{2.9\times10^{-3}}{\lambda_{max}}
# Find the luminosity
If the luminosity is not given, measure the flux $F$ on the Earth and use the distance $d$ of the star:
: L=4\pi d^2F
# Solve the Stefan–Boltzmann law for the radius
Divide both sides of $L=4\pi r^2\sigma T^4$ by $4\pi\sigma T^4$:
: r^2=\frac{L}{4\pi\sigma T^4}
:= r=\sqrt{\frac{L}{4\pi\sigma T^4}}
.
So we can find the size of a star even though it looks like a point of light in the best telescope.
## Example 1: finding the luminosity
A star has a radius of $7.0\times10^8$ m and a temperature of 6000 K.
# Find the surface area
: A=4*3.14*(7.0e8)^2
: A=6.15e18\U{m^2}
# Find the power from each square metre
: \sigma T^4=5.67e-8*(6000)^4
: \sigma T^4=7.35e7\U{W m^-2}
# Multiply the two
: L=6.15e18*7.35e7
: L=4.5e26\U{W}
## Example 2: finding the radius
The Sun has $L=3.9\times10^{26}$ W and $T=5800$ K.
# Find the power from each square metre
: \sigma T^4=5.67e-8*(5800)^4=6.42e7\U{W m^-2}
# Multiply by 4π
: 4\pi\sigma T^4=4*3.14*6.42e7=8.06e8
# Divide and take the root
: r^2=\frac{3.9e26}{8.06e8}=4.84e17
: r=7.0e8\U{m}
This is the known radius of the Sun, about 109 times the radius of the Earth, so the method works.
tip: $T$ must be in kelvin. In the radius part, name both laws: **Wien's law** gives $T$, then the **Stefan–Boltzmann law** gives $r$.
`);
})();
