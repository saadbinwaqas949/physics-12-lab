/* Chapter 20 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('20-CQ-1', R`
idea: Some crystals make a voltage when you squeeze them, and change shape when you give them a voltage. So one crystal can do two jobs: shake to make ultrasound, and listen to the echo that shakes it back.
## Piezoelectric effect
**The production of a voltage across certain crystals when they are pressed or stretched is called the piezoelectric effect.** The word comes from the Greek "piezein", which means to press.
It was discovered in 1880 by the brothers Pierre and Jacques Curie. It is found in quartz, tourmaline and Rochelle salt. Hospital machines mostly use a man-made ceramic called **PZT** (lead zirconate titanate).
## Why it happens
These crystals have no centre of symmetry. Inside them are positive and negative charges arranged so that they normally balance.
- When the crystal is pressed, the charges shift slightly and the balance is disturbed.
- One face becomes positive and the opposite face becomes negative.
- So a voltage appears between the two faces.
## Two types of the effect
- **Direct effect:** mechanical pressure → voltage. If the crystal is stretched instead of pressed, the voltage is reversed.
- **Inverse (converse) effect:** voltage → change of shape. If the voltage is reversed, the crystal changes shape the other way.
## The ultrasound transducer
**A transducer is a device that changes one form of energy into another.** An ultrasound transducer changes electrical energy into sound energy and sound energy back into electrical energy. Its main parts are:
- a thin **piezoelectric crystal** with a metal electrode on each face;
- **wires** that bring the alternating voltage and take away the signal;
- a **backing (damping) material** behind the crystal, which stops the vibration quickly.
## How it emits ultrasound
This uses the **inverse** effect.
# Apply an alternating voltage
A short burst of high frequency alternating voltage (1 MHz to 15 MHz) is applied to the crystal.
# The crystal vibrates
The crystal becomes thicker and thinner again and again, at the same frequency as the voltage. The vibration is strongest when this equals the natural frequency of the crystal (resonance).
# Waves travel into the body
The vibrating face pushes and pulls the skin, which sends out compressions and rarefactions. This is an ultrasound wave, with a frequency above 20 kHz, too high for us to hear.
## How it detects ultrasound
This uses the **direct** effect.
# The voltage is switched off
After a very short pulse the transducer stops sending and waits for the echoes.
# The echo presses the crystal
The waves reflected from the organs return and press and stretch the crystal.
# The crystal makes a voltage
A small alternating voltage appears across the crystal. It has the same frequency as the echo, and a stronger echo gives a larger voltage.
# The signal is processed
The voltage is amplified and sent to a computer, which uses it to build the picture.
## Conclusion
The same crystal works as a **loudspeaker** (transmitter) and as a **microphone** (receiver), one after the other, thousands of times every second. This is possible only because the piezoelectric effect works in both directions.
tip: Name which effect is used in each job: **inverse** effect to emit and **direct** effect to detect. Mixing these two up is the most common mistake.
`);

  E('20-CQ-2', R`
idea: It works like shouting near a hill and listening for the echo. The machine sends a short pulse of sound into the body, times how long each echo takes to return, and works out how deep each surface is. A computer puts thousands of such echoes together as a picture.
## Ultrasound
**Sound waves with a frequency greater than 20 kHz are called ultrasound.** Medical imaging uses 1 MHz to 15 MHz. Ultrasound is safe because it does not ionise atoms, so it is used even for unborn babies.
## Step by step
# Gel is put on the skin
Even a thin layer of air would reflect nearly all the sound. The gel removes the air between the probe and the skin, so the waves can enter the body.
# The transducer sends a pulse
A piezoelectric crystal in the probe is made to vibrate by an alternating voltage, and it sends a very short pulse of ultrasound into the body.
# Echoes are formed at boundaries
When the pulse reaches a boundary between two different tissues, part of it is reflected as an **echo**. The rest goes deeper and is reflected by the next boundary.
How much is reflected depends on the **acoustic impedance** of the tissues:
: Z=\rho v
where $\rho$ is the density of the tissue and $v$ is the speed of sound in it. The larger the difference between the two values of $Z$, the stronger the echo. The reflected fraction of the intensity is
: \frac{I_r}{I_0}=\left(\frac{Z_2-Z_1}{Z_2+Z_1}\right)^2
# The transducer receives the echoes
The same crystal is pressed by the returning waves and changes them into small voltages.
# The depth is calculated
The computer measures the time $t$ between sending the pulse and receiving the echo. In this time the sound travels to the boundary **and back**, a distance $2d$:
: 2d=vt
:= d=\frac{vt}{2}
In soft tissue $v$ is about 1540 m s$^{-1}$. An echo that comes back later comes from a deeper place.
# The picture is made
- The **position** of each dot on the screen is decided by the time of the echo.
- The **brightness** of each dot is decided by the strength of the echo. Bone gives a strong echo and looks white. Fluid gives almost none and looks black.
The beam is swept across the body, and all the lines placed side by side make a two-dimensional picture. This is repeated many times every second, so we can see movement, such as the beating of a baby's heart.
## Types of scan
- **A-scan:** the strength of the echoes is shown as peaks on a graph. It is used to measure distances, for example in the eye.
- **B-scan:** the echoes are shown as bright dots that make a picture. This is the usual scan of the body.
## Example
An echo returns after 130 µs ($1.3\times10^{-4}$ s). The depth of the boundary is
: d=\frac{1540*1.3e-4}{2}
: d=0.10\U{m}
So the boundary is 10 cm below the skin.
## What affects the quality
- **Frequency:** a higher frequency shows finer detail but cannot go as deep. A lower frequency goes deeper but shows less detail.
- **Difference of acoustic impedance:** a larger difference gives a clearer boundary.
- **Gel:** without it there is no useful image.
tip: Do not forget the division by 2 in $d=\frac{vt}{2}$, and explain why it is there. Write the process in order: pulse → echo → voltage → time → picture.
`);

  E('20-CQ-3', R`
idea: An X-ray picture is really a shadow picture. Bones stop most of the X-rays and leave a white shadow. Soft parts let most of them through and come out dark. The difference between light and dark is called contrast.
## Attenuation
**The decrease in the intensity of X-rays as they pass through a material is called attenuation.** It happens because X-ray photons are absorbed or scattered by the atoms of the material.
The intensity falls exponentially with thickness:
:= I=I_0e^{-\mu x}
- $I_0$ = intensity of the X-rays entering the material
- $I$ = intensity coming out
- $x$ = thickness of the material
- $\mu$ = **attenuation coefficient**, which tells how strongly the material stops X-rays
## What attenuation depends on
- **Atomic number:** atoms with more electrons absorb much more. Bone contains calcium ($Z=20$), while soft tissue is mostly hydrogen, carbon and oxygen ($Z=1, 6, 8$).
- **Density:** a dense material has more atoms in the way.
- **Thickness:** a thicker part stops more X-rays.
- **Energy of the X-rays:** high energy (hard) X-rays pass through more easily than low energy (soft) ones.
## How the image is formed
# X-rays enter the body evenly
The beam that falls on the body has the same intensity everywhere.
# Different tissues absorb different amounts
Behind bone very few X-rays come out. Behind muscle more come out, and behind the air in the lungs nearly all come out.
# A film or detector receives what is left
Where many X-rays arrive, the film becomes **dark**. Where few arrive, it stays **light**.
## Contrast
**The difference in darkness between neighbouring parts of an X-ray image is called contrast.**
- If two tissues have very **different** values of $\mu$, such as bone and muscle, the contrast is **high** and the boundary is clear.
- If the values are nearly **the same**, such as two soft organs, the contrast is **low** and it is hard to tell them apart.
## Example: X-ray of a broken arm
- **Bone** absorbs most X-rays and looks **white**.
- **Muscle and skin** absorb a little and look **grey**.
- **Air** around the arm absorbs almost nothing and looks **black**.
- At a **crack** in the bone there is less bone, so more X-rays pass and a dark line is seen across the white bone. The doctor can see the fracture at once.
In a chest X-ray the ribs and heart look light and the lungs look dark, because the lungs are full of air.
**With numbers:** suppose $\mu x=2.0$ for a bone and $\mu x=0.50$ for the muscle beside it. The fraction of X-rays that comes out is $e^{-2.0}=0.14$ for bone and $e^{-0.50}=0.61$ for muscle. More than four times as many X-rays arrive behind the muscle, so the contrast is high.
## Improving the contrast
Soft organs such as the stomach and blood vessels hardly show up. A **contrast medium** with a high atomic number is given to the patient:
- **Barium** ($Z=56$) is swallowed as a "barium meal", and the stomach and intestines then look white.
- **Iodine** ($Z=53$) is injected into the blood, and the blood vessels become visible.
Soft (low energy) X-rays are also used for soft parts such as the breast, because they show small differences better.
tip: Connect the steps clearly: different $\mu$ → different $I$ → different darkness → contrast. Remember that bone looks **white** because few X-rays reach the film behind it.
`);

  E('20-CQ-6', R`
idea: X-rays are made when very fast electrons hit a metal. Most of the electrons are simply slowed down, and this gives X-rays of all wavelengths. A few knock out an inner electron of the metal atom, and this gives X-rays of certain fixed wavelengths.
## Production of X-rays
**X-rays are electromagnetic waves of very short wavelength, about $10^{-10}$ m.** Röntgen discovered them in 1895.
# Electrons are released
In an evacuated X-ray tube a filament heats the cathode, and it gives out electrons.
# They are accelerated
A very high voltage $V$ (tens of thousands of volts) pulls the electrons towards the anode. The kinetic energy of each electron is
: K.E.=eV
# They hit the target
The anode has a target of a heavy metal with a high melting point, such as tungsten. When the electrons hit it, X-rays are given out. Only about 1% of the energy becomes X-rays. The rest becomes heat, so the anode has to be cooled.
.
Two kinds of X-rays come out together: **characteristic** and **continuous**.
## Inner-shell transitions
In a heavy atom the electrons are arranged in shells called K, L, M, N and so on. The K-shell is closest to the nucleus, and its electrons are held very tightly.
# A vacancy is made
A fast electron hits an atom of the target and knocks an electron out of the K-shell. An empty place (hole) is left there.
# An outer electron falls in
An electron from a higher shell jumps down to fill the hole.
# The energy comes out as a photon
The higher shell has more energy than the K-shell. The difference is given out as one X-ray photon.
- If the electron comes from the **L-shell**, the photon is called $K_\alpha$:
: hf_{K\alpha}=E_L-E_K
- If it comes from the **M-shell**, the photon is called $K_\beta$:
: hf_{K\beta}=E_M-E_K
.
The M-shell is farther up, so a $K_\beta$ photon has **more** energy and a shorter wavelength than a $K_\alpha$ photon. In the same way, holes in the L-shell give the L-series of X-rays.
Light atoms such as hydrogen cannot do this, because their energy levels are too close. They give out visible or ultraviolet light and not X-rays.
## Characteristic X-rays
**X-rays of definite wavelengths given out by inner-shell transitions in heavy atoms are called characteristic X-rays.**
- They appear as sharp peaks in the spectrum.
- Their wavelengths depend **only on the target element**, because each element has its own energy levels. They are like the fingerprint of the element, hence the name.
- They do not depend on the accelerating voltage, as long as it is high enough to knock out the inner electron.
## Continuous X-rays
**X-rays of all wavelengths above a certain minimum, given out when fast electrons are slowed down in the target, are called continuous X-rays.** They are also called bremsstrahlung, a German word for "braking radiation".
# Electrons are slowed down
An electron passing near a heavy nucleus is attracted by it. It is turned aside and loses speed very quickly. A charge that is accelerated or slowed down gives out electromagnetic radiation.
# Different electrons lose different amounts
Some lose a little energy at a time in many collisions, others lose a lot at once. So photons of all energies are produced, and the spectrum is continuous.
# The shortest wavelength
If an electron loses **all** its K.E. in one single collision, the photon has the greatest possible energy:
: eV=hf_{max}=\frac{hc}{\lambda_{min}}
:= \lambda_{min}=\frac{hc}{eV}
.
So the minimum wavelength depends only on the voltage, not on the target. For $V=50\,000$ V:
: \lambda_{min}=\frac{6.63e-34*3e8}{1.6e-19*50000}
: \lambda_{min}=2.49e-11\U{m}
## The complete spectrum
A graph of intensity against wavelength shows a smooth curve that starts sharply at $\lambda_{min}$ (continuous X-rays), with tall narrow peaks $K_\alpha$ and $K_\beta$ standing on it (characteristic X-rays).
## Difference in one line each
- **Characteristic:** from inner-shell jumps, fixed wavelengths, depends on the target material.
- **Continuous:** from slowing down of electrons, all wavelengths above $\lambda_{min}$, depends on the voltage.
tip: Draw both diagrams: the shells with a hole in K, and the spectrum with $\lambda_{min}$ and the two peaks. State clearly which kind depends on the target and which on the voltage.
`);
})();
