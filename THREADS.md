# Common Threads

What do ten oscillators have in common with the corner in the density of sample skewness?
Both lead us to the ten ways of splitting six labels into two triples. How far can we follow
that coincidence?

The [portfolio](README.md) groups the papers by area. Here we ask what crosses the boundaries.
Sometimes we can match the **labels**. Sometimes, on writing down the equations, we find the
**same variety**. Two quite different problems can ask for the **same invariant**, such as the
least order of a differential equation. And we can trace what one proof uses from another,
from a **technique** that works in both settings to a **theorem** the second proof invokes.

## The Six-Point Icosahedral Carrier

One six-element set is the low-dimensional carrier of most of the Clebsch series, the conference-matrix papers and
the A₅ cubic-threefold and symmetric-fifth-power papers. It is the projective line P¹(𝔽₅) under
A₅ ≅ PSL₂(𝔽₅), equivalently the six Sylow-5 subgroups of A₅ or the six axes of the icosahedron. The
objects on it are classical; what we add is the passage between them. We write S for the conference
matrix (the papers also write B or C) and call the five-dimensional space of vectors of coordinate
sum zero the sum-zero module.

- **The order-six conference matrix.** Up to switching and global negation, the six points carry one
  symmetric conference matrix: a symmetric matrix S with zero diagonal, entries ±1 elsewhere, and
  S² = 5I. The golden idempotents (I ± S/√5)/2 project the six-dimensional coordinate space onto the
  two three-dimensional eigenspaces of S, and I + S/√5 is the Gram matrix of the six axes, which are
  six equiangular lines.
  - [*Reconstructing the Clebsch Code from Its Deep-Hole Syndrome Locus*](ABSTRACTS.md#reconstructing-the-clebsch-code-from-its-deep-hole-syndrome-locus) recovers the conic, its
    polarity and the stabilizer A₅ from the deep-hole locus (the points on no chord of the six-arc)
    of the Clebsch code over 𝔽₁₁, and recovers S up to switching and global negation from
    nearest-codeword ambiguity.
  - [*The Clebsch Cubic: Hitchin's Icosahedral Double Cover and Conference-Matrix Rigidity*](ABSTRACTS.md#the-clebsch-cubic-hitchins-icosahedral-double-cover-and-conference-matrix-rigidity) gives
    four equivalent descriptions of the conference cubic, the cubic of triangle products of S.
  - [*Balanced Cuts of Conference Matrices: Squared-Spectrum Rigidity and Hermitian Holonomy*](ABSTRACTS.md#balanced-cuts-of-conference-matrices-squared-spectrum-rigidity-and-hermitian-holonomy) shows
    that order six is the only nontrivial order of a symmetric conference matrix whose balanced
    exchange spectrum is the same for every cut.
- **The A₅-invariant cubic pencil.** Over a field of characteristic other than 2, 3 and 5, the
  invariant cubic forms on the sum-zero module are spanned by the Segre cubic s = Σ x³ and the
  triangle cubic c of the conference two-graph, so the invariant cubic threefolds form a pencil.
  Over ℂ the pencil and its two chordal members, the cubics singular along a rational normal
  quartic, were found by Pinardin and Zhang.
  - [*Chordal and Conference Cubics: Golden Frame Determinants of the Icosahedral Pencil*](ABSTRACTS.md#chordal-and-conference-cubics-golden-frame-determinants-of-the-icosahedral-pencil) shows that
    the chordal members are 5s ± 3√5·c and that they are the frame determinants of the six axes in
    the two golden eigenspaces.
  - The cubic-threefold papers and the symmetric-fifth-power papers work on this same pencil.
    Because the invariant cubics span only two dimensions, each paper's family is the pencil in
    another parameter. [*The Discriminant Resolvent of the A₅-Cubic Pencil*](ABSTRACTS.md#the-discriminant-resolvent-of-the-a₅-cubic-pencil) and [*Integral Divisor
    Products on the Nonstandard A₅-Invariant Cubic Pencil*](ABSTRACTS.md#integral-divisor-products-on-the-nonstandard-a₅-invariant-cubic-pencil) write it as s + t·c; [*Fano Surfaces of
    Cubic Threefolds and a Rank-Two Selmer Group for the Symmetric Fifth Power of an Elliptic Curve*](ABSTRACTS.md#fano-surfaces-of-cubic-threefolds-and-a-rank-two-selmer-group-for-the-symmetric-fifth-power-of-an-elliptic-curve)
    and the papers that follow it write it as h·s + 3c, so t = 3/h. The chordal members are the two
    members with h² = 5.
    - The first two study the smooth complex members: their intermediate Jacobians, gluing packets
      and universal CH₀-triviality.
    - The symmetric-fifth-power papers build cycles on E⁵ from the Fano surfaces of lines of members
      of the pencil.
  - [*Strength-Two Trades and Transversal Cubic Gates: The Clebsch Cubic-Phase Codes and Their Magic*](ABSTRACTS.md#strength-two-trades-and-transversal-cubic-gates-the-clebsch-cubic-phase-codes-and-their-magic)
    restricts the logical cubic of its code over 𝔽₁₁ to the five-dimensional constituent of A₅ and
    obtains a chordal member of the pencil.
- **Codes on the six points.** The Clebsch code [6,3,4]₁₁ is the code of the Clebsch hexagon, a
  six-arc in PG(2,11) with stabilizer A₅. It returns as the six-point syndrome example of [*Exact
  Transversal Logical Groups of Quantum MDS–CSS Codes*](ABSTRACTS.md#exact-transversal-logical-groups-of-quantum-mdscss-codes) and, viewed over 𝔽₁₂₁, in a corollary of
  [*Frobenius-Equivariant Pair Extension and Robust Repair of Eight-Arcs*](ABSTRACTS.md#frobenius-equivariant-pair-extension-and-robust-repair-of-eight-arcs).
- **The field of eleven elements.** Two theorems single out 𝔽₁₁. It is the only field order
  admitting a six-arc whose uncovered locus is a full conic (the companion to the Clebsch-code
  paper). It is also the only finite field over which the rational points of the singular curve of
  a chordal cubic, a rational normal quartic, are exactly the twelve points that the other members
  of the pencil cut on it; over 𝔽₁₁ these are the twelve points of P¹(𝔽₁₁) (*Chordal and Conference
  Cubics*).
- **Oscillators.** Both systems of [*Noise Chooses Six States: Barrierless Switching of Ten Kuramoto
  Oscillators*](ABSTRACTS.md#noise-chooses-six-states-barrierless-switching-of-ten-kuramoto-oscillators) are indexed by this carrier. Its six oscillators are coupled by a symmetric conference
  matrix of order six, which is S up to switching and relabelling. In the ten-oscillator system,
  write the six selected binary states as columns. Read across any row. Three states give that
  oscillator one sign and three give it the other. Up to reversing signs, each split occurs
  exactly once. All of S₆ acts on these labels by signed permutations of the rows.

## Why the Skewness Density Has a Corner

Where do the same ten rows turn up in a sample? Take six independent readings from one normal
distribution, subtract their mean and divide the resulting vector by its length. Its direction
is uniform on the four-sphere in the sum-zero space. On this sphere the unadjusted skewness is
√6 times the cubic s = Σ xᵢ³. So the directions of zero skewness, with opposite directions
identified, give the real points of the **Segre cubic** itself, the member s = 0 of the pencil above.

At which samples does every small move along the sphere leave skewness unchanged to
first order? The derivatives of s are 3xᵢ². On the zero level the radial
derivative already vanishes, so we need all six squares equal. Centering then forces three
entries of +1/√6 and three of −1/√6. There are twenty ways to choose the three positive
positions. Reversing every sign pairs them off. The ten pairs give the ten nodes of the cubic.
The signs label the oscillators. Their inner products also recover a block of the coupling
matrix, as we show below.

**What do the nodes explain?** Near each of the twenty points skewness rises in two directions
and falls in two. In suitable local coordinates it is the difference of two squared radii.
For a fixed positive difference the first radius must stay away from zero. For a negative
difference the second must. The switch at zero gives the corner. Together the twenty neighbourhoods
account for the drop in slope from 5/12 to −5/12.
The height, 0.68910…, depends on the whole level. Even far from the nodes, a patch where
skewness changes slowly contributes more per unit area than one where it changes quickly.

[A K3 Period for the Density of Sample Skewness at Zero](ABSTRACTS.md#a-k3-period-for-the-density-of-sample-skewness-at-zero)
evaluates that weighted area by parametrizing the Segre cubic. The denominator in the integral
is a quartic. Resolving its five nodes gives a K3 surface. These five belong to the quartic,
and the ten above belong to the cubic.

The same surface appears in
[Reconstructing the Distribution of Sample Skewness at Fixed Sample Size](ABSTRACTS.md#reconstructing-the-distribution-of-sample-skewness-at-fixed-sample-size).
Over the complex numbers, the surface at infinity of every regular six-observation level
is the section of the Segre cubic by Σ xᵢ² = 0. The paper proves it is isomorphic to the
resolved quartic. It also uses the earlier **height theorem**. Continuing the density from
the outer positive interval above the singularity at 1/√2 gives a complex value at zero.
The continuation argument fixes the ratio of its imaginary part to its real part at −√(5/6).
The real part is the height just evaluated, so the earlier theorem fixes the scale of both.

## Four Nodes Give the Limiting Escape Routes

Require the last two coordinates to agree. At a node, choose the common sign positive.
Exactly one of the first four signs is positive. The four choices give four nodes.
In [The Energy Barrier to Synchrony in a Split Square of Kuramoto Oscillators](ABSTRACTS.md#the-energy-barrier-to-synchrony-in-a-split-square-of-kuramoto-oscillators),
the part of this section where the common coordinate is nonzero gives the Cayley cubic
at the critical energy of three rescaled rotations. The four nodes are the four passes out of the well in that limit.

**Why four?** At fixed radius the quadratic cost of the rescaled rotations is fixed.
The remaining cubic term measures skewness in four successive angular differences.
Negative skewness is greatest in magnitude when one difference is −3 and the other
three are +1, up to scale. These four extrema and the six-observation critical samples
above follow from the same calculation in
[Survival of Singularities in Weighted Sample Skewness](ABSTRACTS.md#survival-of-singularities-in-weighted-sample-skewness).
At a constrained critical point every observation solves the same quadratic, so there
are only two values. The physical rotations have different scales. Their differences
have skewness tending to zero at the saddles.

**What do the same four signs determine elsewhere?**

- In the ten-oscillator model they select the four rows where two binary states agree.
  Orient those rows as above. Distinct rows differ in two places, so their inner product
  is two. The conference coupling formula then gives +1 between each pair in this block.
  Squaring the full conference matrix gives 9 times the identity. Subtracting the square
  of the four-row block leaves eigenvalues 8, 8, 8 and 0 for the product of the cut block
  with its transpose. This gives the factor 8/9 in the restoring rates along a switching
  arc. The energy along that arc is flat.
- In [Balanced Cuts of Conference Matrices: Squared-Spectrum Rigidity and Hermitian Holonomy](ABSTRACTS.md#balanced-cuts-of-conference-matrices-squared-spectrum-rigidity-and-hermitian-holonomy),
  the twenty balanced sign vectors are exactly the maximizers of each of three
  degree-three Schur bounds on the six-dimensional cube. Tie the last two controls.
  The same four nodes, with either overall sign, remain as maximizers.

## Residual Information as a Galois Action

We ask of each reconstruction which information is discarded and which must be retained. In three
places, all on the six-point carrier, the information that the data cannot fix is a Galois or
Frobenius orbit, and two different square roots are involved:

- the conference cubic, or the pair of chordal cubics, determines the six points; a single chordal
  cubic is a choice of √5, twisted by the sign of the two-graph (*Chordal and Conference Cubics*);
- global negation S ↦ −S acts as the Frobenius of 𝔽₄ on the natural module of A₅ ≅ SL₂(𝔽₄) inside
  the mod-2 reduction of the lattice D₆∨ (the same paper);
- the five-sheet gluing packet of the pencil consists of three rational sheets and two golden ones.
  The golden pair is the sign cover r² = T, split by the sign of t, and the sign of t is the sign of
  the two-graph, S ↔ −S: the same sign as in the previous item, and not the choice of √5. The two
  chordal cubics are the single fibre of this cover over h² = 5 (*The Discriminant Resolvent of the
  A₅-Cubic Pencil*; *Chordal and Conference Cubics*).

## Elliptic Curves and Level Three

Each smooth member of the A₅-cubic pencil has an elliptic curve attached to it, and this curve joins
the Hodge-theoretic papers to the arithmetic ones. *The Discriminant Resolvent of the A₅-Cubic
Pencil* calls it the elliptic norm axis and computes its j-invariant, (T + 27)(T + 3)³/T. *Fano
Surfaces of Cubic Threefolds …* works with two 3-isogenous curves on the same pencil, of
j-invariants (z + 27)(z + 3)³/z and (z + 27)(z + 243)³/z³; the intermediate Jacobians of its two
cubics are isogenous to fifth powers of an elliptic curve, which is how Fano surfaces give cycles on
E⁵. The parameters satisfy zT = 729, so the norm axis is the second of the two curves. The papers of
the two series do not yet cite each other for this. Level three then runs through the series: the
modular curves X₀(3) and X₀(6) in the resolvent paper, the towers of 3-isogenies in the
Griffiths-group papers, and the level-three exceptional curves.

## From Sample Skewness to Feynman Integrals

How many derivatives does it take to write down a linear differential equation for one
function? The function might be the skewness density between consecutive critical values,
or the uncut sunset Feynman integral as momentum squared varies. The sunset papers work
in two spacetime dimensions with at least two fixed positive masses and unit propagator powers.
Both papers ask for the **least homogeneous linear order** with rational function coefficients.
The invariant makes sense in both problems. Its value depends on the function.

**Why can’t a shorter equation work?** Follow the function around a singularity in the complex
plane and return to the starting point. The function may come back as a different branch.
Every branch still solves the proposed equation. At an ordinary point an equation of order
r has room for only r linearly independent solutions. Both proofs use this count.

- For **six readings**, the density travels with three other quantities in a system of four
  equations. Continue the four together and their branches span the full solution space.
  One independent solution disappears when we keep only the density. That leaves three
  independent branches, and the equation for the slope has order two, giving order three
  for the density.
- For the **sunset integral**, compare each returning branch with the one we started from.
  [The Picard–Fuchs Order of the Two-Dimensional Sunset Pencil](ABSTRACTS.md#the-picardfuchs-order-of-the-two-dimensional-sunset-pencil)
  shows that the differences span the d-dimensional space of closed periods. The integral
  itself adds one more independent solution. The least homogeneous order is d + 1.
  Allow a polynomial on the right-hand side and order d suffices.

The common technique is counting independent branches. Within the sunset series we can
also see exactly which theorems travel.
[Integral Monodromy of the Two-Dimensional Sunset Pencil](ABSTRACTS.md#integral-monodromy-of-the-two-dimensional-sunset-pencil)
uses the closed order d and the geometric realization of the periods from the order paper.
It asks which transformations of the integral lattice arise by varying momentum alone.
[Congruence Images of the Fixed-Mass Sunset Group](ABSTRACTS.md#congruence-images-of-the-fixed-mass-sunset-group)
then uses the lattice generated by translates of a shrinking sphere and the arithmeticity
theorem from *Integral Monodromy*.

**How much can a single modulus tell us?** For five sunset edges with distinct subset sums
of the masses, reduction modulo 48 decides membership in the integral monodromy group.
For seven observations, reduction modulo 30 decides whether an integral isometry can be
matched by skewness monodromy at every modulus. That test detects a larger group, the
congruence closure. It has finite index even though the monodromy group has infinite index.

## Mechanisms Shared across Areas

- **Reconstruction from pairwise data.** The continuation graph of a projective frame, the
  forgetful-map graphs on M₀,ₙ(F), the weighted pair concurrences of the PG(2,13) code and the
  aligned four-sets of a two-graph are small invariants from which the papers recover a field, a
  plane or a switching class.
- **Schur squares.** The codimension of one Schur square decides the transversal logical group in
  *Exact Transversal Logical Groups of Quantum MDS–CSS Codes*; a strength-two trade is a vector
  annihilating all quadratic coordinate products, and the cubic-phase codes are built from such
  trades.
- **Secant defects.** The chord-defect identity of the Clebsch-code paper is the single-arc case of
  the identity in [*Secant Defects with Prescribed Holes: Arcs, Caps, and Matching Designs*](ABSTRACTS.md#secant-defects-with-prescribed-holes-arcs-caps-and-matching-designs).
- **Stabilizer rigidity.** *Exact Transversal Logical Groups of Quantum MDS–CSS Codes* imports the
  theorem of [*Robust Local-Unitary Rigidity of Stabilizer AME States*](ABSTRACTS.md#robust-local-unitary-rigidity-of-stabilizer-ame-states) to exclude non-Clifford
  implementations.

## Recurring Themes

The following patterns recur across the papers. They are resemblances, not identities: no theorem in
the portfolio joins the instances.

- **Conference matrices beyond order six.** A symmetric conference matrix of order n has eigenvalues
  ±√(n−1), and an eigenvector with entries ±1 forces √(n−1) to be an integer. At order six no such
  eigenvector exists; at order ten *Noise Chooses Six States* finds six. That paper also notes that
  the order-six and order-ten Paley signings give zero-energy jammed states of the social-balance
  energy of Marvel, Strogatz and Kleinberg.
- **Hidden fields in reconstruction.** In [*Reconstructing PG(2,13), Its Conic, and Polarity from the
  Minimum Words of a Binary Conic Code*](ABSTRACTS.md#reconstructing-pg213-its-conic-and-polarity-from-the-minimum-words-of-a-binary-conic-code) the binary relation algebra acts on the code through 𝔽₈,
  with a labelling fixed only up to Frobenius. This resembles the 𝔽₄ of the six-point carrier; we
  know no link between the two.
- **Small fields.** The series uses 𝔽₅, 𝔽₇, 𝔽₁₁ and 𝔽₁₃: the six-point action, the two quadratic
  trades B₃/𝔽₇ and H₃/𝔽₁₁ of [*Quadratic Trade Rigidity and Cubic Orientation in Conic Matching
  Quotients*](ABSTRACTS.md#quadratic-trade-rigidity-and-cubic-orientation-in-conic-matching-quotients), the Clebsch code, and the passant-line code. Only for 𝔽₁₁ do the papers prove that the
  field is forced. A classical theorem of Galois is in the background of the first three: 5, 7 and
  11 are the only primes p > 3 for which PSL₂(p) has a subgroup of index p. The papers do not use
  this theorem.
- **Arcs.** Six-arcs, eight-arcs and complete arcs appear in the Clebsch-code paper, in
  *Frobenius-Equivariant Pair Extension and Robust Repair of Eight-Arcs* and in the secant-defect
  papers. Apart from the Clebsch hexagon and the chord-defect identity named above, these share a
  subject and not an object.
- **Selection among equal minima.** In *Noise Chooses Six States* weak noise selects six states from
  a connected set of minimum-energy configurations because their flat basins outweigh the narrow
  arcs. It is the one instance in the portfolio so far.

## What the Threads Are For

We follow these threads for the reasons the README gives. A shared object is a place to look for
small but sufficient invariants and cheap witnesses, and for an exact account of which information
can be discarded and which must be retained. A connection between two areas is a candidate for a
mechanism that can be reused. Worked cases are in
[Examples of Cheap Witnesses](README.md#examples-of-cheap-witnesses); the evidence behind each claim
is described in [VERIFICATION.md](VERIFICATION.md).
