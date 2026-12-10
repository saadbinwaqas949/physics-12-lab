/* Chapter 19 numericals, solved step by step. Format: see js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, S = PS.solve;

  S('19-NP-1', R`
ask: A deuteron is the nucleus of heavy hydrogen: one proton and one neutron stuck together. It weighs a little less than its two parts. Find the missing mass, and the energy that this missing mass became.
given:
- Mass of the deuteron | m_D=3.3435e-27\U{kg}
- Mass of a proton | m_p=1.6726e-27\U{kg}
- Mass of a neutron | m_n=1.6749e-27\U{kg}
- Speed of light | c=3e8\U{m s^-1}
find:
- (i) Mass defect | \Delta m=\,?
- (ii) Binding energy | B.E.=\,?
idea: Mass defect = mass of the separate parts − mass of the nucleus. The missing mass has turned into energy by Einstein's equation $E=\Delta m\,c^2$. This is the binding energy that holds the nucleus together.
## (i) Mass defect
# Write the formula
: \Delta m=(m_p+m_n)-m_D
# Add the masses of the parts
All the masses have $10^{-27}$, so we can simply add the numbers:
: m_p+m_n=(1.6726+1.6749)e-27
: m_p+m_n=3.3475e-27\U{kg}
# Subtract the mass of the deuteron
: \Delta m=3.3475e-27-3.3435e-27
: \Delta m=0.0040e-27=4.0e-30\U{kg}
## (ii) Binding energy
# Write Einstein's equation
: B.E.=\Delta m\,c^2
# Square the speed of light
: c^2=(3e8)^2=9e16
# Put in the values
: B.E.=4.0e-30*9e16
: B.E.=36e-14=3.6e-13\U{J}
# Change to electron volts
Divide by $1.6e-19$:
: B.E.=\frac{3.6e-13}{1.6e-19}\U{eV}=2.25e6\U{eV}
# Change to MeV
$1$ MeV $=10^6$ eV:
: B.E.=2.25\U{MeV}
check: The deuteron's binding energy is known to be about 2.2 MeV. The book prints 2.23 MeV because it uses more exact masses.
tip: Keep all 4 decimal places of the masses. The answer is the small difference between two nearly equal numbers, so rounding early destroys it.
`);

  S('19-NP-2', R`
ask: The decay constant tells us how quickly a radioactive material decays. From it, find the half-life: the time in which half of the material is gone.
given:
- Decay constant | \lambda=1.99e-5\U{s^-1}
find:
- Half-life | T_{1/2}=\,?
idea: Half-life and decay constant are joined by $\lambda\,T_{1/2}=0.693$. The number 0.693 is the natural logarithm of 2, and it comes from the word "half".
# Write the formula
: \lambda\,T_{1/2}=0.693
# Make the half-life the subject
Divide both sides by $\lambda$:
: T_{1/2}=\frac{0.693}{\lambda}
# Put in the value
: T_{1/2}=\frac{0.693}{1.99e-5}
# Divide
Numbers: $0.693\div1.99=0.348$. One over $10^{-5}$ is $10^{5}$.
: T_{1/2}=0.348e5=3.48e4\U{s}
# Change seconds to hours
One hour has $60*60=3600$ seconds, so divide by 3600:
: T_{1/2}=\frac{34800}{3600}\U{hours}=9.7\U{hours}
check: A decay constant of $2e-5$ per second means 2 nuclei in every 100 000 decay each second. Losing half of them in some hours is reasonable.
tip: The first answer comes out in **seconds**, because $\lambda$ is in s⁻¹. Convert at the end.
`);

  S('19-NP-3', R`
ask: Half of any sample of krypton disappears every 3.16 minutes. We start with 40 g. How much is left after 12.64 minutes?
given:
- Half-life | T_{1/2}=3.16\U{minutes}
- Starting mass | m_0=40\U{g}
- Time passed | t=12.64\U{minutes}
find:
- Mass left | m=\,?
idea: First count how many half-lives have passed. Each one cuts the mass in half. So after $n$ half-lives the mass is $m=\left(\frac12\right)^nm_0$.
# Count the half-lives
: n=\frac{t}{T_{1/2}}
: n=\frac{12.64}{3.16}=4
Both times are in minutes, so the units cancel.
# Write the formula for what is left
: m=\left(\frac{1}{2}\right)^{n}m_0
# Put in the values
: m=\left(\frac{1}{2}\right)^{4}*40
# Work out the power
Halve four times: $\frac12*\frac12*\frac12*\frac12=\frac1{16}$.
: m=\frac{1}{16}*40
# Finish
: m=\frac{40}{16}=2.5\U{g}
So 2.5 g of krypton is left.
check: Do it by halving: 40 → 20 → 10 → 5 → 2.5 g. That is four halvings. Correct.
tip: The question may ask how much has **decayed**. That would be $40-2.5=37.5$ g.
`);

  S('19-NP-4', R`
ask: A radioactive sample started at 2048 g. After 18 years only 32 g is left. How long is its half-life?
given:
- Starting mass | m_0=2048\U{g} | (the printed question leaves this out)
- Mass left | m=32\U{g}
- Time passed | t=18\U{years}
find:
- Half-life | T_{1/2}=\,?
idea: Find how many times the sample has been cut in half. Then share the 18 years equally between those halvings.
# Write the formula for what is left
: m=\left(\frac{1}{2}\right)^{n}m_0
# Put in the masses
: 32=\left(\frac{1}{2}\right)^{n}*2048
# Find the fraction that is left
Divide both sides by 2048:
: \left(\frac{1}{2}\right)^{n}=\frac{32}{2048}
Divide top and bottom by 32:
: \left(\frac{1}{2}\right)^{n}=\frac{1}{64}
# Write 1/64 as a power of 1/2
$2*2*2*2*2*2=64$, which is six twos:
: \left(\frac{1}{2}\right)^{n}=\left(\frac{1}{2}\right)^{6}
# Compare the powers
: n=6
So 6 half-lives have passed.
# Find the half-life
: n=\frac{t}{T_{1/2}}
Swap $n$ and $T_{1/2}$:
: T_{1/2}=\frac{t}{n}
: T_{1/2}=\frac{18\U{years}}{6}=3\U{years}
check: Halve 2048 six times: 1024, 512, 256, 128, 64, 32. Six steps of 3 years make 18 years. Correct.
tip: Do not divide 18 by 64. Divide it by the **number of halvings**, which is 6.
`);

  S('19-X-NP-1', R`
ask: Helium-4 has 2 protons and 2 neutrons. Find the energy that holds it together, and then the share of each particle.
given:
- Mass of the helium-4 atom | m_{He}=4.002603\U{u}
- Mass of a hydrogen atom | m_H=1.007825\U{u} | (one proton + one electron)
- Mass of a neutron | m_n=1.008665\U{u}
- Energy of 1 u of mass | 931.5\U{MeV} | (a constant to remember)
find:
- Binding energy | B.E.=\,?
- Binding energy per nucleon
idea: Mass defect = parts − whole. When masses are in u, the energy is easy: each 1 u of missing mass is worth 931.5 MeV. (We use hydrogen **atoms** because the helium mass is also for an atom, so the electrons cancel.)
# Add up the parts
: 2\,m_H=2*1.007825=2.015650\U{u}
: 2\,m_n=2*1.008665=2.017330\U{u}
: \text{Total of the parts}=2.015650+2.017330=4.032980\U{u}
# Find the mass defect
: \Delta m=4.032980-4.002603
: \Delta m=0.030377\U{u}
# Change the missing mass to energy
: B.E.=\Delta m*931.5\U{MeV}
: B.E.=0.030377*931.5\U{MeV}=28.3\U{MeV}
# Count the nucleons
Protons and neutrons together: $2+2=4$.
# Divide the energy among them
: \frac{B.E.}{A}=\frac{28.3}{4}\U{MeV}=7.07\U{MeV}
This is the binding energy per nucleon.
check: Most nuclei have 7 to 9 MeV per nucleon, so 7.07 MeV is normal. It is high for such a light nucleus, which is why helium-4 is so stable.
tip: Keep all the decimal places until the subtraction is finished.
`);

  S('19-X-NP-2', R`
ask: Radioactive iodine loses half its activity every 8 days. It starts at 800 MBq. What is the activity after 24 days? What part of it has decayed?
given:
- Half-life | T_{1/2}=8\U{days}
- Starting activity | A_0=800\U{MBq}
- Time passed | t=24\U{days}
find:
- Activity after 24 days | A=\,?
- Fraction decayed
idea: Activity is proportional to the number of nuclei left, so it also halves in each half-life. Count the half-lives first.
# Count the half-lives
: n=\frac{t}{T_{1/2}}
: n=\frac{24}{8}=3
# Write the formula
: A=\left(\frac{1}{2}\right)^{n}A_0
# Put in the values
$\left(\frac12\right)^3=\frac12*\frac12*\frac12=\frac18$:
: A=\frac{1}{8}*800\U{MBq}
: A=100\U{MBq}
# Find the fraction that is left
: \text{Fraction left}=\frac{1}{8}
# Find the fraction that has decayed
Everything is 1, so subtract what is left:
: \text{Fraction decayed}=1-\frac{1}{8}=\frac{7}{8}
: \frac{7}{8}=0.875=87.5\U{%}
check: Halve three times: 800 → 400 → 200 → 100 MBq. Correct.
tip: Read the last part carefully: "decayed" is $\frac78$, "left" is $\frac18$.
`);

  S('19-X-NP-3', R`
ask: When one uranium-235 nucleus splits, it gives about 200 MeV. How much energy comes from splitting every nucleus in 1 g?
given:
- Energy from one fission | E_1=200\U{MeV}
- Mass of uranium | m=1\,\text{g}
- Molar mass of U-235 | M=235\,\text{g/mol}
- Avogadro's number | N_A=6.02e23\U{mol^-1}
find:
- Total energy | E=\,?
idea: Total energy = number of nuclei × energy from one. So first count the nuclei in 1 g.
# Find the number of moles
235 g is one mole, so 1 g is:
: \text{moles}=\frac{m}{M}=\frac{1}{235}=0.004255
# Find the number of nuclei
Each mole has $6.02e23$ nuclei:
: N=0.004255*6.02e23
: N=2.56e21
# Change the energy of one fission to joules
$1$ MeV $=1.6e-13$ J:
: E_1=200*1.6e-13
: E_1=3.2e-11\U{J}
# Multiply
: E=N*E_1
: E=2.56e21*3.2e-11
Numbers: $2.56*3.2=8.19$. Powers: $10^{21}*10^{-11}=10^{10}$.
: E=8.2e10\U{J}
# See how big this is
One kilowatt-hour is $3.6e6$ J:
: \frac{8.2e10}{3.6e6}=22800
That is about 23 000 units (kWh) of electricity, from one gram.
check: Burning 1 g of coal gives only about $3e4$ J. Nuclear energy is millions of times larger, and our answer agrees.
tip: Use MeV → J with $1.6e-13$, not $1.6e-19$. The "mega" adds $10^6$.
`);

  S('19-X-NP-4', R`
ask: A sample has a known number of undecayed nuclei and a known half-life. Find the decay constant and how many nuclei decay each second (the activity).
given:
- Number of undecayed nuclei | N=4.0e20
- Half-life | T_{1/2}=5.0\U{hours}
find:
- Decay constant | \lambda=\,?
- Activity | A=\,?
idea: The decay constant comes from $\lambda=\frac{0.693}{T_{1/2}}$. It is the chance that one nucleus decays in one second. Multiply it by the number of nuclei to get the number of decays per second: $A=\lambda N$.
# Change the half-life to seconds
One hour is 3600 s:
: T_{1/2}=5.0*3600=18000\U{s}
# Write the formula for the decay constant
: \lambda=\frac{0.693}{T_{1/2}}
# Put in the values
: \lambda=\frac{0.693}{18000}
: \lambda=3.85e-5\U{s^-1}
# Write the formula for the activity
: A=\lambda N
# Put in the values
: A=3.85e-5*4.0e20
# Multiply
Numbers: $3.85*4.0=15.4$. Powers: $10^{-5}*10^{20}=10^{15}$.
: A=15.4e15=1.54e16\U{Bq}
check: Bq means decays per second. With $10^{20}$ nuclei and a half-life of only a few hours, a very large activity is right.
tip: The half-life must be in **seconds**, otherwise the activity is not in becquerel.
`);
})();
