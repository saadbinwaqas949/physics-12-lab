/* Chapter 19 long questions, answered in full. Format: see PS.essay in js/core/solutions.js */
(function () {
  const PS = window.PS, R = String.raw, E = PS.essay;

  E('19-CQ-1', R`
idea: A nucleus weighs a little less than its protons and neutrons weigh separately. The missing mass was turned into energy when they joined, and the same energy is needed to pull them apart. The graph shows which nuclei are held together most tightly.
## Mass defect
**The mass of a nucleus is always less than the total mass of its separate protons and neutrons. This difference is called the mass defect, $\Delta m$.**
:= \Delta m=\left[Zm_p+(A-Z)m_n\right]-m_{nucleus}
- $Z$ = number of protons, $(A-Z)$ = number of neutrons
- $m_p$ = mass of one proton, $m_n$ = mass of one neutron
- $m_{nucleus}$ = measured mass of the nucleus
Masses are usually given in atomic mass units: 1 u $=1.66\times10^{-27}$ kg.
## Binding energy
When protons and neutrons join to form a nucleus, the missing mass is released as energy. **The energy needed to break a nucleus completely into its separate protons and neutrons is called its binding energy.** By Einstein's mass–energy relation:
:= B.E.=(\Delta m)c^2
If $\Delta m$ is in u, we use 1 u = 931.5 MeV.
## Example: the helium nucleus
# Add the masses of the parts
Helium-4 has 2 protons and 2 neutrons:
: 2*1.007276+2*1.008665=4.031882\U{u}
# Subtract the mass of the nucleus
The measured mass is 4.001506 u:
: \Delta m=4.031882-4.001506=0.030376\U{u}
# Change it into energy
: B.E.=0.030376*931.5\U{MeV}=28.3\U{MeV}
## Binding energy per nucleon
A large nucleus has more nucleons, so naturally it has a larger total binding energy. To compare nuclei fairly we divide by the number of nucleons:
: \text{B.E. per nucleon}=\frac{B.E.}{A}
For helium this is $28.3\div4=7.1$ MeV. **The greater the binding energy per nucleon, the more stable the nucleus.**
## Information from the graph
The graph is drawn between binding energy per nucleon ($y$-axis) and nucleon number $A$ ($x$-axis).
- **Hydrogen** has only one proton, so its binding energy is zero.
- **Light nuclei:** the curve rises steeply. Deuterium has only about 1.1 MeV per nucleon, so it is weakly held.
- **Helium-4** makes a sharp peak at about 7.1 MeV, so it is much more stable than its neighbours.
- **Maximum:** the highest point is about 8.8 MeV per nucleon, near $A=56$ (iron). Iron is among the most stable nuclei.
- **Middle region:** from about $A=50$ to $A=80$ the curve is nearly flat, and these nuclei are the most stable.
- **Heavy nuclei:** the curve falls slowly to about 7.6 MeV for uranium, because the many protons repel one another.
## Energy from nuclear reactions
Energy is released whenever nucleons move to a higher point on the curve:
- **Fission:** a heavy nucleus, such as uranium, splits into two middle-sized nuclei. The B.E. per nucleon increases from 7.6 to about 8.5 MeV, and the difference is released.
- **Fusion:** two light nuclei, such as deuterium and tritium, join into helium. The curve is very steep here, so fusion gives even more energy per nucleon than fission.
tip: Sketch the graph with axes labelled, and mark $^2$H, $^4$He, $^{56}$Fe and $^{235}$U with their values. Write the arrows "fusion" on the left and "fission" on the right.
`);

  E('19-CQ-2', R`
idea: When a slow neutron hits a uranium-235 nucleus, the nucleus splits in two and gives out energy and two or three new neutrons. These can split more nuclei, and so on. Whether this chain keeps going depends on how much uranium there is.
## Nuclear fission
**The splitting of a heavy nucleus into two nuclei of roughly equal size, with the release of energy, is called nuclear fission.**
It was discovered in 1939 by Otto Hahn and Fritz Strassmann, when they bombarded uranium with slow neutrons.
## The reaction
# A slow neutron is absorbed
A uranium-235 nucleus absorbs a slow neutron and becomes very unstable.
# The nucleus splits
It stretches, becomes thin in the middle and breaks into two parts. One common reaction is
:= {}^{235}_{92}\text{U}+{}^{1}_{0}n\to{}^{141}_{56}\text{Ba}+{}^{92}_{36}\text{Kr}+3\,{}^{1}_{0}n+Q
# Check the balance
Mass numbers: $235+1=141+92+3=236$. Charge numbers: $92+0=56+36=92$. Both sides are equal.
.
$Q$ is the energy released, about **200 MeV** for each nucleus. Other pairs of fragments are also possible.
## Where the energy comes from
- The B.E. per nucleon of uranium is about 7.6 MeV. For barium and krypton it is about 8.5 MeV.
- So each nucleon releases about $8.5-7.6=0.9$ MeV.
- For all 235 nucleons:
: Q\approx235*0.9\U{MeV}=211.5\U{MeV}
The total mass after fission is a little less than before. This missing mass appears as energy, according to $E=\Delta mc^2$. Burning one atom of carbon gives only about 4 eV, so fission gives millions of times more energy.
## Fission chain reaction
Each fission needs one neutron but gives out two or three. **If these neutrons cause fission in more uranium nuclei, the reaction continues by itself. This is called a fission chain reaction.**
## Uncontrolled chain reaction
If all three neutrons cause new fissions, the number of fissions grows as 1, 3, 9, 27, 81 and so on. Each step takes less than a millionth of a second, so a huge amount of energy is released almost at once. This is an explosion, and it is the principle of the atom bomb.
## Controlled chain reaction
If the extra neutrons are absorbed, so that on average **only one** neutron from each fission causes another fission, the reaction goes on at a steady rate. Energy is released slowly and can be used to produce electricity in a nuclear power station.
## Critical mass
Not every neutron causes a fission. Some escape through the surface of the uranium.
- In a **small piece** most neutrons are near the surface and escape, so the chain reaction dies out.
- In a **large piece** most neutrons hit another nucleus before they reach the surface, so the chain reaction continues.
**The minimum mass of fissile material needed to keep a chain reaction going is called the critical mass.** Its volume is called the critical volume.
- **Mass less than critical:** the chain reaction stops.
- **Mass equal to critical:** it goes on at a steady rate.
- **Mass greater than critical:** it grows very fast and may explode.
A sphere has the smallest surface for its volume, so a sphere loses the fewest neutrons and has the smallest critical mass.
tip: Draw the branching diagram of the chain reaction (1, 3, 9). Write the fission equation with correct mass and charge numbers, and define critical mass word for word.
`);

  E('19-CQ-4', R`
idea: The most stable nuclei are the middle-sized ones. Very small nuclei have too few neighbours pulling on each nucleon, and very large ones have too many protons pushing each other away. Both can move towards the middle, and they give out a lot of energy when they do.
## How stability is measured
The stability of a nucleus depends on its **binding energy per nucleon**, the average energy needed to remove one nucleon. A larger value means a more tightly bound and more stable nucleus. It is about 8.8 MeV for nuclei near iron ($A=56$), and smaller on both sides.
Two forces are at work inside a nucleus:
- the **strong nuclear force**, which attracts all nucleons to one another but acts only between close neighbours (a range of about $10^{-15}$ m);
- the **electrostatic force**, which pushes protons apart and acts across the whole nucleus.
## Why very light nuclei are less stable
- They have only a few nucleons, so each nucleon has only a few neighbours attracting it.
- In a very small nucleus nearly all nucleons are on the surface, where they are attracted from one side only.
- So the binding energy per nucleon is small. For deuterium ($^2$H) it is only 1.1 MeV.
## Why very heavy nuclei are less stable
- They contain many protons, and **every** proton repels **every** other proton in the nucleus. This total repulsion grows quickly with size.
- The strong force cannot grow in the same way, because each nucleon is attracted only by its nearest neighbours.
- So the repulsion weakens the binding. For uranium it falls to about 7.6 MeV per nucleon.
- Heavy nuclei need many extra neutrons to hold them together, and even then most of them are radioactive.
## How they give energy
Both kinds of nuclei can change into nuclei with a higher binding energy per nucleon. The products have **less mass** than the starting nuclei, and the missing mass becomes energy:
:= E=(\Delta m)c^2
$c^2$ is a huge number ($9\times10^{16}$), so even a tiny mass gives a huge amount of energy.
## Energy from light nuclei: fusion
**Two light nuclei join to form a heavier one.** For example:
: {}^{2}_{1}\text{H}+{}^{3}_{1}\text{H}\to{}^{4}_{2}\text{He}+{}^{1}_{0}n+17.6\,\text{MeV}
- Energy per nucleon is $17.6\div5=3.5$ MeV.
- This is the kind of process that powers the Sun and other stars.
- The fuel can be obtained from sea water, and the product, helium, is harmless.
- It needs a temperature of millions of kelvin, so it is difficult to control on the Earth.
## Energy from heavy nuclei: fission
**A heavy nucleus splits into two middle-sized ones.** For example:
: {}^{235}_{92}\text{U}+{}^{1}_{0}n\to{}^{141}_{56}\text{Ba}+{}^{92}_{36}\text{Kr}+3\,{}^{1}_{0}n+200\,\text{MeV}
- Energy per nucleon is about $200\div236=0.85$ MeV.
- It is used in nuclear power stations, including those at Karachi and Chashma in Pakistan.
- 1 kg of uranium-235 can give as much energy as about 2.5 million kg of coal.
## Conclusion
Very light nuclei move up the curve by **fusion** and very heavy nuclei by **fission**. In both cases the products are more stable, and the extra binding energy is released.
tip: Sketch the binding energy curve and refer to it. Give the reason for each end: "few neighbours" for light nuclei and "proton repulsion" for heavy nuclei. Then write one equation for each process.
`);

  E('19-CQ-6', R`
idea: A radioactive sample halves again and again, always in the same time. After one half-life half is left, after two a quarter, after three an eighth. So we only need to count how many half-lives have passed.
## Half-life
**The time in which half of the radioactive nuclei in a sample decay is called the half-life, $T_{1/2}$.**
- Every radioactive element has its own fixed half-life. It can be less than a second or billions of years.
- It does not depend on the amount of the sample, temperature, pressure or chemical state.
## Relation between nuclei left and number of half-lives
Let there be $N_0$ nuclei at the start.
# After 1 half-life
Half of them are left:
: N=\frac12N_0
# After 2 half-lives
Half of the remaining half is left:
: N=\frac12\times\frac12N_0=\left(\frac12\right)^2N_0
# After 3 half-lives
: N=\frac12\times\left(\frac12\right)^2N_0=\left(\frac12\right)^3N_0
# See the pattern
The power of $\frac12$ is always the number of half-lives. After $n$ half-lives:
:= N=N_0\left(\frac12\right)^n
## Relation between number of half-lives and time
# Think of the total time
One half-life takes a time $T_{1/2}$. So $n$ half-lives take
: t=n\,T_{1/2}
# Solve for n
:= n=\frac{t}{T_{1/2}}
# Put it into the decay formula
: N=N_0\left(\frac12\right)^{t/T_{1/2}}
.
This formula works for mass and activity too, because both are proportional to the number of nuclei.
## Relation with the decay constant
The decay law is $N=N_0e^{-\lambda t}$, where $\lambda$ is the decay constant.
# Use the meaning of half-life
When $t=T_{1/2}$, $N=\frac{N_0}{2}$:
: \frac{N_0}{2}=N_0e^{-\lambda T_{1/2}}
# Cancel and turn both sides over
: e^{\lambda T_{1/2}}=2
# Take the natural logarithm
: \lambda T_{1/2}=\ln2=0.693
:= T_{1/2}=\frac{0.693}{\lambda}
## Remaining and decayed quantity
- **Remaining quantity:**
: N=N_0\left(\frac12\right)^n
- **Decayed quantity** is what we started with minus what is left:
: N_{decayed}=N_0-N=N_0\left[1-\left(\frac12\right)^n\right]
So the fraction left after 1, 2, 3 and 4 half-lives is $\frac12,\frac14,\frac18,\frac1{16}$, and the fraction decayed is $\frac12,\frac34,\frac78,\frac{15}{16}$.
A radioactive sample never becomes exactly zero in this way, because half of something is always left.
## Example
A sample has a mass of 40 g and a half-life of 3.16 minutes. Find the mass left and the mass decayed after 12.64 minutes.
# Count the half-lives
: n=\frac{12.64}{3.16}=4
# Find the mass left
: m=40\times\left(\frac12\right)^4
: m=\frac{40}{16}=2.5\U{g}
# Find the mass decayed
: 40-2.5=37.5\U{g}
Check by halving step by step: 40 → 20 → 10 → 5 → 2.5 g. That is four halvings, and the answer is the same.
tip: Show the pattern for 1, 2 and 3 half-lives before writing the general formula; that **is** the derivation. Add a small decay curve falling to $\frac{N_0}{2}$, $\frac{N_0}{4}$, $\frac{N_0}{8}$ at equal times.
`);

  E('19-T-CQ-1', R`
idea: In fusion, small nuclei join to make a bigger one and energy comes out. But nuclei are all positive and push each other away, so they must be thrown together at enormous speed. That needs a temperature of millions of degrees, as in the centre of the Sun.
## Nuclear fusion
**The process in which two light nuclei join to form a heavier nucleus, with the release of energy, is called nuclear fusion.**
The best known example is the joining of deuterium and tritium, two heavier forms of hydrogen:
:= {}^{2}_{1}\text{H}+{}^{3}_{1}\text{H}\to{}^{4}_{2}\text{He}+{}^{1}_{0}n+17.6\,\text{MeV}
Two deuterium nuclei can also fuse:
: {}^{2}_{1}\text{H}+{}^{2}_{1}\text{H}\to{}^{3}_{2}\text{He}+{}^{1}_{0}n+3.3\,\text{MeV}
## Where the energy comes from
- Light nuclei have a small binding energy per nucleon. Helium has a much larger one.
- So the mass of the products is **less** than the mass of the nuclei that joined.
- The missing mass $\Delta m$ becomes energy: $E=(\Delta m)c^2$.
In the first reaction 5 nucleons release 17.6 MeV, which is $17.6\div5=3.5$ MeV per nucleon. Fission gives less than 1 MeV per nucleon. So for the same mass of fuel, **fusion gives more energy than fission**.
## Why a very high temperature is needed
# Nuclei repel each other
All nuclei have positive charge. When two of them come close, the electrostatic force pushes them apart strongly.
# They must come extremely close
The strong nuclear force can join them, but it acts only when they are about $10^{-15}$ m apart.
# So they must be very fast
To come so close against the repulsion, the nuclei need a very large kinetic energy.
# Speed comes from temperature
The average K.E. of particles is proportional to the absolute temperature, $\frac32kT$. Enough K.E. is reached only at about $10^7$ K or more. That is why fusion is also called a **thermonuclear reaction**.
.
At this temperature atoms lose their electrons, and the matter becomes a gas of nuclei and electrons called **plasma**. No container can hold it, because every material would melt. Scientists try to hold it with strong magnetic fields.
## Energy of the Sun
The Sun is mostly hydrogen. At its centre the temperature is about 15 million kelvin and the pressure is enormous, so hydrogen nuclei fuse into helium. This happens in steps called the **proton–proton chain**:
# Two protons join
: {}^{1}_{1}\text{H}+{}^{1}_{1}\text{H}\to{}^{2}_{1}\text{H}+{}^{0}_{+1}e+\nu
One proton changes into a neutron and gives out a positive electron and a neutrino ($\nu$).
# Deuterium takes another proton
: {}^{2}_{1}\text{H}+{}^{1}_{1}\text{H}\to{}^{3}_{2}\text{He}+\gamma
# Two helium-3 nuclei join
: {}^{3}_{2}\text{He}+{}^{3}_{2}\text{He}\to{}^{4}_{2}\text{He}+2\,{}^{1}_{1}\text{H}
.
The overall result is that four protons form one helium nucleus:
: 4\,{}^{1}_{1}\text{H}\to{}^{4}_{2}\text{He}+2\,{}^{0}_{+1}e+2\nu+26.7\,\text{MeV}
About 0.7% of the mass of the hydrogen becomes energy. The Sun loses about 4 million tonnes of mass every second in this way, but it is so large that it can go on shining for about 5 billion more years.
## Advantages of fusion
- The fuel is plentiful, because deuterium is found in sea water.
- It gives more energy per kilogram than fission.
- It produces much less dangerous radioactive waste.
tip: Explain the high temperature as a chain of reasons: repulsion, very small distance, large K.E., high $T$. Balance the mass and charge numbers in every equation you write.
`);

  E('19-T-CQ-2', R`
idea: Nobody can say when one particular nucleus will decay, and nothing we do can hurry it. But every nucleus has the same fixed chance per second. With a very large number of nuclei this gives a smooth, predictable fall.
## Radioactive decay
**The process in which an unstable nucleus changes by itself into another nucleus, giving out radiation (alpha, beta or gamma), is called radioactive decay.**
## Why decay is spontaneous
"Spontaneous" means that it happens by itself, without any outside cause.
- The rate of decay does not change with temperature, pressure, light, or electric and magnetic fields.
- It is the same whether the element is pure or part of a chemical compound.
- The reason is that decay happens in the nucleus, and ordinary conditions affect only the outer electrons.
## Why decay is random
"Random" means that it cannot be predicted for a single nucleus.
- We cannot say **which** nucleus will decay next.
- We cannot say **when** a given nucleus will decay. It may decay now or after thousands of years.
- All nuclei of the same kind have the **same probability** of decaying per second, however old they are.
**Evidence:** the count rate of a detector near a source is never perfectly steady. It goes up and down (fluctuates) around an average value, as it should if the decays happen at random.
It is like throwing a large number of dice. We cannot say which dice will show a six, but we know that about one sixth of them will.
## Activity
**The number of nuclei that decay per second is called the activity $A$ of the sample.**
: A=\frac{\text{number of decays}}{\text{time}}
The unit is the **becquerel**: 1 Bq = 1 decay per second.
## Decay constant
# The number of decays depends on the number present
If there are more nuclei, more of them decay in the same time. The number of decays also grows with the time interval:
: \Delta N\propto-N\,\Delta t
The minus sign shows that $N$ is decreasing.
# Put in a constant
:= \Delta N=-\lambda N\,\Delta t
# Solve for the constant
Taking only the size:
: \lambda=\frac{\Delta N/N}{\Delta t}
.
**The decay constant $\lambda$ is the fraction of the nuclei that decay per unit time.** It is also the probability that one nucleus will decay in unit time. Its unit is s$^{-1}$. A large $\lambda$ means a quickly decaying element.
# Write the activity
Divide $\Delta N=-\lambda N\,\Delta t$ by $\Delta t$. The size of the activity is
: A=\lambda N
## Why the decay is exponential
# The rate falls as the sample shrinks
The rate of decay is proportional to the number of nuclei present. As $N$ becomes smaller, fewer nuclei decay each second, so $N$ falls more and more slowly.
# The same fraction decays in equal times
$\lambda$ is constant, so in equal time intervals the **same fraction** of the remaining nuclei decays. For example, starting with 1000 nuclei and losing half in each interval: 1000, 500, 250, 125 and so on.
# Write the law
A quantity that changes by the same fraction in equal times follows an exponential law:
:= N=N_0e^{-\lambda t}
.
$N_0$ is the number of nuclei at $t=0$ and $N$ is the number left after time $t$. Since $A=\lambda N$, the activity falls in the same way: $A=A_0e^{-\lambda t}$.
The graph of $N$ against $t$ is a curve that falls steeply at first and then more and more slowly. It never quite touches the time axis.
## Link with half-life
Putting $N=\frac{N_0}{2}$ in the decay law gives
: T_{1/2}=\frac{0.693}{\lambda}
A large decay constant means a short half-life.
tip: Keep "spontaneous" (nothing outside affects it) and "random" (cannot be predicted) separate, with the fluctuating count rate as evidence. Then go step by step from $\Delta N\propto N\Delta t$ to the exponential law.
`);
})();
