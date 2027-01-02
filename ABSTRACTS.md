# Abstracts and Reading Guides

This companion collects the verbatim abstracts of all papers in the portfolio
(with local LaTeX macros rendered in plain Markdown notation), grouped into the
same areas as [README.md](README.md). Each entry opens with a short
orientation.

- [Algebraic Geometry and Hodge Theory](#algebraic-geometry-and-hodge-theory)
- [Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions](#arithmetic-geometry-cycles-selmer-groups-and-l-functions)
- [Feynman Integrals and Monodromy](#feynman-integrals-and-monodromy)
- [Group Theory: Braids and Matrix Groups](#group-theory-braids-and-matrix-groups)
- [Random Walks and Exact Moments](#random-walks-and-exact-moments)
- [Combinatorics: Graphs, Matrices, and Enumeration](#combinatorics-graphs-matrices-and-enumeration)
- [Approximation and Simulation](#approximation-and-simulation)
- [Exact Sampling Distributions](#exact-sampling-distributions)
- [Dynamical Systems and Networks](#dynamical-systems-and-networks)
- [Finite Geometry, Arcs, and Reed–Solomon Codes](#finite-geometry-arcs-and-reedsolomon-codes)
- [Quantum Information and Linear Recovery](#quantum-information-and-linear-recovery)

---

## Algebraic Geometry and Hodge Theory

### One-Stabilization Irrationality and Hodge Conservation for Fano Threefolds

[PDF](https://tavisrudd.github.io/cubic-stabilization-m1/irrationality_after_one_stabilization.pdf) · [Repository](https://github.com/tavisrudd/cubic-stabilization-m1) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21909943-blue.svg)](https://doi.org/10.5281/zenodo.21909943) · First public deposit 2026-08-12 ([10.5281/zenodo.21909944](https://doi.org/10.5281/zenodo.21909944))

[Visual guide](https://tavisrudd.github.io/cubic-stabilization-m1/visual_proof/guide.pdf) · [Compare the proofs](https://tavisrudd.github.io/cubic-stabilization-m1/visual_proof/comparison/guide.pdf) · [Applications](https://tavisrudd.github.io/cubic-stabilization-m1/visual_proof/afterwards/guide.pdf) · [Core cubic proof, 25 August 2026](https://doi.org/10.5281/zenodo.22088961)

Can one extra parameter make an irrational cubic threefold rational? Multiply by `P¹` and a new difficulty appears. A birational change can now involve blowing up a whole surface. The proof picks out generalized eigenspaces of quantum multiplication to which points, curves and surfaces all contribute zero. The resulting test detects irrationality even after we add the parameter, across all nine irrational families of smooth complex Fano threefolds of Picard rank one.

> **Abstract.** We prove that X × P¹ is irrational for every smooth complex cubic threefold X. More generally, for every smooth complex Fano threefold of Picard rank one, X × P¹ is rational if and only if X is rational. The proof constructs numerical birational invariants of fourfolds from selected generalized eigenspaces of quantum multiplication. The key step is to show that points, curves, and surfaces contribute zero to these invariants in the quantum blowup formula. Weak factorization then gives birational invariance, and quantum product calculations determine the invariants after product with P¹. For the nine irrational families, a refinement retaining Hodge structures shows that birationality of X × P¹ and Y × P¹ forces an isomorphism of their rational third cohomology as Hodge structures. The numerical irrationality proofs are independent of this refinement.

---

### Two-Variable Rationalization and Sharp Stabilization of Cubic Threefolds

[PDF](https://tavisrudd.github.io/cubic-stabilization-irrationality/cubic_stabilization_irrationality.pdf) · [Repository](https://github.com/tavisrudd/cubic-stabilization-irrationality) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21937490-blue.svg)](https://doi.org/10.5281/zenodo.21937490) · First public deposit 2026-08-14 ([10.5281/zenodo.21937491](https://doi.org/10.5281/zenodo.21937491))

[Visual guide](https://tavisrudd.github.io/cubic-stabilization-irrationality/visual_proof/guide.pdf)

Combined with the one-stabilization lower bound above, this paper shows that stabilization level two is sharp: an explicit three-parameter family of smooth cubic threefolds becomes rational after `× P²`, and a rational pencil yields infinitely many pairwise nonbirational irrational fourfolds `X_t × P¹` whose second stabilizations `X_t × P²` are all rational.

> **Abstract.** We construct a three-parameter family of smooth cubic threefolds whose least rational stabilization has dimension two over every extension of their characteristic-zero ground field. The construction rests on a surface theorem: every stably rational smooth quartic del Pezzo surface becomes rational after multiplication by the affine plane. A saturated rank-three subtorus of the projective Cox model has rational quotient, and equivariant torsor splitting leaves a rational two-dimensional torus. The cubic lower bound is supplied by the one-stabilization irrationality theorem. In an explicit rational pencil, we decompose intermediate Jacobians up to geometric isogeny into five elliptic factors and compute their potential toric ranks. These ranks separate a positive-density set of squarefree integral parameters. Hodge conservation then gives infinitely many pairwise nonbirational irrational fourfolds, each rational after one further projective-line factor. The rationalization and arithmetic calculations are independent of the two companion obstruction theorems.

---

### Theta Reconstruction of Cubic Threefolds and Their Degenerations

[PDF](https://tavisrudd.github.io/cubic-theta-notes/main.pdf) · [Repository](https://github.com/tavisrudd/cubic-theta-notes) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25111797-blue.svg)](https://doi.org/10.5281/zenodo.25111797) · First public deposit 2026-12-12 ([10.5281/zenodo.25111798](https://doi.org/10.5281/zenodo.25111798))

These working notes distinguish the local branches of a period image from the cubic limits they determine. For a general smooth plane quartic the two ways of ordering a bitangent’s contacts give the same limiting cubic. The reconstruction and normalization arguments are provisional.

> **Abstract.** How much of a singular cubic threefold can one recover from a limit of intermediate Jacobians? We study the cubic Taylor term of a theta function after rescaling it at the boundary. We give working arguments for an open immersion on the nodal locus and describe how to recover cubics with one or two cusps and additional nodes. For two labelled elliptic tails and a general smooth plane quartic, the calculation gives 56 marked local branches, one for each choice of a bitangent and one of its two contacts. We track the choices as the quartic acquires nodes. Near the Segre cubic we give an isogeny criterion in seven period directions and an argument for stable birational rigidity of a very general member of a specific nine-dimensional family among smooth cubic threefolds. Other sections treat minimal curve classes and a tangent cone at a product of five elliptic curves.

---

### Integral Divisor Products on the Nonstandard A₅-Invariant Cubic Pencil

[PDF](https://tavisrudd.github.io/cubic-stabilization-m1/companions/six-axis-cubic-pencil/six_axis_cubic_pencil.pdf) · [Repository](https://github.com/tavisrudd/cubic-stabilization-m1) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21909943-blue.svg)](https://doi.org/10.5281/zenodo.21909943) · First public deposit 2026-08-12 ([10.5281/zenodo.21909944](https://doi.org/10.5281/zenodo.21909944))

Universal `CH₀`-triviality is necessary for stable rationality, yet here it coexists with first-stabilization irrationality: every smooth member of this non-isotrivial `A₅`-invariant cubic pencil is universally `CH₀`-trivial while its product with `P¹` remains irrational.

> **Abstract.** We study the nonstandard A₅-invariant pencil of smooth cubic threefolds. A six-axis polarization identifies its exotic two-primary gluing packet and constrains odd-degree product decompositions of the intermediate Jacobian. An all-degree integral graph-saturation theorem then proves algebraicity of the primitive minimal class for every smooth member. Consequently every member is universally CH₀-trivial. The family is non-isotrivial, and all but its Fermat point lie outside both the separated-variable locus and the explicit coprime-degree family of Yang–Yu–Zhu. Combined with the one-stabilization theorem for cubic threefolds, this gives a non-isotrivial family whose products with P¹ are universally CH₀-trivial and irrational.

---

### The Discriminant Resolvent of the A₅-Cubic Pencil

[PDF](https://tavisrudd.github.io/cubic-gluing-resolvent/cubic_gluing_resolvent.pdf) · [Repository](https://github.com/tavisrudd/cubic-gluing-resolvent) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22051120-blue.svg)](https://doi.org/10.5281/zenodo.22051120) · First public deposit 2026-08-22 ([10.5281/zenodo.22051121](https://doi.org/10.5281/zenodo.22051121))

Identifies the five-sheet packet of stable principal gluing kernels on the nonstandard `A₅`-invariant cubic pencil with the root and discriminant resolvents of the ordered two-torsion torsor on its elliptic norm axis, with the level-six modular diagram, exact monodromy, and chordal boundary geometry.

> **Abstract.** The nonstandard A₅-invariant pencil of cubic threefolds carries a five-sheet packet of stable principal gluing kernels: three rational and two golden. We identify it with the two proper quotients of the ordered E[2]-torsor on the actual elliptic norm axis: the rational triple is the root cover, and the golden pair is its sign, or discriminant, cover. For the signed cubic parameter t, put T = 81t². The norm-axis period is j = (T + 27)(T + 3)³/T; the root and sign resolvents are X₀(6) and r² = T, and their common Galois closure belongs to Γ₀(3) ∩ Γ(2). Pullback to the signed cubic line splits the sign cover and turns the root cover into a cyclic A₃-splitting cover, ramified exactly over the fibres with five A₂-points. We separate the modular cusps from the other cubic degenerations and show that the Jacobian of the chordal hyperelliptic limit is isogenous to an elliptic fifth power at the same modular value.

---

### The Clebsch Cubic: Hitchin's Icosahedral Double Cover and Conference-Matrix Rigidity

[PDF](https://tavisrudd.github.io/clebsch-passages/clebsch_passages.pdf) · [Repository](https://github.com/tavisrudd/clebsch-passages) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21682515-blue.svg)](https://doi.org/10.5281/zenodo.21682515) · First public deposit 2026-07-29 ([10.5281/zenodo.21682516](https://doi.org/10.5281/zenodo.21682516))

Determines the exact arithmetic equation `z² = 5J₀` of Hitchin's icosahedral incidence cover, tracks the resulting conference cubic through four equivalent operator descriptions and degree-six harmonics, and independently proves exchange-spectrum rigidity and sharp two-graph reconstruction from aligned four-sets.

> **Abstract.** Let $H$ be the rational seven-space of harmonic cubics. Hitchin’s icosahedral incidence variety is generically a degree-two cover of $\mathbf P(H)$. We prove three groups of results. First, its function field is $\mathbf Q(\mathbf P(H))(\sqrt{5J_0})$, where $J_0$ is the rational equation of the reduced branch sextic normalized by $\iota_t^*J_0=16\sigma_3^2$ on the Clebsch chart. The complete reduced fibre over $[xyz]$ has residue algebra $\mathbf Q(\sqrt5)$ and determines the twist; the finite Stein algebra is $\mathcal O\oplus\mathcal O(-3)$ with $z^2=5J_0$.
>
> Second, after an ordering, chart lift, outer labels, and Petersen labels are fixed as a marking datum, the two sheets correspond to the marked conference pairs $(C,Z)$ and $(-C,-Z)$; the sheet alone supplies none of that marking. The triangle-product cubic and its six outer translates admit four equivalent descriptions—triangle-product formula, middle-exterior diagonal, commutator Pfaffian, and oriented spectral-block determinant—giving the signed Joubert–Segre–Igusa–Clebsch chain. For a real symmetric zero-diagonal matrix with nonzero off-diagonal entries, nonzero proportionality of its commutator Pfaffian to its triangle cubic forces $n=6$ and $A^2=\lambda I$. In the equal-modulus case this identifies the pentagon conference class up to scale, switching, and relabelling. Under the marked Petersen pair-sum comparison, the degree-six zonal-harmonic cubic restricts exactly to $-784000\sigma_3/1247103$: a relative sign comparison between cubics on different spaces, not an identification of their ambient harmonic representations.
>
> Third, independently of Hitchin’s cover, cut-independence of the balanced exchange spectrum singles out order six. For $n\geq7$, the single bit recording whether each four-set is aligned reconstructs every two-graph up to complement, and the bound is sharp; hence the determinant-$(-3)$ four-blocks recover every symmetric conference signing of order at least ten up to switching and global negation. The characteristic-zero incidence theorem is independent of the unresolved problem of determining the exact finite set of primes over which the geometric incidence comparison spreads out.

---

### Chordal and Conference Cubics: Golden Frame Determinants of the Icosahedral Pencil

[PDF](https://tavisrudd.github.io/chordal-conference-reconstruction/chordal_conference_reconstruction.pdf) · [Repository](https://github.com/tavisrudd/chordal-conference-reconstruction) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21895530-blue.svg)](https://doi.org/10.5281/zenodo.21895530) · First public deposit 2026-08-12 ([10.5281/zenodo.21895531](https://doi.org/10.5281/zenodo.21895531))

Identifies the `A₅`-invariant cubic pencil on six points in every characteristic other than 2, 3 and 5: it is spanned by the Segre cubic and the six-nodal conference cubic, its two chordal members are `5s ± 3√5·c`, and each is the determinant of the frame of the six icosahedral axes in an eigenspace of the conference matrix. The conference cubic or the chordal pair reconstructs the six points and the group; the choice of one chordal cubic is a residual `C₂`-torsor, a square root of 5 twisted by the sign of the two-graph. In characteristic zero a Gröbner-basis computation shows that the only other singular members are two `5A₂`-cubics, and gives the orders of the discriminant on the pencil.

> **Abstract.** Let A₅ act transitively on a six-element set Ω, and let A be the five-dimensional module of vectors of coordinate sum zero over a field of characteristic other than 2, 3 and 5. We prove that the invariant cubic forms on A are spanned by the Segre cubic s = Σ x_ω³ and the triangle cubic c of the invariant conference two-graph, and that the chordal members of this pencil, the cubics singular along a rational normal quartic found over ℂ by Pinardin and Zhang, are exactly 5s ± 3√5·c. The mechanism is the golden idempotent (I + S/√5)/2 of the conference matrix S: the chordal cubics are the determinants of the frame operators of the six icosahedral axes in the two eigenspaces of S, and c is the determinant of the cross frame between them. The conference cubic, whose singular points are six nodes, has automorphism group S₅ and determines the six points, the group and the pencil; so does the pair of chordal cubics, but not a single one, and the choice between the two is a choice of √5 twisted by the sign of the two-graph, a residual C₂-torsor. In characteristic zero the singular members of the pencil are s, c, the two chordal members and two members with five A₂-singularities; this last statement rests on a Gröbner-basis computation.

---

### Equivariant Pfaffian Presentations of the Icosahedral Cubic Pencil

[PDF](https://tavisrudd.github.io/icosahedral-cubic-pencil/icosahedral_cubic_pencil.pdf) · [Repository](https://github.com/tavisrudd/icosahedral-cubic-pencil) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25031479-blue.svg)](https://doi.org/10.5281/zenodo.25031479) · First public deposit 2026-12-10 ([10.5281/zenodo.25031480](https://doi.org/10.5281/zenodo.25031480))

The sixth paper of the Clebsch series: the pencil that carries the earlier papers' cubics, with its equivariant Pfaffian presentations counted by a torsor of order three and placed on the modular curve `X₀(3)`.

> **Abstract.** The cubic threefolds invariant under the icosahedral group A₅, acting irreducibly on ℙ⁴, form a pencil, spanned by the Segre cubic and the six-nodal conference cubic and containing the Fermat and Klein cubics. We prove that every member is the Pfaffian of a skew matrix of linear forms equivariant for the binary icosahedral group, as Ballard, Duncan and Zhang expected; this gives a second proof that the smooth members are A₅-unirational. A smooth member has exactly three such presentations, and the number three is arithmetic: the presentations form a torsor under the A₅-fixed part of the intermediate Jacobian, a group of order three with the Galois structure of the kernel of a three-isogeny of elliptic curves parametrized by the modular curve X₀(3). The intermediate Jacobian is isogenous to the fifth power of one of these curves. We locate the Fermat and Klein cubics at two Galois orbits of CM points. For any finite list of nonzero rational parameters t up to sign, we prove that one suitably chosen prime distinguishes all the corresponding members by point count.

---

### Ramification and Integral Products of Divisors on Abelian Varieties

[PDF](https://tavisrudd.github.io/cm-divisor-threshold/cm_divisor_threshold.pdf) · [Repository](https://github.com/tavisrudd/cm-divisor-threshold) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24785809-blue.svg)](https://doi.org/10.5281/zenodo.24785809) · First public deposit 2026-12-03 ([10.5281/zenodo.24785810](https://doi.org/10.5281/zenodo.24785810))

Which divisor products are integral Hodge generators is decided, in every degree, by how primes ramify in the real multiplication field.

> **Abstract.** Let A be a complex abelian variety with maximal-order real or complex multiplication and the full Hodge group. In codimension k, divided powers of divisors generate the integral Hodge classes. Ordinary divisor products have index divisible by a prime p exactly when k ≥ p and some ramification index of the real field above p is at least p. The proof identifies the local Hodge lattice with a multiplier ring of an exterior power and the product image with a symmetric-group transfer ideal. In top degree, the index is the content of the polarized field norm. We also determine the odd-prime support of the divisor-product index in codimensions two and three on powers of simple sextic CM threefolds. For the Jacobian of y² = x⁷ − 1, a computer-assisted calculation and integral Fourier correspondences prove the integral Hodge conjecture in every degree on its cube.

---

### The Integral Hodge Conjecture in Codimension at Most Four for Products of Elliptic Curves

[PDF](https://tavisrudd.github.io/elliptic-integral-hodge/elliptic_integral_hodge.pdf) · [Repository](https://github.com/tavisrudd/elliptic-integral-hodge) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24770027-blue.svg)](https://doi.org/10.5281/zenodo.24770027) · First public deposit 2026-12-03 ([10.5281/zenodo.24770028](https://doi.org/10.5281/zenodo.24770028))

Rational Hodge classes on products of elliptic curves are known to be algebraic; this paper treats integral classes, where products of divisors already fall short on four factors, and supplies the missing classes from balanced abelian subvarieties.

> **Abstract.** Let A be a product of complex elliptic curves. We prove that every integral Hodge class of codimension at most four on A, and every integral Hodge class of dimension at most four, is algebraic. The integral Hodge conjecture holds on A in every degree when each isogeny class without complex multiplication occurs at most nine times among the factors, and on every power of a product of four elliptic curves. Products of divisors do not suffice. The missing classes are Künneth projections of abelian subvarieties, and a balancing lemma shows that the primitive generator of the rational line of such a projection is again the projection of an abelian subvariety of the same product. The proof in codimension four combines two families of abelian fourfolds, one of them attached to points of a twisted cubic, and reads their divisibility at each prime off the Bruhat–Tits tree. We determine when products of divisors generate locally, in terms of the tree, and we construct products on which the middle Hodge lattice modulo products of lower-degree classes is cyclic of arbitrarily large order at one fixed prime. The first open case is a block of ten factors in one isogeny class without complex multiplication, in codimension five.

---

### Integral Cohomology and Modular Decomposition for the Theta Divisor of a Cubic Threefold

[PDF](https://tavisrudd.github.io/blown-up-theta-lattice/blown_up_theta_lattice.pdf) · [Repository](https://github.com/tavisrudd/blown-up-theta-lattice) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22036585-blue.svg)](https://doi.org/10.5281/zenodo.22036585) · First public deposit 2026-08-21 ([10.5281/zenodo.22036586](https://doi.org/10.5281/zenodo.22036586))

If twice a class lies in the Lefschetz image, must the class itself lie there? In the middle lattice of the theta divisor of a smooth complex cubic threefold, there are ten independent ways for this to fail. A different prime turns up when we resolve the singularity. One map between copies of `Z` multiplies by `−3`, so it vanishes modulo three.

> **Abstract.** Let $\Theta$ be the theta divisor of the intermediate Jacobian of a smooth complex cubic threefold, and let $\sigma:M=\mathrm{Bl}_0\Theta\to\Theta$ be its resolution. We compute the integral middle lattice $IH^3(\Theta,\mathbf Z)$: it is free of rank $130$, and its Lefschetz saturation quotient is $(\mathbf Z/2)^{10}$. The Fano difference map identifies the glue and its dual escape lattice. We determine $R\sigma_*\mathbf Z_M[4]$, split off two point objects over $\mathbf Z$ and prove that the residual perverse factor has central map $\mathbf Z\xrightarrow{-3}\mathbf Z$. It acquires a third point summand after inverting three, but none integrally; modulo three it becomes length-three uniserial. Finally, we lift the local order-three link class to an infinite-order Fano class and prove that ordinary and intersection cohomology agree in degrees at least four. The factor three also forces relative hard Lefschetz to fail modulo three.

---

### Standard Flips of Discrepancy One: Extremal J-Normalization and the Meijer Aperture at ν = 1

[PDF](https://tavisrudd.github.io/discrepancy-one-flips/discrepancy_one_flips.pdf) · [Repository](https://github.com/tavisrudd/discrepancy-one-flips) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21924798-blue.svg)](https://doi.org/10.5281/zenodo.21924798) · First public deposit 2026-08-13 ([10.5281/zenodo.21924799](https://doi.org/10.5281/zenodo.21924799))

A source-local repair extending Shen and Shoemaker's extremal quantum-spectrum and Gamma-class theorem to the omitted discrepancy-one range `r = s + 1`, `s ≥ 1` (which includes every codimension-two blow-up), by proving Givental-cone membership and supplying the valid `ε = 1/2` Barnes sector at `ν = 1`.

> **Abstract.** Shen and Shoemaker compute the extremal quantum spectrum of a standard flip X ⇢ X' with exceptional locus P(V) ⊂ X, rank V = r, rank V' = s, and show that the Gamma-class decomposition of H*(X) attached to the Belmans–Fu–Raedschelders semiorthogonal decomposition is a decomposition into asymptotic classes. Their Theorem 4.4, which identifies an explicit hypergeometric series with the extremal J-function of the local model, assumes r−s > 1; their Remark 4.5(3) asserts that for r−s ≤ 1 the series is not J-normalized; and the Barnes asymptotic expansion of their Section 7 is applied under the same inequality. Their Theorem 1.2 is printed only for r−s > 1, while their Theorems 1.4, 9.9 and 9.14 and their Corollary 1.5 are stated in a range that includes blow-ups. The printed proof chain for these later statements does not reach the discrepancy-one case r = s + 1, s ≥ 1, which contains every codimension-two blow-up.
>
> We supply the two missing steps. First, the degree-d summand of their formula (35) has z-order at most 1−s−(r−s)d; for r = s + 1 and s ≥ 1 this is at most −1 for every d ≥ 1, so the series is z1 + t̄ + O(z⁻¹), with 1 the unit class and t̄ = t + ln(q)c₁(T) the extremal parameter; no mirror-map correction arises, and uniqueness of the J-slice of Givental's cone identifies the series with the extremal J-function. We prove the cone membership that this uses instead of quoting Remark 4.5(3) for it, whose printed attribution passes through a lemma of their Section 9 that presupposes Theorem 4.4: for split bundles it follows from Brown's toric-fibration theorem together with the twisted theory of Coates and Givental, in the form proved by Coates, Corti, Iritani and Tseng, and the general case follows by a flag-bundle pullback and a deformation to the associated graded. None of these inputs restricts r−s. The only remaining formal failure of the normalization is the degenerate endpoint (r,s) = (1,0), whose point fibres contain no extremal line. Second, at ν := r−s = 1 the sector printed after their Lemma 7.4 is unavailable: their own Theorem A.1 is valid on |arg t| < (ν+ε)π with ε = 1 only for ν > 1 and ε = 1/2 at ν = 1. The correct ε = 1/2 sector is still an open sector about the nonzero-eigenvalue ray, and the later argument uses the expansion only along that ray. Once these repaired inputs are supplied, their Sections 9.1–9.4 impose no further restriction on the discrepancy, and Theorems 1.2, 1.4, 9.9 and 9.14 and Corollary 1.5 extend to every standard flip with r = s + 1 and s ≥ 1. No other part of the standard-flip argument is altered: the correction is confined to the J-normalization of the extremal hypergeometric series and to the Barnes aperture at ν = 1.

---

### Hodge Atoms as Occurrence-Indexed Marker Ledgers

[PDF](https://tavisrudd.github.io/hodge-atom-marker-ledger/hodge_atom_marker_ledger.pdf) · [Repository](https://github.com/tavisrudd/hodge-atom-marker-ledger) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22036390-blue.svg)](https://doi.org/10.5281/zenodo.22036390) · First public deposit 2026-08-21 ([10.5281/zenodo.22036391](https://doi.org/10.5281/zenodo.22036391))

Isolates the formal categorical mechanism behind abstract Hodge atoms—making occurrence multiplicity, effectivity, and the exact boundary between quantum-cohomological providers and the one-step rank-two bundle obstruction explicit.

> **Abstract.** Hodge atoms are defined from connected components of the reduced unramified Euler spectral cover of a maximal non-archimedean A-model F-bundle, followed by elementary identifications supplied by disjoint unions, blowups, and projective bundles. We isolate the categorical mechanism behind this construction. Expanding the degree of each spectral component into labelled occurrences, we form the thin groupoid generated by the elementary correspondences and the free commutative monoid on its connected components. Its universal fold recovers the Hodge-atom chemical formula, makes the three operation laws formal, and separates the abstract atom quotient from the generally coarser quotient by isomorphism of geometric atomic F-bundles. Killing the generators carried in dimension at most d − 2 gives an effective quotient in which weak factorization makes the ledger birationally invariant for smooth projective d-folds. As a one-step consequence, if an atom of a smooth n-fold cannot be carried in dimension at most n − 1, then every rank-two projective bundle carrying that occurrence is irrational. All quantum-cohomological comparison results enter only through an explicit provider record.

---

### Framed Formal Monodromy of Cubic Threefolds

[PDF](https://tavisrudd.github.io/cubic-stabilization-m1/companions/cubic-framed-monodromy/cubic_framed_monodromy.pdf) · [Repository](https://github.com/tavisrudd/cubic-stabilization-m1) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21909943-blue.svg)](https://doi.org/10.5281/zenodo.21909943) · First public deposit 2026-08-12 ([10.5281/zenodo.21909944](https://doi.org/10.5281/zenodo.21909944))

Keeps the refined framed-monodromy count `ν₆` and its two unresolved comparison hypotheses cleanly separated from the unconditional one-stabilization proof.

> **Abstract.** We define a framed formal-monodromy count ν₆ for the numerical small even quantum connection and compute ν₆(X) = 2 and ν₆(X × P¹) = 4 for every smooth cubic threefold. The calculation and product formula are unconditional. Under an explicit reconstruction-tail hypothesis, the count satisfies blowup and projective-bundle formulas; under a separate residual divisor-tagging hypothesis for the remaining surface centers, it is birationally invariant through dimension four. These hypotheses give a conditional second proof of one-step irrationality and the conditional identity ν₆(V) = 2 for prime Fano threefolds of genus eight. We isolate the exact comparison statements still needed to make the refinement unconditional. A strictly admissible specialization on F₁ shows why the tagging hypothesis must be restricted to actual center maps.

---

## Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions

### The Rational Exceptional Fibres of the Binary Five-Edge Sunset Pencil

[PDF](https://tavisrudd.github.io/sunset-rational/sunset-rational.pdf) · [repo](https://github.com/tavisrudd/sunset-rational) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25811287-blue.svg)](https://doi.org/10.5281/zenodo.25811287) · First public deposit 2026-12-30 ([10.5281/zenodo.25811288](https://doi.org/10.5281/zenodo.25811288))

Equal coefficients explain four elliptic summands. The question is whether the Galois image can also drop when the six coefficients are distinct.

> **Abstract.** We prove that the dyadic Galois image on the full third cohomology of the five-edge sunset pencil with masses 1, 2, 4, 8, 16 is open in $\mathrm{GSp}_{12}(\mathbf{Q}_2)$ at every smooth rational parameter except 4, 16, 64, 256. At these four parameters an elliptic curve contributes a two-dimensional summand. We label vanishing cycles by signed sums of the masses and use their intersections to turn failure of an inertia test into a finite set of rational unit equations. The proof is computer-assisted and imposes no height bound on the parameter.

---

### Infinite-Dimensional Griffiths Groups of E³ for Cofinitely Many Bounded-Degree j-Invariants

[PDF](https://tavisrudd.github.io/sym3-griffiths-cofinite/sym3_griffiths_cofinite.pdf) · [Repository](https://github.com/tavisrudd/sym3-griffiths-cofinite) · [DOI](https://doi.org/10.5281/zenodo.24956772) · First public deposit 2026-12-07 ([10.5281/zenodo.24956773](https://doi.org/10.5281/zenodo.24956773))

For each degree bound, only finitely many j-invariants of that degree or lower are excluded from the infinite-dimensionality theorem for one-cycles on E³ over ℚ̄. A separate argument proves infinite-dimensionality for j = 13027640977/21609 without Cadoret’s specialisation theorem or Serre’s open image theorem.

> **Abstract.** We prove that for every integer d ≥ 1, there exists a finite set Φ_d ⊂ Q̄ such that the rational Griffiths group of one-cycles Griff¹(E³_Q̄) ⊗ Q is infinite-dimensional for every elliptic curve E over Q̄ with [Q(j(E)) : Q] ≤ d and j(E) ∉ Φ_d; in particular, dim_Q Griff¹(E³_Q̄) ⊗ Q = ∞ for all but finitely many rational j-invariants, without local valuation, sign, or Galois-image hypotheses. We also prove unconditionally that dim_Q Griff¹(E³_Q̄) ⊗ Q = ∞ for the explicit rational j-invariant j = 13027640977/21609 = 2353³/(3² · 7⁴), using neither Cadoret's specialisation theorem nor Serre's open image theorem. The general theorem compares the two sibling branches of a Landen 2-isogeny step on a finite cover, specialises the resulting generic independence via Cadoret's theorem, and separates arbitrarily many classes along a periodic 2-isogeny tower using independent 17-adic and 2-adic Frobenius conditions, while the explicit example aligns periodicity and norm separation at a single Chebotarev prime.

---

### Simultaneous Elliptic Descent for Adjacent Odd Symmetric Powers

[PDF](https://tavisrudd.github.io/adjacent-odd-descent/main.pdf) · [Repository](https://github.com/tavisrudd/adjacent-odd-descent) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25824231-blue.svg)](https://doi.org/10.5281/zenodo.25824231) · First public deposit 2026-12-31 ([10.5281/zenodo.25824232](https://doi.org/10.5281/zenodo.25824232))

Adjacent odd symmetric powers share an elliptic descent. At five a curve of conductor 162 gains four ranks while both residual finite Selmer groups vanish.

> **Abstract.** Two adjacent odd symmetric powers of the residual representation of an elliptic curve admit a common descent at a supersingular prime. Polynomial interpolation detects the elliptic classes coming from the pair. Reciprocity compares their local condition with the Bloch–Kato condition. For degrees $2k+1$ and $2k-1$ the local cost is $k$. Each independent direction detected by the first $k$ logarithm coefficients on the paired image lowers the resulting upper bound by two. For the fifth and third powers, rank two on three inverse-character coefficients determines both finite localization ranks modulo their first ramification lines. At five we apply the one-coefficient test to the cubic and linear powers of a curve of conductor 162. We prove a rank increase of four over the quadratic intermediate field. Using the Riemann hypothesis for Dedekind zeta functions, we prove that both residual finite Selmer groups vanish. We also study a transfer to a nonsplit torus and prove finiteness of a reconstruction problem at seven for each fixed nonconstant slope.

---

### Tamagawa Factors of Odd Symmetric Powers at Ordinary Primes

[PDF](https://tavisrudd.github.io/ordinary-tamagawa/ordinary_tamagawa.pdf) · [Repository](https://github.com/tavisrudd/ordinary-tamagawa) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25871722-blue.svg)](https://doi.org/10.5281/zenodo.25871722) · First public deposit 2027-01-01 ([10.5281/zenodo.25871723](https://doi.org/10.5281/zenodo.25871723))

Doubling a point modulo nine distinguishes two lifts of the same ordinary curve. The correction to the factorial product depends on whether the local ordinary sequence splits modulo the prime.

> **Abstract.** We compute the local Bloch–Kato factor at an odd prime of good ordinary reduction for every centrally twisted odd symmetric power of an elliptic curve. In the symmetric quotient lattice with the Néron monomial measure, the factor is a product of factorial norms times a power of the prime. The degree and the residual ordinary representation determine the exponent. For the fifth power at three, two curves with the same reduction give factors 9 and 1. For the seventh power the factor can be 1/3. These examples disprove the good reduction guess of Dummigan and Watkins.

---

### Symmetric-Fifth Cycles beyond Solvable Extensions

[PDF](https://tavisrudd.github.io/sym5-artin-cycles/sym5_artin_cycles.pdf) · [Repository](https://github.com/tavisrudd/sym5-artin-cycles) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25890289-blue.svg)](https://doi.org/10.5281/zenodo.25890289) · First public deposit 2027-01-02 ([10.5281/zenodo.25890290](https://doi.org/10.5281/zenodo.25890290))

Squared Frobenius fixes every index but reverses the signs of some cycles. The signs separate the coordinates of an entire orbit.

> **Abstract.** Let E/ℚ be a non-CM elliptic curve with good supersingular reduction at 29. In the symmetric fifth of E, the rational Griffiths group still has infinite rank after quotienting by all classes defined over solvable extensions. We construct projected Fano cycles whose Abel–Jacobi images realize absolutely irreducible signed permutation representations of unbounded dimension, even modulo 29. Each dual Artin twist has a Bloch–Kato class primitive at 29. All the signed splitting fields have the same completion there, the unramified quartic extension of ℚ₂₉ with √29 adjoined. On a constructed lattice of rank d, one fixed divided period evaluated at d places recovers every coefficient integrally. At a single place the full local finite condition has dimension only 24.

### Bounded Exponent and Unbounded Stabilization in Ordinary Symmetric Powers

[PDF](https://tavisrudd.github.io/ordinary-symmetric-stabilization/ordinary_symmetric_stabilization.pdf) · [Repository](https://github.com/tavisrudd/ordinary-symmetric-stabilization) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25887071-blue.svg)](https://doi.org/10.5281/zenodo.25887071) · First public deposit 2027-01-02 ([10.5281/zenodo.25887072](https://doi.org/10.5281/zenodo.25887072))

The last étale quotient can make a Kummer class disappear long after the map on coefficients has stabilized. The canonical lift admits another quotient at every depth.

> **Abstract.** Two lifts of the same ordinary elliptic curve over 𝔽₃ can have Tate modules congruent to arbitrarily high precision and still give groups of different orders, 3⁸ and 3⁹, both killed by nine. The group consists of local Bloch–Kato classes in the centrally twisted thirteenth symmetric power killed by the primitive polarization and by some isogeny with étale kernel of 3-power order. We prove discontinuity of its order at the canonical lift. For every odd prime p and positive odd degree N, we determine the elementary divisors and the sharp stabilization threshold at nonanomalous ordinary reduction over ℚₚ. At any good ordinary prime, consider a chain of e > a ≥ 1 degree-p isogenies with étale kernels over ℤₚ. On pᵃ-torsion the kernel is constant from step a through step e − 1. The last step adds at most one factor of order p. It does so precisely when the reduction is anomalous, the ordinary sequence on the final curve’s p-torsion is nonsplit, and N > 1 satisfies N ≡ 1 (mod 2p(p − 1)).

---

### Ninth Symmetric Powers in the Conductor 35 Isogeny Class

[PDF](https://tavisrudd.github.io/sym9-35a3-sha/sym9_35a3_sha.pdf) · [Repository](https://github.com/tavisrudd/sym9-35a3-sha) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25881124-blue.svg)](https://doi.org/10.5281/zenodo.25881124) · First public deposit 2027-01-01 ([10.5281/zenodo.25881125](https://doi.org/10.5281/zenodo.25881125))

Along the two degree-three isogenies the groups have orders 3², 3¹⁴ and 3²⁹. At the last curve a new summand of order three lies outside the forward image and dies under the reverse isogeny.

> **Abstract.** We determine the 3-primary Bloch–Kato groups for the ninth symmetric powers of the three elliptic curves in the conductor 35 isogeny class. For the symmetric quotient lattices with twist −4 their orders are 3², 3¹⁴ and 3²⁹. We give the cyclic summands and both maps across each isogeny in simultaneous bases. A pure cubic descent and a failed lift modulo nine give the first group. Two changes of lattice determine the other orders. The defect of the integral alternating form bounds the difference between the two largest cyclic lengths and allows the nonsquare order. All three rational Selmer spaces vanish. No special value of an L-function is assumed.

---

### Fano Surfaces of Cubic Threefolds and a Rank-Two Selmer Group for the Symmetric Fifth Power of an Elliptic Curve

[PDF](https://tavisrudd.github.io/sym5-fano-selmer/sym5_fano_selmer.pdf) · [Repository](https://github.com/tavisrudd/sym5-fano-selmer) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24802771-blue.svg)](https://doi.org/10.5281/zenodo.24802771) · First public deposit 2026-12-04 ([10.5281/zenodo.24802772](https://doi.org/10.5281/zenodo.24802772))

Two Fano cycles give Selmer bases for 176c2 at five and seven. How often do they still suffice over a larger field? We count the prime conductors for which the bases persist and the new character twists have vanishing discrete Selmer groups. At 29 the cycles span a saturated rank-two summand. The residual dimension is at most 179 directly and 174 using the Dedekind zero theorem. The fifth and third powers share a local subspace of codimension two for descent to an elliptic Selmer group over a degree-210 field. Their residual dimensions sum to at most 69 under two additional integral inequalities for a relative logarithmic derivative. For strict classes with zero evaluation at 1741, a two-stage test detects strict lifts modulo 841.

> **Abstract.** Let $E/\mathbf Q$ be $y^2=x^3-x^2-77x+289$, of conductor $176$. We prove that $L(\mathrm{Sym}^5 E,s)$ has central order two. One cycle at $29$ forces central vanishing by reciprocity over a biquadratic field. Three nonzero twists isolate the rational zero. At five and seven the Bloch–Kato Selmer rank of $\mathrm{Sym}^5 V_\ell(E)(-2)$ is two and the primary Shafarevich–Tate group vanishes. Two icosahedral Fano surfaces give bases of the integral lattice at seven and the divided-power lattice at five. In cyclic extensions of prime conductor we compute exact densities for simultaneous stability of the integral groups and vanishing of the discrete quotients and twisted Selmer groups for all new characters. At $29$ the cycles span a saturated rank-two summand, even after localization at $29$. Unit logarithms bound the residual dimension by $179$ directly and $174$ using OpenAI's Dedekind zero theorem. Two adjacent odd powers share a local subspace for descent to an elliptic Selmer group. For the fifth and third powers at $29$ it has codimension two. Their residual dimensions sum to at most $69$ under two additional inequalities for a relative logarithmic derivative. We also give a Selmer vanishing criterion over imaginary quadratic fields at varying primes. The proofs are computer-assisted.

**Seven-primary leading term.** Put `T = Sym⁵T₇(E)(−2)` and `V = T ⊗ Q₇`. With the discrete local conditions on `V/T` defined by image from `V`, the paper proves `Sha^BK_7 = 0`. The real component factor is `c_∞ = 1`. The leading coefficient is L″(3)/2. Assuming the rational motivic comparison isomorphisms and a nondegenerate height pairing, the Bloch–Kato leading-term conjecture predicts that the absolute leading coefficient divided by the period and the height regulator in the cycle basis is a positive rational 7-unit.

---

### Finite Height Contributions of Two Fano Cycles on the Fifth Power of an Elliptic Curve

[PDF](https://tavisrudd.github.io/sym5-fano-heights/sym5_fano_heights.pdf) · [Repository](https://github.com/tavisrudd/sym5-fano-heights) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24852205-blue.svg)](https://doi.org/10.5281/zenodo.24852205) · First public deposit 2026-12-05 ([10.5281/zenodo.24852206](https://doi.org/10.5281/zenodo.24852206))

[Visual guide](https://tavisrudd.github.io/sym5-fano-heights/visual_proof/guide.pdf)

Draft. The heights of the two Fano cycles on `E⁵` for 176c2, computed independently of the L-value, and a computer-assisted comparison with the second central derivative that agrees with `1/(2¹³·11³)` to relative error below `3.208·10⁻⁴⁹` using the proved double zero. At the separate CM fibre `z = 27`, two graph intersections recover `216P` modulo torsion on 4356c2 and give the elliptic part of the self-height. Each of the three CM factors has a simple central zero, giving exact order three.

> **Abstract.** For the elliptic curve 176c2, we prove by interval arithmetic that the ratio q = L″(Sym⁵E,3)/(2ΩR) agrees with q₀ = 1/(2¹³·11³) to relative error below 3.208·10⁻⁴⁹. Here Ω is the primitive period and R the Beilinson–Bloch height determinant of two explicit Fano cycles on E⁵. We compute the heights independently of the L-value by local intersection and continuation of normal functions. A computer-assisted theorem gives central order two, so the quadratic term is leading. Retaining the constant term instead gives an independent relative error bound of 5.08·10⁻⁴⁵. The enclosure contains no other rational with denominator at most 3.117·10⁴⁸. The comparison cannot detect rational rescalings of the cycles or pairing. The Tamagawa factor c₁₁ = 1620/1331 accounts for 11³, while 2¹³ remains unexplained. If H¹_f(Q,V₅) has dimension two, the dual Selmer lattice at five has index five in the primal lattice. Under the stated arithmetic hypotheses, the leading-term formula at q = q₀ requires index and group order equalities at odd primes and a volume and index relation at two. Rationality and exact equality remain open.

---

### Selmer Rank in a Symmetric Fifth-Power Family

[PDF](https://tavisrudd.github.io/sym5-fano-family/sym5_fano_family.pdf) · [Repository](https://github.com/tavisrudd/sym5-fano-family) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24882643-blue.svg)](https://doi.org/10.5281/zenodo.24882643) · First public deposit 2026-12-06 ([10.5281/zenodo.24882644](https://doi.org/10.5281/zenodo.24882644))

Dividing one primitive class by ℓ costs degree ℓ⁶. Dividing both normalized classes costs ℓ¹².

> **Abstract.** Let E_u vary over a double cover of X₀(3) attached to the pencil of A₅-invariant cubic threefolds. For each prime ℓ ≥ 7, two Fano surface cycles give independent Bloch–Kato Selmer classes over ℚ for the symmetric fifth power of E_u at all but finitely many rational parameters u. After a common normalization their classes span a saturated lattice. We determine the least degree of a number field over which a prescribed enlargement of this lattice by index s becomes integral. It is s⁶, and divides every such degree. The normalizing integer is a unit at seven, where a graph calculation on one fibre detects the classes. We use Betti comparison to pass to other primes and four multiplicative fibres to bound the genera of the covers that detect loss of independence. The same cycles are independent modulo algebraic equivalence for all but finitely many rational u. On X₀(3) itself we prove that a positive lower proportion of rational parameters by height have symmetric fifth root number +1 and central vanishing order at least two. The Fricke involution pairs the two central values in a quadratic base change. For each fixed prime ℓ ≥ 7 the normalized classes span a saturated plane over ℚ(√δ(z)) for all but finitely many rational z, where δ defines the double cover. In each fixed negative square class of δ(z) the product of the two central values vanishes with finitely many exceptions. A positive lower proportion within each such class have sign +1 and vanishing order at least two over ℚ.

---

### Split Cubics and the Zeros of Symmetric Powers

[PDF](https://tavisrudd.github.io/split-witness-traces/main.pdf) · [Repository](https://github.com/tavisrudd/split-witness-traces) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25436129-blue.svg)](https://doi.org/10.5281/zenodo.25436129) · First public deposit 2026-12-20 ([10.5281/zenodo.25436130](https://doi.org/10.5281/zenodo.25436130))

A count of split cubics at each prime determines how far the zeros can lie to the right of the critical line. Two corrections explain how to recover the central order when all zeros lie on the line.

> **Abstract.** We prove that the number of members of a fixed cubic pencil with three distinct projective roots over each prime field determines the rightmost extent of the zeros of every odd symmetric power of an associated elliptic curve. We use the growth of the positive part of a triangular prime sum. If the zeros of the completed function lie on the critical line, the normalized sum tends to the central order minus 7/2. Ramified fibres account for three units of this shift and prime squares for the remaining half.

---

### Universal Continuation of Nonvanishing for Odd Symmetric Power L-Functions

[PDF](https://tavisrudd.github.io/odd-symmetric-nonvanishing/odd_symmetric_nonvanishing.pdf) · [Repository](https://github.com/tavisrudd/odd-symmetric-nonvanishing) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25253629-blue.svg)](https://doi.org/10.5281/zenodo.25253629) · First public deposit 2026-12-15 ([10.5281/zenodo.25253630](https://doi.org/10.5281/zenodo.25253630))

How much of a single sequence of cyclic fields can we keep when the symmetric power or the twist changes? Only the starting point needs to change.

> **Abstract.** We prove a simultaneous nonvanishing theorem for all odd symmetric powers of a fixed finite family of non-CM elliptic curves over ℚ. We construct one sequence of cyclic fields. Given any Dirichlet twist with nonzero central value, we can discard finitely many initial fields so that every finite-order character of the remaining compositum preserves nonvanishing. Each prime-power degree with sufficiently large underlying prime occurs infinitely often. For a finite list of such twists we count cyclic fields of degree $p^m$ that can precede a tail common to the list but depending on the field. The loss in the logarithmic exponent of our discriminant lower bound is $O(p^{-2})$. We compute it from the symmetric powers and the orders of the twists. For a fixed character, adding a fresh prime to the level multiplies an indexed linear period by a local factor. The rank of multiplication in a finite group algebra then bounds the number of nonzero character evaluations.

---

### Two Fano Classes Generate the Generic Symmetric Fifth-Power Cohomology

[PDF](https://tavisrudd.github.io/sym5-fano-rigidity/sym5_fano_rigidity.pdf) · [Repository](https://github.com/tavisrudd/sym5-fano-rigidity) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25248139-blue.svg)](https://doi.org/10.5281/zenodo.25248139) · First public deposit 2026-12-15 ([10.5281/zenodo.25248140](https://doi.org/10.5281/zenodo.25248140))

Could a third class appear after extending the field of constants? A local calculation at five gives an upper bound that survives every finite extension.

> **Abstract.** For each prime ℓ ≥ 7, two Fano surface cycles are known to give independent Selmer classes on all but finitely many rational fibres of an elliptic family over a double cover of X₀(3). We prove that after normalization they generate the entire first Galois cohomology of the twisted symmetric fifth Tate module over L(u), for every number field L and every prime ℓ ≥ 7. At five, two punctures coalesce. The cup product identifies the inertia invariants with parabolic cohomology on the special fibre, where two short counts determine the line of vectors with finite G_ℚ₅-orbit in the direct parabolic space. Its primitive norm generates (19) over ℤ[1/30]. We also prove simultaneous specialization for a growing set of coefficient primes. For 0 < α < 1/7, the full joint affine image occurs for density one of rational parameters of height at most H at all but boundedly many primes in [H^α, 2H^α] with omissions confined to 1 mod 5 and independent of the parameter.

---

### Induced Galois Representations in the Symmetric-Fifth Griffiths Group of an Elliptic Curve

[PDF](https://tavisrudd.github.io/sym5-griffiths-tower/sym5_griffiths_tower.pdf) · [Repository](https://github.com/tavisrudd/sym5-griffiths-tower) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24886193-blue.svg)](https://doi.org/10.5281/zenodo.24886193) · First public deposit 2026-12-06 ([10.5281/zenodo.24886194](https://doi.org/10.5281/zenodo.24886194))

The first 27 paths and the two rational cycles give 29 independent Selmer classes even modulo seven. Two detector rows suffice for any finite selection of depths divisible by three.

> **Abstract.** The symmetric-fifth Griffiths group of an elliptic curve E is the summand of the rational Griffiths group of E⁵ cut out by the symmetric fifth power of H¹(E). For the non-CM curve E = 176c2 over Q̄ we prove that this group contains a subrepresentation of Gal(Q̄/Q) isomorphic to Q² ⊕ ⊕_{j≥1} U_{3j} that injects into the corresponding group over C. For each positive multiple n of three, U_n is an absolutely irreducible representation of dimension 3ⁿ induced from a quadratic character. Its generators are conjugates of a Fano cycle carried along a tower of 3-isogenies. The character cuts out the field of definition of the Griffiths class over the field of its path. For any finite set of these depths, the Abel–Jacobi classes of the path cycles and the two rational cycles span a Galois-stable direct summand of the integral 7-adic Bloch–Kato Selmer group over the compositum of the tower splitting fields. Their reductions modulo seven remain independent after localization at all places above 23 and 97 together. A power of Frobenius at 23 gives two sibling paths opposite signs. The proof uses computer-assisted calculations in a companion paper. We independently recompute the detector at 23 and import the row at 97.

---

### All-Depth Griffiths Classes and Selmer Growth in a Symmetric Fifth Power

[PDF](https://tavisrudd.github.io/sym5-griffiths-all-depth/sym5_griffiths_all_depth.pdf) · [Repository](https://github.com/tavisrudd/sym5-griffiths-all-depth) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24990695-blue.svg)](https://doi.org/10.5281/zenodo.24990695) · First public deposit 2026-12-08 ([10.5281/zenodo.24990696](https://doi.org/10.5281/zenodo.24990696))

Conditional on the Fano-cycle construction, trace identity, and 3-adic transport model of the companion papers, upgrades 176c2 from depths 3 | n to every depth n ≥ 1 via all-depth Kummer certificates (at 17, 43, 107) and a doubly verified period-one p = 43 (ℓ = 17) Fano fixed-line detector over F_{43²}.

> **Abstract.** For E = 176c2, conditional on the Fano-cycle construction, trace identity, and 3-adic transport model of the companion papers, we prove that the symmetric-fifth Griffiths group of E⁵_{Q̄} contains Q ⊕ ⊕_{n≥1} Uₙ, where each Uₙ is an absolutely irreducible induced representation of dimension 3ⁿ. The 17-adic Abel–Jacobi map embeds every Uₙ into the direct limit of Bloch–Kato Selmer groups for Sym⁵ V₁₇(E)(−2). A one-step Frobenius return at p = 43 (mod 17), together with finite-state Kummer certificates at 17, 43, and 107, removes the earlier restriction to depths divisible by 3.

---

### Infinite-Dimensional Symmetric-Fifth Griffiths Groups for Almost All Elliptic Curves over Q

[PDF](https://tavisrudd.github.io/sym5-griffiths-density/sym5_griffiths_density.pdf) · [Repository](https://github.com/tavisrudd/sym5-griffiths-density) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24909205-blue.svg)](https://doi.org/10.5281/zenodo.24909205) · First public deposit 2026-12-07 ([10.5281/zenodo.24909206](https://doi.org/10.5281/zenodo.24909206))

Draft. For almost all elliptic curves E over Q (density one by naive height and by j-height), explicitly for every curve with good reduction at 23 and a₂₃ = ±3, and for density-one parameters in thin families j = f(v) (including j = 1728 − dv² when −d is a square in Q₂₃ or d is a square in Q₄₇), the symmetric-fifth summand of the rational Griffiths group of E⁵ is infinite-dimensional; computer-assisted local nonvanishings at 23 and 47 are amplified along 3-isogeny towers and spread by Chebotarev.

> **Abstract.** We prove that the symmetric-fifth summand of the rational Griffiths group of codimension-three cycles on E⁵ is infinite-dimensional, both over Q̄ and over C, for almost all elliptic curves E/Q. This holds with natural density one both among elliptic curves ordered by naive height and among rational j-invariants ordered by height. Explicitly, it holds for every curve with good reduction at 23 and a₂₃(E) = ±3. The result extends to thin families: if a rational function f has a simple preimage of 12 modulo 23 at a point of F₂₃ where its reduction is regular, the conclusion holds for j = f(v) for a density-one set of rational parameters v, ordered by height. The proof amplifies a single computer-assisted local nonvanishing of an integral 7-adic Abel–Jacobi class along towers of 3-isogenies. Chebotarev's density theorem and a sieve then yield the density results.

---

### Infinite-Dimensional Symmetric-Fifth Griffiths Groups for All but Finitely Many Rational j-Invariants

[PDF](https://tavisrudd.github.io/sym5-griffiths-exceptional/sym5_griffiths_exceptional.pdf) · [Repository](https://github.com/tavisrudd/sym5-griffiths-exceptional) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24942644-blue.svg)](https://doi.org/10.5281/zenodo.24942644) · First public deposit 2026-12-07 ([10.5281/zenodo.24942645](https://doi.org/10.5281/zenodo.24942645))

[Visual guide](https://tavisrudd.github.io/sym5-griffiths-exceptional/visual_proof/guide.pdf)

Draft. For all but finitely many rational j (not effective) and every elliptic curve with that j-invariant, the symmetric-fifth summand of the rational Griffiths group of E⁵ is infinite-dimensional; a mod-ℓ Abel–Jacobi torsor over X₀(3) with full affine monodromy, a Galois-image criterion, an affine monodromy gonality bound and a change of coefficient prime turn the certificate of the density paper into a cofinite statement.

> **Abstract.** We prove that for all but finitely many rational numbers j, and for every elliptic curve E over a number field with j-invariant j, the symmetric-fifth summand of the rational Griffiths group of codimension-three cycles on E⁵ is infinite-dimensional, both over Q̄ and over C. The finite exceptional set is not effective. The Abel–Jacobi classes of a family of Fano-surface cycles over an open subset of the modular curve X₀(3) define torsors modulo primes ℓ, whose geometric monodromy is the full affine group once the torsor is nontrivial. A gonality bound for affine covers leaves only finitely many trivial specializations of degree at most four, and a Galois-image criterion turns a nontrivial specialization into local certificates outside finitely many j. At the prime 7 alone, the method reaches every rational j outside a finite set and the images of three modular curves of level 7. An integral Betti class carries a single nonvanishing modulo 7 to all but finitely many coefficient primes, so changing the prime removes these infinite families without further geometric computation.

---

### Symmetric-Fifth Griffiths Groups for Algebraic j-Invariants

[PDF](https://tavisrudd.github.io/sym5-griffiths-certificates/main.pdf) · [Repository](https://github.com/tavisrudd/sym5-griffiths-certificates) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25144270-blue.svg)](https://doi.org/10.5281/zenodo.25144270) · First public deposit 2026-12-13 ([10.5281/zenodo.25144271](https://doi.org/10.5281/zenodo.25144271))

Working notes. A conic detects when local certificates are obstructed. The criterion extends the cofinite rational `j` theorem to number fields with a real place or a place above 3 of odd local degree. For rational `j`, the asymptotic densities of certificate primes are governed by the Galois action on the lines of `E[3]`.

> **Abstract.** We prove that if a number field F has a real place or a place of odd local degree above 3, then for all but finitely many j ∈ F and every elliptic curve E over a number field with invariant j, the symmetric-fifth summand of the rational Griffiths group of codimension-three cycles on E⁵ is infinite-dimensional over both ℚ̄ and ℂ. This field condition is necessary and sufficient for all but finitely many j in F to admit certificates at the roots of the modular quartic at a positive lower density of rational primes. A conic detects the obstruction, and ramification forces independent sign choices above the lines of E[3]. We count the obstructed parameters by height. For rational j, the lower and upper densities of certificate primes tend to 3/16 or 3/8 as height grows, according as the quartic is irreducible or reducible over ℚ.

---

### Three-Adic Images and the Level-Three Exceptional Curves of the Symmetric-Fifth Griffiths Problem

[PDF](https://tavisrudd.github.io/sym5-griffiths-level3/sym5_griffiths_level3.pdf) · [Repository](https://github.com/tavisrudd/sym5-griffiths-level3) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24955034-blue.svg)](https://doi.org/10.5281/zenodo.24955034) · First public deposit 2026-12-07 ([10.5281/zenodo.24955035](https://doi.org/10.5281/zenodo.24955035))

Reduces the level-three exceptional locus of the symmetric-fifth Griffiths problem for elliptic curves over Q from eight modular-sheet curves to three, proves E₀(Q) ≅ Z and globally excludes the twists d = 31, 93 on the sheet curve Y, constructs cubic-field elliptic covers with rank bounds ≤ 2, ≤ 3, and proves global denominator/parity obstructions plus a height ≤ 5×10⁶ exclusion for H₁.

> **Abstract.** We reduce the level-three exceptional locus of the symmetric-fifth Griffiths problem for elliptic curves over Q from eight modular-sheet curves to three, of which two map to explicit curves of genus three, and carry out arithmetic descents on the sheet curve Y and the complement H₁. In *Infinite-Dimensional Symmetric-Fifth Griffiths Groups for All but Finitely Many Rational j-Invariants*, the level-three exceptional set is controlled by the rational points of eight curves X_H, where each H is a subgroup of Γ = M_sib ⋊ PGL₂(Z/9) maximal among those that avoid a certificate set, do not lie in the geometric monodromy group, and contain an element in the conjugacy class of complex conjugation. We prove that five of these eight curves have no rational point over a non-CM j-invariant by comparing the image of each H in PGL₂(Z/9) with the classification of 3-adic Galois images of Rouse, Sutherland and Zureick-Brown and with a curve of Elkies. Of the remaining three curves, one (H₁) imposes no constraint on the projective mod-nine Galois image, and the other two (H₄, H₇) map to explicit genus-three curves X_{S_3} and Y. For Y, a reciprocal involution splits Jac(Y) ~ E₀ × Jac(C₂) over Q; an explicit 2-descent in K = Q(∛2) proves E₀(Q) ≅ Z, a 17-prime Mordell–Weil sieve globally excludes two of the four squareclass twists (d = 31, 93), and the surviving reciprocal pair (d = 1, 3) reduces to two explicit elliptic covers over K with certified rank upper bounds 2 and 3, while rank Jac(Y)(Q) ≥ 4 obstructs classical Chabauty on Y and its genus-two quotients. For H₁, we prove a local squareclass dichotomy, global prime obstructions on the denominator of j, separated branch-parity supports, and an independent bounded exclusion of all non-CM rational j of naive height at most 5×10⁶. Global rational-point closure for H₁, H₄, and H₇ remains open.

---

### Intersections of Division Towers for Hyperelliptic Jacobians with Paired Branch Points

[PDF](https://tavisrudd.github.io/paired-division-fields/main.pdf) · [repo](https://github.com/tavisrudd/paired-division-fields) · [visual guide](https://tavisrudd.github.io/paired-division-fields/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25219847-blue.svg)](https://doi.org/10.5281/zenodo.25219847) · First public deposit 2026-12-15 ([10.5281/zenodo.25219848](https://doi.org/10.5281/zenodo.25219848))

Knowing every pairwise intersection need not tell us which actions occur simultaneously. How much torsion detects the remaining constraints?

> **Abstract.** For n ≥ 3 pairs of branch points we consider the hyperelliptic Jacobians obtained by retaining any two or more pairs. The scales vary independently over ℂ and the ratios within pairs are fixed and different from 0, 1, −1. We prove that the simultaneous two-adic image over the function field of the scales is determined by its reduction modulo $2^{n+1}$, and that this exponent is least. The last step contributes n − 1 independent relative quadratic characters to the intersection of the full tower with the compositum of all proper towers, and one more when n = 4. The common field of any two or more distinct towers is already attained at four-torsion. We describe it by radicals. At fixed torsion level $2^m$, the compositum requires at most m + 1 pairs at a time, and this bound too is sharp for m ≥ 2.

---

### When Do Square Roots over Projective 9-Division Fields Retain Full Degree?

[PDF](https://tavisrudd.github.io/projective-nine-signs/main.pdf) · [Repository](https://github.com/tavisrudd/projective-nine-signs) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25144046-blue.svg)](https://doi.org/10.5281/zenodo.25144046) · First public deposit 2026-12-13 ([10.5281/zenodo.25144047](https://doi.org/10.5281/zenodo.25144047))

[Visual guide](https://tavisrudd.github.io/projective-nine-signs/visual_proof/signs-guide.pdf)

The twelve points above `j` come in four triples. Within each triple, the three values of a product multiply to a square, leaving at most eight independent signs per product. The test for retaining all the signs for all but finitely many rational `j` uses every combination of the original products after cancelling squares.

> **Abstract.** On the modular curve X₀(9) we take products of quadratics x² + ax + a² with nonzero rational marks a having distinct finite modular images away from 0, 1728. We adjoin square roots of their values at all twelve points above j to the projective 9-division field. Let r be the number of independent products modulo squares. The relative degree is 2⁸ʳ for all but finitely many rational j if and only if two conditions hold. After cancelling squares, no combination leaves just one quadratic. Whenever exactly two remain, their marks have ratio −1, −3 or −1/3. If the least nonzero weight of a combination is δ ≥ 2, the minimum genus of a quotient detecting a degree drop is δ − 1. Over a fixed number field we reduce the borderline case to rational points on explicit quartics and their twists.

---

### Optimal Fields for Signed-Permutation Selmer Representations

[PDF](https://tavisrudd.github.io/optimal-selmer-fields/optimal_selmer_fields.pdf) · [Repository](https://github.com/tavisrudd/optimal-selmer-fields) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24989954-blue.svg)](https://doi.org/10.5281/zenodo.24989954) · First public deposit 2026-12-08 ([10.5281/zenodo.24989955](https://doi.org/10.5281/zenodo.24989955))

How small a field extension gives both fixed vectors and independently changing signs? If a Galois group permutes coordinates and can change their signs independently, one can fix some coordinates and let others change sign. Could linear combinations lower the degree? The best coordinate choice already attains the minimum.

> **Abstract.** We prove that a full signed-permutation Galois representation acquires at least a fixed dimensions and b independent quadratic characters over a field of minimum degree 2ᵃ c_H(a+b), where c_H(r) is the least index of a pointwise stabilizer of r coordinates in the permutation group H. The minimum is unchanged if we count arbitrary nontrivial linear constituents with multiplicity. For the full monomial group with scalars of order dividing d ≥ 2, the corresponding subgroup index is dᵃ c_H(a+b). Ratios of characters on one orbit bound the index needed to fix several coordinates there. We evaluate c_H for the mod-3 Borel preimage acting on ℤ/3ⁿℤ. For the 3-isogeny tower of symmetric-fifth Fano cycles, the known Selmer embedding gives rank at least r+2 over extensions of ℚ with solvable normal closure and degree at most (27/4) 2ʳ r³ for r ≥ 2. The constant is sharp for the full-group construction. Exact minimality concerns the specified representation with full image.

---

### A Second Leading-Term Comparison for a Symmetric Fifth Power

[PDF](https://tavisrudd.github.io/sym5-fano-second-fibre/sym5_fano_second_fibre.pdf) · [Repository](https://github.com/tavisrudd/sym5-fano-second-fibre) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24886283-blue.svg)](https://doi.org/10.5281/zenodo.24886283) · First public deposit 2026-12-06 ([10.5281/zenodo.24886284](https://doi.org/10.5281/zenodo.24886284))

At u = 3/2 the symmetric fifth power has central order two. The proof uses a Fano cycle modulo 89 and one quadratic twist. The finite height matrix follows by specialization, including a mixed contribution of 144 log 11 at a prime of good reduction. Validated integration gives the three real contributions and proves that the height pairing is negative definite on the span of the two cycles.

> **Abstract.** We prove that the symmetric fifth power $L$-function of $E:y^2=x^3-3024x-26136$ has a zero of order two at $s=3$. The proof is computer-assisted. A Fano cycle gives a nonzero $89$-adic Selmer class, and reciprocity forces the central zero once a single quadratic twist is separated from zero. We use finite graph measurements and enclosures of truncated $L$-series sums. We compute the finite height matrix of two Fano cycles by specializing the family frames and certify the real entries by integrating the two normal functions. The leading coefficient divided by the primitive period and the absolute height determinant of these cycles agrees with $405/29^3$ to relative error below $9\times10^{-10}$. The exact quotient and the Selmer upper bound remain open.

---

### A Symmetric Cube Leading-Term Comparison for the Buhler–Schoen–Top Cycles

[PDF](https://tavisrudd.github.io/sym3-bst-comparison/sym3-bst-comparison.pdf) · [Repository](https://github.com/tavisrudd/sym3-bst-comparison) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24886219-blue.svg)](https://doi.org/10.5281/zenodo.24886219) · First public deposit 2026-12-06 ([10.5281/zenodo.24886220](https://doi.org/10.5281/zenodo.24886220))

Draft. A leading-term comparison for the symmetric cube on Buhler–Schoen–Top's own cycles.

> **Abstract.** We prove that, under stated hypotheses on the height computation and on a computer-assisted evaluation of the L-function, the following holds for the elliptic curve E: y² + xy = x³ + x² + x (Cremona 39a4) and the two cycles on E³ that Buhler, Schoen and Top construct at the parameter t = 5/2: the ratio L″(2)/(2ΩR) agrees with 1/638976 = 1/(2¹⁴·3·13) to about thirteen significant digits, and every other rational in the certified interval has denominator greater than 1.5×10¹³. Here L″(2) is the central second derivative of the symmetric-cube L-function, Ω the primitive period and R the height determinant of the cycles; central vanishing L(2) = 0 is not proved. The hypotheses concern the frames, local orders and transported potentials of the height computation and the correctness of the L-value evaluation; the reduction of the heights to adelic means of rational functions, the local data of the L-function and the comparison itself are proved. Limits at degenerating fibres fix the finite-place height corrections independently of the L-value. An uncertified numerical value of L″(2) agrees to thirty-eight digits. Exact equality remains open.

---

### Uniform Line-Field Descent and Rank-Two Selmer Bases for Symmetric Cubes of Elliptic Curves

[PDF](https://tavisrudd.github.io/sym3-bst-selmer/sym3_bst_selmer.pdf) · [Repository](https://github.com/tavisrudd/sym3-bst-selmer) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25368541-blue.svg)](https://doi.org/10.5281/zenodo.25368541) · First public deposit 2026-12-18 ([10.5281/zenodo.25368542](https://doi.org/10.5281/zenodo.25368542))

Uniform odd-prime line-field descent for `Sym^(ℓ-2)` and exact 5-adic Selmer bases of rank two (with trivial 5-primary Tate–Shafarevich group under ERH/RH, discharged modulo externally kernel-checked Lean 4 proofs of Dedekind-zeta ERH) on three Buhler–Schoen–Top curves.

> **Abstract.** We prove a uniform residual line-field descent bound for the Bloch–Kato Selmer group of $T = \mathrm{Sym}^{\ell-2} T_\ell(E)(-(\ell-3)/2)$ attached to an elliptic curve $E/\mathbf Q$ and an odd prime $\ell$ with surjective mod-$\ell$ Galois representation under local hypotheses at $\ell$ and bad primes. Embedding $T/\ell T$ into a module induced from the stabilizer field $K$ of a line in $E[\ell]$ reduces the Selmer group to a character eigenspace of units and ideal classes in a cyclic extension $M/K$ of degree $\ell-1$, of absolute degree $\ell^2-1$. Applying this bound at $\ell=5$ to three elliptic curves from the Buhler–Schoen–Top family—at parameters $t=5/2$ (Cremona `39a4`, conductor $39$), $t=4/3$ (conductor $312$), and $t=2$ (conductor $2793$)—we prove unconditionally that the two Buhler–Schoen–Top $1$-cycles on $E^3$ are linearly independent modulo $5$ in $\mathrm{Sel}_5(T)/5$ and that $\dim_{\mathbf F_5}\mathrm{Sel}_5(T)/5 \le 2 + \dim_{\mathbf F_5}\mathrm{Cl}(M)[5]^{(\theta)}$. The lower bound uses a finite-field Frobenius-graph detector that reduces the intersection on $E^3_{\mathbf F_p}$ to a univariate polynomial of degree $2p+2$. Under the Extended Riemann Hypothesis (ERH) for the Hilbert class fields $H_M$ of the three degree-$24$ character fields $M$ (equivalently, for $\zeta_M$ and all characters of $\mathrm{Cl}(M)$) together with the Riemann Hypothesis for $\zeta(s)$, PARI’s `bnfinit` (verifying prime ideals to the Grenié–Molteni uniform GRH bound $4(\log|D_M|)^2$ together with the analytic Euler-product check for $h_M R_M$) certifies $\mathrm{Cl}(M)\cong \mathbf Z/2\mathbf Z$, hence $\mathrm{Sel}_5(\mathrm{Sym}^3 T_5(E)(-1)) \cong \mathbf Z_5^2$ with the two Buhler–Schoen–Top cycles as an integral basis, rational Bloch–Kato rank $2$, and trivial $5$-primary Tate–Shafarevich group $\mathrm{III}(\mathrm{Sym}^3 E)[5^\infty]=0$ in all three cases. Importing the externally kernel-checked Lean 4 proofs of Dedekind-zeta ERH for arbitrary number fields (Alpöge–Anonymous–Claude; Sernau–Claude) at $F = H_M$ and $F = \mathbf Q$ discharges these ERH and RH hypotheses modulo those external formal developments.

---

### Forced Frobenius Ratios in Conjugate-Orthogonal Weil Representations

[PDF](https://tavisrudd.github.io/frobenius-avoidance/frobenius_avoidance.pdf) · [Repository](https://github.com/tavisrudd/frobenius-avoidance) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25196853-blue.svg)](https://doi.org/10.5281/zenodo.25196853) · First public deposit 2026-12-14 ([10.5281/zenodo.25196854](https://doi.org/10.5281/zenodo.25196854))

In dimension ten with residue cardinality three and coefficient prime seven, one can arrange to avoid either −1 or a primitive fifth root as a ratio. For a suitable finite set of excluded eigenvalues, avoiding both is impossible. The paper gives the general criterion and realizes every permitted case.

> **Abstract.** We determine which finite sets of residual Frobenius ratios can be avoided for every finite list of forbidden eigenvalues in an irreducible conjugate-orthogonal Weil representation. We fix an unramified quadratic extension of a $p$-adic field, with $p$ odd, and an even dimension $n$. The eigenvalues themselves can always avoid any finite set. Arbitrary simultaneous exclusions of eigenvalues and ratios are possible exactly when twice the prime-to-$p$ part of $n$ divides $q^2-1$, where $q$ is the residue cardinality of the ground field. For a given ratio set, the obstruction comes from one Frobenius cycle on the blocks obtained by decomposing each inertia constituent over wild inertia. We realize the permitted cycle lengths by induction and vary the products around paired cycles by changing the Frobenius lift. For a single forbidden ratio, at most two irreducible summands suffice on a common lift, and sometimes both are necessary.

---

## Feynman Integrals and Monodromy

### The Picard–Fuchs Order of the Two-Dimensional Sunset Pencil

[PDF](https://tavisrudd.github.io/sunset-order/sunset-order.pdf) · [repo](https://github.com/tavisrudd/sunset-order) · [visual companion](https://tavisrudd.github.io/sunset-order/visual_proof/sunset-guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25128649-blue.svg)](https://doi.org/10.5281/zenodo.25128649) · First public deposit 2026-12-12 ([10.5281/zenodo.25128650](https://doi.org/10.5281/zenodo.25128650))

For four distinct masses the closed order is six, even when two pairs have the same total mass. Repeating one mass drops it to five. Sections 2–6 derive the closed order from a planar walk. Sections 7–9 explain why the positive chain needs one more derivative in a homogeneous equation. Section 10 treats joint independence and Section 11 returns to the walk.

> **Abstract.** We prove the order formula conjectured by Lairez and Vanhove for closed periods of the two-dimensional sunset pencil with unit propagator powers. For n ≥ 2 positive masses the order d depends only on their multiplicities. For distinct masses it is $2^n-\binom{n+1}{\lfloor(n+1)/2\rfloor}$, even when signed sums coincide. The uncut Feynman integral has least homogeneous linear order d + 1 over ℂ(s), where s is the external momentum squared. Its least order with polynomial forcing is d. Even nonlinear polynomial equations over the field generated by the closed periods and their derivatives require order at least d. The extra solution comes from one more power of the logarithm at large momentum. We prove joint algebraic independence up to order d − 1 for each integral when the mass multisets differ and each has distinct subset sums. We also interpret d as the least coefficient degree in a polynomial recurrence for the even moments of Pearson's planar random walk with unequal step lengths.

---

### Integral Monodromy of the Two-Dimensional Sunset Pencil

[PDF](https://tavisrudd.github.io/sunset-monodromy/sunset-monodromy.pdf) · [repo](https://github.com/tavisrudd/sunset-monodromy) · [visual companion](https://tavisrudd.github.io/sunset-monodromy/visual_proof/integral-guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25133022-blue.svg)](https://doi.org/10.5281/zenodo.25133022) · First public deposit 2026-12-12 ([10.5281/zenodo.25133023](https://doi.org/10.5281/zenodo.25133023))

One crossing fixes the scale of an integral pairing. The translates of the shrinking sphere generate a lattice of index 192 for five pairwise distinct masses. The last sections identify enough transformations obtained by varying momentum alone to prove finite index under the stated hypotheses.

> **Abstract.** Fix the positive masses of a sunset graph with $n\ge3$ edges and vary only the external momentum squared. We prove that the monodromy of its closed period system has finite index in the integral isometry group for generic masses at every loop count from two onwards. We give explicit sufficient conditions that allow some equal masses and threshold collisions. For every positive mass list the complex Zariski closure is the full symplectic or orthogonal group according to parity. The proof computes the intersection numbers of a real vanishing sphere and its translates around the mass coordinates. The resulting integers agree, up to sign, with the Euler pairing of line bundles on a complete intersection in a product of projective lines. For odd $n$ with pairwise distinct masses we determine the index of the translate lattice in middle homology. Already for five edges this index is 192.

---

### Congruence Images of the Fixed-Mass Sunset Group

[PDF](https://tavisrudd.github.io/sunset-monodromy/sunset-congruence.pdf) · [repo](https://github.com/tavisrudd/sunset-monodromy) · [visual companion](https://tavisrudd.github.io/sunset-monodromy/visual_proof/level-guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25133022-blue.svg)](https://doi.org/10.5281/zenodo.25133022) · First public deposit 2026-12-12 ([10.5281/zenodo.25133023](https://doi.org/10.5281/zenodo.25133023))

Part I computes the simultaneous local images. Part II explains why the five-edge membership test needs both modulus 16 and modulus 3. Part III measures what is lost by looking only at the discriminant group.

> **Abstract.** For a sunset graph with an odd number $n\ge3$ of edges, fix positive masses with distinct subset sums. We determine the simultaneous congruence images of the integral monodromy of the closed period system in two spacetime dimensions. The group generated by the vanishing spheres fills the discriminant kernel at every odd prime. At two we give a finite test using distances on a binary cube with its antipodal edges. For $n\ge5$, arithmeticity and the congruence subgroup theorem then determine the discrete group. Three edges admit an elementary proof. For five edges the least congruence level is $48$ and the index in the integral symplectic group is $(3^{12}-1)2^{56}|\mathrm{Sp}_{12}(\mathbb F_2)|$.

---

## Group Theory: Braids and Matrix Groups

### Symplectic Images of Strand-Deletion Subgroups of Braid Groups

[PDF](https://tavisrudd.github.io/strand-deletion-images/strand_deletion_images.pdf) · [repo](https://github.com/tavisrudd/strand-deletion-images) · [visual guide](https://tavisrudd.github.io/strand-deletion-images/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25222179-blue.svg)](https://doi.org/10.5281/zenodo.25222179) · First public deposit 2026-12-15 ([10.5281/zenodo.25222180](https://doi.org/10.5281/zenodo.25222180))

A matrix can have many braid representatives. Passing several deletion tests with one representative is a stronger demand than passing each test separately. Which parts of the matrix see the difference?

> **Abstract.** Which integral Burau matrices at −1 admit a single pure braid that becomes trivial upon deletion of any one of several prescribed strands? For at least five strands we determine the images, their indices and least contained principal congruence levels. We prove that after dividing the matrix increment by the initial power of two, at most three bits per entry in suitable coordinates suffice for recognition. The endpoints of monomials in the meridian expansion govern these conditions. For five or more requested deletions a congruence test and a vertex cover condition describe all feasible label sets. When the size varies, existence is NP-complete and counting is #P-complete even for commuting images. Every matrix in the reduction has a shortest pure lift of length quadratic in the number of strands. On four strands two or more deletion conditions give infinite index. We determine the integral lifts from a free group quotient.

---

### Closed Groups Generated by Powers of Symplectic Transvections

[PDF](https://tavisrudd.github.io/transvection-paths/main.pdf) · [repo](https://github.com/tavisrudd/transvection-paths) · [visual guide](https://tavisrudd.github.io/transvection-paths/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25219893-blue.svg)](https://doi.org/10.5281/zenodo.25219893) · First public deposit 2026-12-15 ([10.5281/zenodo.25219894](https://doi.org/10.5281/zenodo.25219894))

How much of a group can we recover from its lattice? At two, even fixing the entire lattice and the path costs leaves room for different orders at arbitrarily many precisions.

> **Abstract.** We prove a membership test and an exact count at every finite precision for closed groups generated by powers of symplectic transvections over the p-adic integers. We assume that every exponent is divisible by p. For a basis of directions, shortest paths give the required divisibility of each tensor coefficient. For arbitrary lists, a single additive lattice gives the orders at odd primes. At two we compute the correction by binary linear algebra. Two lists can have the same lattice, path costs and directions modulo two yet give different group orders. As the rank varies, the difference of the binary logarithms of their orders can be any eventually constant integer sequence vanishing at the first two precisions.

---

## Random Walks and Exact Moments

### Fast Exact Moments and Gradients for Random Phasors

[PDF](https://tavisrudd.github.io/phasor-moments/main.pdf) · [repo](https://github.com/tavisrudd/phasor-moments) · [visual guide](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25156719-blue.svg)](https://doi.org/10.5281/zenodo.25156719) · First public deposit 2026-12-13 ([10.5281/zenodo.25156720](https://doi.org/10.5281/zenodo.25156720))

How can we compute many moments of a random planar sum without enumerating all count vectors? Averaging over directions keeps exactly the pairs of sequences with matching counts. The same calculation gives the expected count of each category conditional on agreement.

> **Abstract.** Let $n$ independent planar vectors have uniform directions and lengths $b_i/B$, where the $b_i$ are positive integers of sum $B$. We prove that the first $M$ moments of the squared length of their sum can be computed exactly in $\widetilde{O}((n+M)M\log(2B))$ bit operations. The moment of order $j$ is the probability that two independent batches of $j$ independent draws with probabilities $b_i/B$ agree in every category count. The same bound includes all $n$ conditional mean counts given agreement at size $M$. More generally, we compute the gradient of one rational linear combination of the moments. A formal logarithm separates the lengths from the order and reduces differentiation to one convolution and a multipoint evaluation at the squared lengths. Conversely, the first $n$ moments and $B$ determine the monic polynomial with roots $b_i^2$. Our recovery algorithm works even when the prime used for series arithmetic divides a logarithmic multiplier.

---

### Minimum Recurrence Width for the Moments of a Planar Walk with Prescribed Step Lengths

[PDF](https://tavisrudd.github.io/phasor-recurrences/main.pdf) · [repo](https://github.com/tavisrudd/phasor-recurrences) · [visual guide](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25156682-blue.svg)](https://doi.org/10.5281/zenodo.25156682) · First public deposit 2026-12-13 ([10.5281/zenodo.25156683](https://doi.org/10.5281/zenodo.25156683))

For positive step lengths, two different choices of how many steps to reverse in each length group can give the same positive displacement. Each choice still contributes to the minimum recurrence width. The guide shows why counting distinct displacements can give too small an answer.

> **Abstract.** We prove an exact formula for the minimum width of a polynomial recurrence for the moments of squared displacement in a planar walk with independent uniform directions. Group the steps of equal length. Count the choices of how many steps to reverse in each group that leave a positive signed sum. This count is the minimum width, even when several choices give the same sum. Each such choice forces a factor in the leading polynomial of every recurrence. To distinguish coincident sums we use continuation around zero in a Bessel system, where changing one sign still identifies the length that changed. The same count plus one gives the minimum number of terms, even if gaps between shifts are allowed.

---

### Sharp Radial Moment Counts for Planar Random Walks with Unknown Gaussian Noise

[PDF](https://tavisrudd.github.io/radial-moment-inversion/main.pdf) · [repo](https://github.com/tavisrudd/radial-moment-inversion) · [visual guide](https://tavisrudd.github.io/radial-moment-inversion/visual_proof/radial.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25167016-blue.svg)](https://doi.org/10.5281/zenodo.25167016) · First public deposit 2026-12-13 ([10.5281/zenodo.25167017](https://doi.org/10.5281/zenodo.25167017))

A receiver observes power without phase. Five moments can put the weakest of three paths on either side of a threshold. The sixth separates every pair of fits, but the error in estimating the parameters can still fall as slowly as the inverse twelfth root of the sample size.

> **Abstract.** Can the distance from the origin determine both the steps of a random walk and the noise added to its endpoint? We consider Pearson's planar random walk with at most $n$ steps of fixed unknown lengths and independent uniform directions, perturbed by independent centered Gaussian noise of unknown covariance. For $2\le n\le 7$ the first $n+3$ moments of squared distance determine the squared lengths and covariance eigenvalues, including zeros and repetitions. One fewer moment leaves two regular solutions on an open set. On bounded boxes the inverse is uniformly Hölder with exponent $1/(n+3)$. The same count suffices for suitably chosen bounded Stieltjes readings. On boxes containing a relative neighborhood of zero the exponent is sharp and deterministic adaptive queries cannot reduce the count when each query chooses a positive Stieltjes setting or requests the next moment starting at order one. On these boxes the minimax expected parameter error from $N$ independent squared distances has order $N^{-1/(2(n+3))}$. For every $n\ge 2$ a univariate algorithm lists all candidates from $n+3$ moments. A prefix of $n+O(\log n)$ moments suffices for uniqueness, and there is a uniform window length $W(n)$ such that any $W(n)$ consecutive moments starting at any order $b\ge 1$ uniquely determine the parameters.

---

### Single-Observation Algebraic Reconstruction of Random Walks and Its Finite-Precision Limits

[PDF](https://tavisrudd.github.io/algebraic-walk-reconstruction/main.pdf) · [repo](https://github.com/tavisrudd/algebraic-walk-reconstruction) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25545952-blue.svg)](https://doi.org/10.5281/zenodo.25545952) · First public deposit 2026-12-22 ([10.5281/zenodo.25545953](https://doi.org/10.5281/zenodo.25545953))

Restricting Pearson's random walk to algebraic parameters collapses exact observation complexity to one in every dimension d ≥ 2, reveals a complete even/odd dimensional parity dichotomy for finite mixtures (even over ℝ), and still leaves uniform inversion nowhere continuous and noncomputable, finite-precision separation exponential, and rational-library decoding NP-hard.

> **Abstract.** Restricting the unknown parameters of Pearson's isotropic random walk in $\mathbf{R}^d$ ($d \ge 2$) to algebraic numbers collapses exact observation complexity to one, while leaving uniform computability, finite-precision stability, and decoding complexity intact. First, for every $d \ge 2$, a single exact evaluation of the radial characteristic function at any nonzero real algebraic frequency uniquely determines the finite multiset of positive algebraic step lengths together with isotropic Gaussian noise. In the plane ($d = 2$), one evaluation at any algebraic frequency outside $i\mathbf{R}$ (a sharp exclusion) is injective on all finitely supported $\overline{\mathbf{Q}}$-valued measures over anisotropic noisy walks, simultaneously identifying all mixture weights, step-length multisets, covariance traces, and eigenvalue gaps, as well as independent discrete algebraic step-length laws. Second, mixture identifiability exhibits a complete dimensional parity dichotomy: in every even dimension $d \ge 2$, arbitrary finite real mixtures (with isotropic Gaussian noise) are globally identifiable from their radial distribution, and algebraic parameters collapse identification to a single nonzero algebraic frequency; in every odd dimension $d \ge 3$, even the entire radial distribution fails to identify finite rational probability mixtures, witnessed by an explicit $d = 3$ collision and a general dimension-counting proof for all odd $d$. Third, none of the practical reconstruction barriers collapse: uniform inversion from an arbitrary-precision oracle is nowhere continuous and hence noncomputable over unrestricted algebraic (or rational) inputs; on fixed finite libraries, effective $E$-function separation bounds face exponential Dirichlet pigeonhole upper bounds and non-collapsing single-frequency empirical sample complexity; and decoding rational libraries is NP-hard via Subset Sum (with fixed-library decoding reducing to fixed-dimension integer programming). Finally, on the dual sunset-period ($G$-function) side of the two-fold Laplace transform, Chudnovsky's $G$-function theorem yields unconditional single-reading Stieltjes identification on any fixed finite library of multi-step walks ($n_a \ge 2$) with rational squared lengths at all sufficiently large integer parameters $S \ge S_0(\mathcal{L})$, sharpening the contrast with the uniform fixed-frequency rigidity on the $E$-function side.

---

### One Arc Count Probability Determines a Classical Weyl Law

[PDF](https://tavisrudd.github.io/weyl-arc-probability/main.pdf) · [repo](https://github.com/tavisrudd/weyl-arc-probability) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25768143-blue.svg)](https://doi.org/10.5281/zenodo.25768143) · First public deposit 2026-12-29 ([10.5281/zenodo.25768144](https://doi.org/10.5281/zenodo.25768144)) · [visual guide](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf)

Choose a count before looking at the angles. At the prescribed radius, even the probability of an empty arc determines the folded law. The proof separates powers of $1/\pi$ and then uses the two ends of the interval to recover the blocks.

> **Abstract.** We study the folded eigenangle law of independent classical Weyl blocks with $n$ angles in total. We keep the distances from zero in $[0,\pi]$ and forget their order. How much of their joint law can one recover from the number in a single arc? For any prime $q>2n(n+1)+1$, any integer $0<p<q$ and any prescribed count $k$ from zero to $n$, the exact probability of $k$ angles below $p\pi/q$ determines the entire folded law. The proof separates Fourier terms by the number of coordinates they involve, then recovers the blocks up to the classical odd unitary identity. At a uniformly random radius in $[1,2]$, $O(n^{7/2})$ bits after the binary point in both inputs suffice with probability at least $0.99$. Sampling can be expensive even when each draw reveals both extreme angles. For some pairs of symplectic block laws, distinguishing them with error at most one third requires $\exp(\Omega(n^{1/4}\sqrt{\log n}))$ draws in expectation.

---

### Recovering a Classical Weyl Law from One Bit per Sample

[PDF](https://tavisrudd.github.io/weyl-threshold-sampling/main.pdf) · [repo](https://github.com/tavisrudd/weyl-threshold-sampling) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25770433-blue.svg)](https://doi.org/10.5281/zenodo.25770433) · First public deposit 2026-12-29 ([10.5281/zenodo.25770434](https://doi.org/10.5281/zenodo.25770434))

How much of an arc count can we discard? A single comparison matches the sample cost of the full count if we use earlier answers to choose where to put the threshold.

> **Abstract.** A fresh sample consists of $n$ angles from independent classical Weyl blocks. We choose a radius and ask whether the number of angles inside the arc reaches a recorded threshold. How many answers determine the law of the unordered folded angles? At fixed error probability the minimax cost is of order $n^6$, even if we can request the entire count and choose radii adaptively. A single bit attains this order with uniform random radii when the threshold can depend on the radius and past answers. Independent uniform thresholds cost a further factor $\sqrt n$. We recover integer changes of slope from two count moments and prove the lower bound by comparing the count distributions of two unitary partitions at every radius.

---

## Combinatorics: Graphs, Matrices, and Enumeration

### Polynomial Tests for Albanese Solutions of Regular Matroids

[PDF](https://tavisrudd.github.io/matroid-albanese-lifting/matroid_albanese_lifting.pdf) · [repo](https://github.com/tavisrudd/matroid-albanese-lifting) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25503349-blue.svg)](https://doi.org/10.5281/zenodo.25503349) · First public deposit 2026-12-21 ([10.5281/zenodo.25503350](https://doi.org/10.5281/zenodo.25503350))

Can we decide which color totals are possible without writing down exponentially many edge weights? A sum over trees turns the answer from a short list of tests into a balanced weighting.

> **Abstract.** We prove that for every matrix over the prime field of characteristic $p$, the color profiles passing the polynomial boundary tests through degree $p$ are exactly those attained by Albanese solutions. When the unit profile fails, its least witness degree is $p$. A cyclic cancellation on trees extends a symmetric operation on the relation space to all vertex functions. For fixed $p$ we can decide unit membership in polynomial time from a totally unimodular representation. For every odd prime $p$, the cycle matroid of $K_{3,2p-1}$ is an excluded minor, although the diagram class $\kappa_p$ vanishes on every graph with a vertex cover of size at most three. At $p=3$ we classify graphic nonmembers through rank six. Seven is the least graphic rank at which Albanese membership and vanishing of $\kappa_3$ disagree.

---

### Exact Profiles of Greedy Bases under Shared Failures

[PDF](https://tavisrudd.github.io/shared-failure-bases/main.pdf) · [repo](https://github.com/tavisrudd/shared-failure-bases) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25474850-blue.svg)](https://doi.org/10.5281/zenodo.25474850) · First public deposit 2026-12-21 ([10.5281/zenodo.25474851](https://doi.org/10.5281/zenodo.25474851))

An edge rejected today may enter tomorrow if a failure removes the edges that blocked it. On four vertices a forest has at most three edges, yet seven different records can appear across the possible failures. Which combinations can occur under one common priority order?

> **Abstract.** Which edges must we keep to reproduce a greedy forest when a single failure can disable many edges? We study ordered lists of rational vectors with shared failure labels. Each type specifies mandatory labels and a capacity for the total number of labels on a copy. Subtract the failure budget from the size of the distinguished palette, replacing a negative result by zero. Suppose every capacity reaches this threshold. We characterize all simultaneous counts by type in the union of the surviving greedy bases. Polynomial interpolation assigns the selected copies to independent sets, and one common order realizes every such assignment. For a fixed failure budget, a grouped rank formula computes the maximum count in polynomial time. Lowering the minimum capacity by one can make optimization NP-hard. Already for three vertex colors and one failure, three forest scans evaluate a supplied order, while deciding whether some order reaches a prescribed count is NP-complete.

---

### Counting Grid Sets with Few Predecessors

[PDF](https://tavisrudd.github.io/edit-robust-summaries/main.pdf) · [repo](https://github.com/tavisrudd/edit-robust-summaries) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25258225-blue.svg)](https://doi.org/10.5281/zenodo.25258225) · First public deposit 2026-12-15 ([10.5281/zenodo.25258226](https://doi.org/10.5281/zenodo.25258226)) · [visual guide](https://tavisrudd.github.io/edit-robust-summaries/visual_proof/grid-guide.pdf)

Mark two points on a grid, one southwest of the other. Every rectangle anchored at the lower left that contains the second point also contains the first. Erase the first point and the second can decide the answer.

> **Abstract.** Call a subset of a grid $k$-thin if each member lies above at most $k$ others in the componentwise order. We prove that the number of $k$-thin subsets of an $m\times n$ grid is $\exp\bigl((1+o(1))\,\pi\sqrt{mnk/3}\,\bigr)$ as $k\to\infty$ with $k=o(mn)$ and the ratio of the sides $o(k)$, and give an explicit formula for $k=1$. The constant comes from partitions into distinct parts: in each row, the distances of the members from the boundary of the set are distinct, and their total over all rows is at most $k+1$ times the number of columns. A random band whose density decays with depth gives the matching lower bound. The $k$-thin sets are the states that a summary of the grid must distinguish if it is to answer every dominance query after $k$ changes to the data. For scores $0,\dots,S$ on a grid of side $n$ in fixed dimension $d\ge2$, such a summary needs $\Theta\bigl(n^d\log(1+S(k+1)^{1/d}/n)\bigr)$ bits, uniformly in $n$, $S$ and $k<n^d$. In the plane the space is asymptotic to $(\pi/(\sqrt3\ln2))\,SR\sqrt k$ bits when $k\to\infty$ and $S\sqrt k/R\to0$.

### When Adaptation Saves Lists in Two-Resource Allocation

[PDF](https://tavisrudd.github.io/ordered-allocation-tests/main.pdf) · [repo](https://github.com/tavisrudd/ordered-allocation-tests) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25262602-blue.svg)](https://doi.org/10.5281/zenodo.25262602) · First public deposit 2026-12-16 ([10.5281/zenodo.25262603](https://doi.org/10.5281/zenodo.25262603)) · [visual guide](https://tavisrudd.github.io/ordered-allocation-tests/visual_proof/walk.pdf)

An offer stays on the list even after it fails. How can we use that failure to decide which offer to make next?

> **Abstract.** An unknown monotone binary table tells whether the resources left after selecting jobs suffice to finish a task. We append immutable menus to lists and observe only the optimal total reward after each append, including one unit for finishing. How many fresh lists are needed to identify the table? Let $s$ be the smaller of the two capacities and let rewards range over $1+j/q$ for a given positive integer $q$ and all integers $j\ge0$. We prove that deterministic adaptive strategies need $s/(q(q+1))+O(1)$ lists in the worst case. Fixed designs need $\Theta(1+s/q)$ lists. On a square of capacity $n^2$ per resource with $q=n$, four adaptive lists suffice while every fixed design needs at least $n/4$. Each failed comparison in a staircase search rules out a region of loads, limiting the effect of old offers on later readings.

---

### Rational Cusps of Lovász Theta for Powers of Cycles

[PDF](https://tavisrudd.github.io/cycle-power-cusps/main.pdf) · [repo](https://github.com/tavisrudd/cycle-power-cusps) · [visual guide](https://tavisrudd.github.io/cycle-power-cusps/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25221680-blue.svg)](https://doi.org/10.5281/zenodo.25221680) · First public deposit 2026-12-15 ([10.5281/zenodo.25221681](https://doi.org/10.5281/zenodo.25221681))

The pentagon has ratio 5/2. Why does a small decrease in the ratio cost so much more than the same increase gains?

> **Abstract.** Join two distinct vertices of a cycle of length $p$ when their cyclic distance is less than $b$. We prove that the Lovász number, as a function of $p/b$, has a vertical left tangent and a horizontal right tangent at every reduced rational $a/c>2$. The changes from the left and right have respective powers $1-2/a$ and $1+2/a$, with explicit positive magnitudes. The two powers come from the displacement of one progression of zeros in the exact formula for theta. On the circle with closed adjacency radius $c/a$, we determine the optimal finite sampling error. For every budget $m\ge 2a-1$, the best value is attained by a regular grid and stays constant for exactly $a$ consecutive sample sizes at a time.

---

### Arithmetic Renormalization of Lovász Theta: Sudler Products, Multiplicative Wilton Theory, and Modular Reciprocity

[PDF](https://tavisrudd.github.io/lovasz-theta-renormalization/main.pdf) · [repo](https://github.com/tavisrudd/lovasz-theta-renormalization) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25539194-blue.svg)](https://doi.org/10.5281/zenodo.25539194) · First public deposit 2026-12-22 ([10.5281/zenodo.25539195](https://doi.org/10.5281/zenodo.25539195))

How can a graph invariant with dense power-law cusps at every rational recover a classical divisor Fourier series and have a derivative governed multiplicatively by Wilton's continued-fraction function?

> **Abstract.** We prove a global arithmetic regularity theory for the continuous extension $T:[2,\infty)\to[2,\infty)$ of the Lovász theta number of cycle powers, $T(a/c)=\vartheta(C_a^{c-1})$. Although $T$ has dense asymmetric power-law cusps $h^{1\mp 2/a}$ at every rational $a/c>2$, we show that $T$ is a nonlinear multiplicative deformation of Balazard–Martin's divisor Fourier series whose derivative is governed by Wilton's continued-fraction function. The engine is an exact Sudler-product factorization of the cusp coefficient and a uniform $O(a/p^2)$ Farey-neighbor transfer law, which also yields a closed single-Sudler reciprocity formula. Telescoping along convergents decomposes $\log(T'/2)$ into Wilton's function, the Marmi–Moussa–Yoccoz complex Brjuno trace, an odd-zeta jump series, and a globally continuous residual, producing continuous weight-$-1$ $\mathrm{PGL}_2(\mathbb{Z})$ transformation defects. Consequently, we classify arbitrary-approach differentiability of $T$, prove bi-absolute continuity with sharp local Sobolev thresholds, exact Pareto derivative tails, and optimal uniform Hölder exponents for both $T$ and $T^{-1}$, determine the multifractal spectrum of the complementary pure-jump Sudler staircase, and show that finite derivatives at computable inputs realize every Turing degree $\mathbf d\le\mathbf 0'$.

---

### Combinatorial Rigidity of Forgetful-Map Graphs on M₀,ₙ(F)

[PDF](https://tavisrudd.github.io/m0n-forgetful-rigidity/m0n_forgetful_rigidity.pdf) · [Repository](https://github.com/tavisrudd/m0n-forgetful-rigidity) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24607948-blue.svg)](https://doi.org/10.5281/zenodo.24607948) · First public deposit 2026-11-27 ([10.5281/zenodo.24607949](https://doi.org/10.5281/zenodo.24607949))

Join two configurations of labelled points on a projective line if they agree up to a change of coordinates after we forget one label. Leave the label off the edge. If every pair in a group is joined, can we forget the same label throughout? With six or more points we always can. With five, as many as ten configurations can agree pairwise this way without any one label working for them all.

> **Abstract.** For n ≥ 5 and a field F, let M₀,ₙ(F) be the moduli space of n ordered distinct points on P¹(F) modulo PGL(2,F), and let Gₙ(F) be the undirected graph on M₀,ₙ(F) joining two configurations when they agree under at least one of the n forgetful maps M₀,ₙ(F) → M₀,ₙ₋₁(F). We prove a point-set combinatorial counterpart to the Bruno–Mella and Fantechi–Massarenti automorphism theorems: for every n ≥ 7 with |F| ≥ n (zero finite exceptions among fields with edges), for n = 6 with |F| ≥ 10, and for n = 5 with |F| ≥ 14 (extended computationally to F₇, F₈ at q = n ∈ {7,8}, F₇, F₉ at n = 6, and F₁₁, F₁₃ at n = 5), every graph isomorphism Gₙ(F) → Gₙ(F′) to a graph over an arbitrary field F′ forces F ≅ F′ and is uniquely induced by Sₙ × Iso(F,F′). In particular, Aut(Gₙ(F)) ≅ Sₙ × Aut(F), and Aut(Gₙ(R)) = Sₙ.
>
> The proof exposes a sharp phase transition between n = 5 and n ≥ 6. At n = 5 (the Bol 5-web on M̄₀,₅), non-fibre cliques reach size 10; we prove the sharp universal bound |C| ≤ 10 via Chasles's theorem and a Klein-four coset lemma, together with characteristic-dependent refinements for cliques meeting a fibre in four points. For n ≥ 6, non-fibre cliques disappear over every field, so fibres form a partial linear space recovered from edge neighbourhoods and grouped into the n fibration classes by a common-transversal relation. For |F| = n ≥ 9 the fibres have two points, and the classes come from the 6-cycles instead.
>
> We also establish the partial forgetful-map rigidity threshold at k = n − 1, report the small-order boundary for n = 5, 6 (explaining the transitive exceptions via normalizer quotients N_{Sₙ}(H)/H and G₅(F₉) via piecewise Frobenius), and give a deterministic O(|V| + |E|·n²) adjacency-list recognizer for Gₙ(F_q) when n ≥ 7 and q ≥ n + 1, or n = 6 and q ≥ 10.

---

### Balanced Cuts of Conference Matrices: Squared-Spectrum Rigidity and Hermitian Holonomy

[PDF](https://tavisrudd.github.io/conference-cut-spectra/conference_cut_spectra.pdf) · [Repository](https://github.com/tavisrudd/conference-cut-spectra) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21766747-blue.svg)](https://doi.org/10.5281/zenodo.21766747) · First public deposit 2026-08-03 ([10.5281/zenodo.21766748](https://doi.org/10.5281/zenodo.21766748))

Split six positions into two teams of three. What changes in the exchange spectrum if we swap players? For a real symmetric conference matrix all ten splits give `1/5, 4/5, 4/5`. To see why, take two rows from one team. Their inner product across the other team has to cancel the contribution from their one remaining teammate. Among real symmetric conference matrices, six is the only nontrivial order with this property.

> **Abstract.** Let C be a symmetric conference matrix of order 2d, put q = 2d − 1, and for a balanced half Y write R = C[Y,Yᶜ]. We study the exchange spectrum spec(RRᵀ/q) and prove that it is independent of Y exactly when d ≤ 3. Since the order-two case is trivial and no symmetric conference matrix of order four exists, order six is the unique nontrivial case; its spectrum is {1/5, 4/5, 4/5}. For the associated diagonal-control transfer, the twenty balanced sign vectors in {±1}⁶ are exactly the maximizers of each degree-three Schur sector over [−1,1]⁶.
>
> For Hermitian conference matrices of order six, the conference identities fix the first two exchange moments, while squared real triangle holonomy parametrizes the complete Pareto frontier of the three degree-three sectors. Cutwise constancy of any one sector holds exactly for matrices equivalent, under switching and permutation, to a real symmetric conference matrix. An averaged squared-holonomy defect bounds the Frobenius distance from that class globally from below and locally from above. We interpret the order-six transfer through a conference interferometer, separating intrinsic, oriented, and calibrated observables and identifying the external resource required for direct three-fermion emulation; this is a theory and design-limit analysis, not a report of a built device. In arbitrary real dimension, singular values classify unframed port transfers; for invertible transfers, orientation adds exactly the determinant sign, and the determinant is, up to scale, the unique minimal-degree orientation-covariant polynomial.

---

### Robust Recovery of Sign Matrices from Balanced Fourth Traces

[PDF](https://tavisrudd.github.io/balanced-trace-decoding/main.pdf) · [repo](https://github.com/tavisrudd/balanced-trace-decoding) · [visual guide](https://tavisrudd.github.io/balanced-trace-decoding/visual_proof/matchings.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25167389-blue.svg)](https://doi.org/10.5281/zenodo.25167389) · First public deposit 2026-12-13 ([10.5281/zenodo.25167390](https://doi.org/10.5281/zenodo.25167390))

Choose half the vertices of a signed complete graph and read one bit from its fourth trace. Changing two choices independently gives four readings whose sum modulo two isolates the edges between the two pairs. Moving each test to fresh halves protects the decoder against bad readings.

> **Abstract.** How much of a symmetric sign matrix with zero diagonal can we recover by reading the fourth spectral moment on half its indices at a time? For order $n=2d$ with $d\ge 5$ and $d\equiv 1\pmod{4}$, a deterministic nonadaptive list of $O(n^2)$ distinct principal submatrices suffices even when an adversary corrupts a fixed positive fraction of the readings. Recovery takes polynomial time up to switching and global reversal. One bit per rounded trace suffices. In this binary model the exact clean cost is $D=\binom{n}{2}-n$, attained using at most two exchanges from a fixed half. For any fixed positive number of errors, logarithmic redundancy over $D$ is necessary and sufficient as $n$ grows. The robust construction uses seven perfect matchings to turn balanced queries into bilinear measurements. Translating each four-query test separately prevents one corrupted trace from damaging several entries of a product code.

---

## Approximation and Simulation

### Sharp Support Bounds for Offline and Streaming Softmax Attention

[PDF](https://tavisrudd.github.io/attention-subset-cost/main.pdf) · [repo](https://github.com/tavisrudd/attention-subset-cost) · [visual guide](https://tavisrudd.github.io/attention-subset-cost/visual_proof/support.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25166984-blue.svg)](https://doi.org/10.5281/zenodo.25166984) · First public deposit 2026-12-13 ([10.5281/zenodo.25166985](https://doi.org/10.5281/zenodo.25166985))

If five pairs suffice to explain a finished answer, why might the cache need six slots? A final token can reveal which earlier records the answer must use.

> **Abstract.** How many original key–value pairs must remain available to approximate softmax attention uniformly over a ball of queries? We prove sharp asymptotic bounds for two costs. Offline we count the pairs in the final reweighted subset. In a stream we count the peak number still eligible for that subset when deletion is irreversible. Both models use one set of nonnegative weights for all queries. Fix the key dimension $h$, value dimension $d$ and positive query radius. For $N$ unit-ball keys, positive masses and values of diameter at most one, put $L=\log(1/\varepsilon)$ and $R=(L/\log L)^h/h!$. As the uniform error $\varepsilon$ tends to zero, the worst-case offline and deterministic streaming costs are asymptotic to $\min(N,dR)$ and $\min(N,(d+1)R)$ respectively, uniformly in $N$. Offline one can preserve the ratio directly. In a stream a heavy final arrival can expose the normalizing sum, even when the algorithm remembers the entire history and chooses the weights at the end. When values equal keys and diameter two is allowed, both costs are asymptotic to $\min(N,R)$.

---

### Sharp State Complexity of Editable Softmax Attention

[PDF](https://tavisrudd.github.io/editable-softmax-attention/main.pdf) · [repo](https://github.com/tavisrudd/editable-softmax-attention) · [visual guide](https://tavisrudd.github.io/editable-softmax-attention/visual_proof/editable-guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25467633-blue.svg)](https://doi.org/10.5281/zenodo.25467633) · First public deposit 2026-12-21 ([10.5281/zenodo.25467634](https://doi.org/10.5281/zenodo.25467634))

Two stores can give the same answer to every query. Replace one record they share and the answers can separate. How much must a streaming algorithm remember about records that seem interchangeable today? The answer depends on whether the store has room for one more record before anything is deleted.

> **Abstract.** How much information must a stream retain if any live key–value pair can be supplied again for deletion? We prove sharp bounds for deterministic softmax attention with bounded inputs, fixed dimensions and uniform additive error. For key dimension $h$ and log inverse error $L$, the capacity threshold is asymptotic to $(L/\ln L)^h/h!$. Above it, the leading cost in bits is the sum of a precision cost and a count cost. We encode both choices in the same history and separate them by deleting common records. For sparse histories a full store can omit one absolute key, even under repeated edits. For scalar keys we determine the leading cost at every capacity.

---

### The Information Revealed by Future Attention Queries

[PDF](https://tavisrudd.github.io/attention-observability/main.pdf) · [repo](https://github.com/tavisrudd/attention-observability) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25503335-blue.svg)](https://doi.org/10.5281/zenodo.25503335) · First public deposit 2026-12-21 ([10.5281/zenodo.25503336](https://doi.org/10.5281/zenodo.25503336))

A weighted average hides the total weight. Append a new record and the distance the average moves gives a clue to that total. How much can we learn if the answers are noisy? Take 4096 old records and 64 appends per copy with squared radius bound R = 1. Under a Euclidean tolerance the factor in the error bound rises from eight to sixty-four when the old values can have full norm instead of zero. These factors describe the rate up to constants before saturation.

> **Abstract.** Softmax attention returns a weighted average. How accurately can an observer recover the total weight from noisy answers after appending bounded records to fresh copies of a hidden prefix? We prove matching bounds on the worst relative error under a product of conjugate norms. Opposite probe values cancel the old numerator, but the old values still enter the error allowance. For the Euclidean norm at bounded scores, the error grows with the square root of the ratio of prefix length to probe length when the old values vanish. It grows linearly in that ratio when the old values can have full norm, up to saturation. At one fixed query, suppose all old records have zero value and share one unknown weight from a widely separated dictionary. For short lists of probes from that dictionary we determine the exact number of fresh copies needed for identification with adaptive or fixed probes.

---

### Detecting Rare Overlap with Paired Maximum Registers

[PDF](https://tavisrudd.github.io/rare-overlap-sketches/main.pdf) · [repo](https://github.com/tavisrudd/rare-overlap-sketches) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25499222-blue.svg)](https://doi.org/10.5281/zenodo.25499222) · First public deposit 2026-12-21 ([10.5281/zenodo.25499223](https://doi.org/10.5281/zenodo.25499223))

Two sites record the keys they see. When they compare notes, they need to distinguish one shared key in sixteen from one in eight. Each site kept just the largest random mark in every bucket. Which marks should six bits represent?

> **Abstract.** Two streams share a small fraction of their keys. Each stream reports only the largest random mark in each of $m$ buckets, with a common hash on shared keys. How should one spend $M$ possible nonempty register values when the mean load lies between $1$ and $2^L$? For $M\ge4L$, distinguishing overlap $r$ from $2r$ at fixed error has optimal worst-case bucket count of order $\frac{1}{r^2\min\{M,(M/L)\log(1+L/(Mr))\}}$. One mark law, common to all buckets and chosen before the load, works for all $0<r\le1/4$. The test estimates the load and weights ties by their observed values. We prove matching bounds for independent Poisson buckets and for two sets of equal fixed size $n$, where $mr\ge1$ and the intersection sizes are $\lfloor nr\rfloor$ and $2\lfloor nr\rfloor$. Two layouts using the same space can differ even in whether their full arrays permit consistent testing.

---

### How Many Labels Keep EM Fast When Follow-Up Fails?

[PDF](https://tavisrudd.github.io/tropical-missing-information/main.pdf) · [repo](https://github.com/tavisrudd/tropical-missing-information) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25473335-blue.svg)](https://doi.org/10.5281/zenodo.25473335) · First public deposit 2026-12-21 ([10.5281/zenodo.25473336](https://doi.org/10.5281/zenodo.25473336))

Suppose two laboratories can resolve the same missing distinction. One tests a rare category. The other has to screen a much larger group. How many extra tests must a study budget for if it needs to keep working when either laboratory closes?

> **Abstract.** A study records a category for everyone and obtains exact labels by random follow-up within categories. Which categories should it sample if whole follow-up channels can fail? We study local population expectation–maximization in finite exponential families whose record weights are real powers of a rarity parameter t times positive constants. We give a finite test for the number of modes meeting a prescribed gap threshold after every allowed failure. One row of the test identifies a worst failure. The same rows give the optimal exponent of expected labeling cost. In a three-channel study, allowing one failure raises the minimum setup price from 2 to 5 and changes the label cost from order t³ to order t². With full follow-up, minimum-price selection for a constant gap is fixed-parameter tractable in the dimension and failure budget. Allowing any fixed positive rational power of slowdown makes the decision problem W[1]-hard in the dimension even without failures.

---

### Sharp Thresholds for Positive Quadrature on the Circle After Random Sampling and Adversarial Erasures

[PDF](https://tavisrudd.github.io/random-circle-quadrature/main.pdf) · [repo](https://github.com/tavisrudd/random-circle-quadrature) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25503343-blue.svg)](https://doi.org/10.5281/zenodo.25503343) · First public deposit 2026-12-21 ([10.5281/zenodo.25503344](https://doi.org/10.5281/zenodo.25503344))

Moving one of five equally spaced points can defeat every choice of weights. Why does the longest gap nevertheless predict success for random points?

> **Abstract.** How large must a sample of $M$ independent uniform points on the circle be to integrate all trigonometric polynomials of degree at most $k$ exactly, even if an adversary can erase $h$ points after seeing the sample? We prove that the leading threshold is the classical spacing threshold for preventing an empty arc longer than $1/(k+1)$ after erasures. For $h/\log k\to a<\infty$ it is $C(a)k\log k$, where $C(0)=1$ and for $a>0$ the constant $C(a)>a$ solves $C-a+a\log(a/C)=1$. For $h/\log k\to\infty$ it is $kh$. Both conclusions below hold with probability tending to one. A fixed fraction above the threshold, after every allowed deletion all surviving points can receive weights comparable to the reciprocal of the original sample size. A fixed fraction below it, some deletion defeats every nonnegative rule. A largest gap alone cannot certify exactness. We control the combined length of long gaps in short arcs and rotate a regular grid separately in each arc. For nonnegative rules we also prove two high-probability results. The gap test is exact at criticality for fixed $h$, and the minimum count in an open arc of length $1/(k+1)$ gives the first failing budget when $(k+1)^3=o(M)$.

---

### Minimax Reconstruction of Ordered Families in Total Variation

[PDF](https://tavisrudd.github.io/ordered-reconstruction/main.pdf) · [repo](https://github.com/tavisrudd/ordered-reconstruction) · [visual guide](https://tavisrudd.github.io/ordered-reconstruction/visual_proof/ordered.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25166997-blue.svg)](https://doi.org/10.5281/zenodo.25166997) · First public deposit 2026-12-13 ([10.5281/zenodo.25166998](https://doi.org/10.5281/zenodo.25166998))

A detector retained the pulse locations but lost their signs. Can a single distribution on signs approximate every setting of the detector? The probability shared by successive settings determines the answer.

> **Abstract.** Which single distribution best approximates every law in a family? Consider laws on a finite space indexed by finitely many ordered settings or varying continuously over a compact interval. Assume each outcome probability rises and then falls, with its own peak. We prove that the minimax total variation error equals the maximum, over increasing paths, of the sum of successive distances divided by the number of vertices. A witness needs at most one vertex per outcome. For binomial laws on any closed bias interval we construct an attaining distribution from a partition of the counts and an envelope of cumulative probabilities. With rational endpoints of at most $H$ bits, we certify both a reconstruction and the optimum to error $2^{-P}$ in $(m+1)\mathrm{poly}(P+H+\log(m+1))$ bit operations for $m$ trials. Over the full bias range the best worst-case overlap is asymptotic to $2\sqrt{\log m}/(\pi\sqrt m)$. Independent reconstruction of the individual trials achieves only $2^{-m}$.

---

### Private Simulation of Product Laws from a Known Law or an Observed Sample

[PDF](https://tavisrudd.github.io/private-multisampling/main.pdf) · [repo](https://github.com/tavisrudd/private-multisampling) · [visual guide](https://tavisrudd.github.io/private-multisampling/visual_proof/simulation.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25167005-blue.svg)](https://doi.org/10.5281/zenodo.25167005) · First public deposit 2026-12-13 ([10.5281/zenodo.25167006](https://doi.org/10.5281/zenodo.25167006))

The simulator protects either a known distribution or an entire sample from it. The density constraint acts before sampling error smooths the release. This ordering determines the extra privacy budget.

> **Abstract.** How much privacy budget does it cost to simulate a product law when the simulator learns its parameter from a sample? We require the release probabilities under any two inputs to agree within a factor $e^\epsilon$ and measure total variation on the entire release. For $N$ categorical outputs on a fixed alphabet of $d+1$ letters, we determine the constant following $(d/2)\log N$ in the minimum budget for fixed error, both for a known law and for $n$ observations with $n/N\to C\ge 1$ finite. In the sample model a density bound applies before Gaussian smoothing by the observation error. The unique optimal local component is constant on a ball at $C=1$. For every $C>1$ its support has infinitely many radial shells. The extra budget over knowing the law decreases strictly with $C$ and is of order $1/C$ as $C$ grows after the proportional limit.

---

### The Price of Adaptivity in Recovering Multivariate Laplace Transforms

[PDF](https://tavisrudd.github.io/adaptive-laplace-recovery/main.pdf) · [repo](https://github.com/tavisrudd/adaptive-laplace-recovery) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25817609-blue.svg)](https://doi.org/10.5281/zenodo.25817609) · First public deposit 2026-12-31 ([10.5281/zenodo.25817610](https://doi.org/10.5281/zenodo.25817610))

Measurements on the axes locate the scales where the transform changes. How much does it cost to learn which scales occur together?

> **Abstract.** How many point evaluations determine a Laplace transform to fixed relative accuracy if we can redesign the experiment only between batches? We consider finite probability laws on $[0,R]^d$ whose transforms stay above $2/5$ on the unit simplex. In the plane one batch costs order $(\log R)^2$ evaluations, two cost $(\log R)^{2/3}$, and full adaptivity costs $\log\log R$. We give matching bounds for every number of batches in fixed dimension. Early batches locate drops along each axis, leaving the last batch to resolve combinations of the remaining locations. This cost persists for randomized algorithms given the support and exact derivatives of any fixed order. The upper bound needs only rounded values. For a planar promise test separating two-site fits from high approximation costs, measurements on the axes suffice.

---

## Exact Sampling Distributions

### Reconstructing the Distribution of Sample Skewness at Fixed Sample Size

[PDF](https://tavisrudd.github.io/skewness-distribution/main.pdf) · [repo](https://github.com/tavisrudd/skewness-distribution) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25112671-blue.svg)](https://doi.org/10.5281/zenodo.25112671) · First public deposit 2026-12-12 ([10.5281/zenodo.25112672](https://doi.org/10.5281/zenodo.25112672))

For six observations the density has a corner at zero and vertical tangents at ±1/√2. Section 4 gives a single real formula on the two positive intervals. Sections 5–9 give the order bounds and monodromy groups.

> **Abstract.** How can we recover the exact density of signed sample skewness from its behaviour at one end of its range? For n ≥ 3 independent observations from a common normal distribution, we give a system of n − 2 differential equations that carries the density across every critical value. On each interval between critical values we determine the least order of a scalar differential equation for the density. Allowing polynomial nonlinearities saves one derivative for odd n and none for even n. We also obtain sharp bounds for recurrences of the even moments. Continuing solutions around the critical values gives a group of transformations called monodromy. For six observations one real hypergeometric integral gives the density. Periods of a K3 surface explain the two exceptional primes in the matrix reductions of the monodromy group. For seven observations the group has infinite index in the integral orthogonal group, yet an integral isometry can be matched by monodromy at every modulus exactly when it can be matched modulo 30. The resulting congruence closure has index 480. Finite quotients of odd order separate the elements of determinant-one monodromy but miss an involution in its integral congruence closure.

---

### A K3 Period for Sample Skewness with Five Observations

[PDF](https://tavisrudd.github.io/skewness-k3-five/main.pdf) · [repo](https://github.com/tavisrudd/skewness-k3-five) · [visual guide](https://tavisrudd.github.io/skewness-k3-five/visual_proof/five.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25156731-blue.svg)](https://doi.org/10.5281/zenodo.25156731) · First public deposit 2026-12-13 ([10.5281/zenodo.25156732](https://doi.org/10.5281/zenodo.25156732))

Each ordering of the five centered observations contributes the same integral. To identify its absolute size, the proof compares periods on two conjugate elliptic surfaces.

> **Abstract.** We prove that the density at zero of unadjusted sample skewness for five independent observations from the same nondegenerate normal law is $\frac{\Gamma(1/8)\Gamma(3/8)}{6\pi\,\Gamma(5/8)\Gamma(7/8)}$. The density is a normalized K3 period. To determine its absolute scale without equations for an isomorphism, we mark two conjugate elliptic surfaces and bound the denominator of a rational ratio of squared periods. A short rational enclosure then singles out the value. As a consequence, the central density is transcendental and algebraically independent of π; assuming the Hodge-cocharacter degree theorem for effective Kontsevich–Zagier periods, its minimal π-clearing exponent is two.

---

### A K3 Period for the Density of Sample Skewness at Zero

[PDF](https://tavisrudd.github.io/skewness-k3/main.pdf) · [repo](https://github.com/tavisrudd/skewness-k3) · [visual companion](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25111166-blue.svg)](https://doi.org/10.5281/zenodo.25111166) · First public deposit 2026-12-12 ([10.5281/zenodo.25111167](https://doi.org/10.5281/zenodo.25111167))

The probability of skewness within a small tolerance h of zero is asymptotic to 1.37820… times h.

> **Abstract.** How often do six independent draws from the same normal distribution give a sample with almost no skewness? The sampling law of skewness has been studied since Fisher's work in 1930. For six observations the density of unadjusted skewness has a corner at zero. We prove that its height is 0.68910… and evaluate it exactly in terms of Gamma values at fractions with denominator 120. This gives a local benchmark for approximations to the sampling law. We identify a cycle on a K3 surface and compare its period with elliptic periods. This comparison leaves a discrete ambiguity in the scale, which a certified interval resolves. As a consequence, the central density is transcendental and algebraically independent of π; assuming the Hodge-cocharacter degree theorem for effective Kontsevich–Zagier periods, its minimal π-clearing exponent is one.

---

### Recovering Rare Peaks of Sample Skewness from Graph Moments

[Repository](https://github.com/tavisrudd/skewness-peaks) · [PDF](https://tavisrudd.github.io/skewness-peaks/main.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25141297-blue.svg)](https://doi.org/10.5281/zenodo.25141297) · First public deposit 2026-12-13 ([10.5281/zenodo.25141298](https://doi.org/10.5281/zenodo.25141298))

[Visual guide](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf)

Imagine estimating a sum of 1 and a millionth. A calculation accurate to one part in a thousand could miss the smaller term entirely. Which normal samples contribute to a high moment of skewness? Counting large components in a random graph lets us measure the contribution that the total can hide.

> **Abstract.** A high moment can be known to small relative error even if an entire peak of the contributing samples has been missed. Let $G$ be the skewness of a normal sample of size $n$. We prove that under bias by $G^{2m}$, the probabilities of the two peaks of $\sqrt n\,G^2$ each agree with an exact graph probability to exponentially small relative error. This holds in a fixed neighbourhood of the transition in $m/\sqrt n$, even when one peak is exponentially rare. We separate the peaks by applying a polynomial approximation to groups of terms held fixed across moment orders. Evaluating the graph probabilities by a saddle point gives relative error $O(m^{-1/2})$ on each side. We also obtain conditional Gaussian weak limits at both peaks.

---

### Survival of Singularities in Weighted Sample Skewness

[PDF](https://tavisrudd.github.io/weighted-sphere-moments/main.pdf) · [repo](https://github.com/tavisrudd/weighted-sphere-moments) · [visual guide](https://tavisrudd.github.io/weighted-sphere-moments/visual_proof/survival.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25156703-blue.svg)](https://doi.org/10.5281/zenodo.25156703) · First public deposit 2026-12-13 ([10.5281/zenodo.25156704](https://doi.org/10.5281/zenodo.25156704))

The positive weights are relative precisions normalized to sum to one. After centering and rescaling, the residual direction is uniform on a sphere. Applying unequal weights to identically distributed measurements generally gives a different law. For known n ≥ 3, the inverse algorithm returns the monic polynomial whose roots are the weights, including repetitions. Its arithmetic bound covers construction of this polynomial. Extracting the roots is a separate step.

> **Abstract.** We prove that every critical value of the weighted cubic on a centered unit sphere is a singularity of its density. This law describes standardized skewness for independent Gaussian readings of a common mean with known relative precisions. As \(n\) varies, two contributions at one height can cancel for any prescribed positive odd number of orders. Separating Airy oscillations on three rays gives multiplicities that determine the least differential order of the characteristic function and the least recurrence width of the even moments. The width is generically exponential. Yet for known n ≥ 3, applying the power-sum generating-series method and fast Newton-basis conversion computes the first n − 1 nonconstant even moments in quasi-linear arithmetic time, and recovers from them, in the same time bound, the monic polynomial whose roots are the normalized weights.

---

### Samples with Three Values and the Joint Law of Skewness and Kurtosis

[PDF](https://tavisrudd.github.io/skewness-kurtosis-law/main.pdf) · [repo](https://github.com/tavisrudd/skewness-kurtosis-law) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25554937-blue.svg)](https://doi.org/10.5281/zenodo.25554937) · First public deposit 2026-12-23 ([10.5281/zenodo.25554938](https://doi.org/10.5281/zenodo.25554938))

Take a few readings from a normal distribution and compute their skewness and kurtosis. The two numbers have an exact joint density, and it is not smooth. It breaks along curves traced by samples in which only three different values occur. The same curves control the differential equations that the density satisfies.

> **Abstract.** We study the exact joint density of sample skewness and kurtosis for $n\ge5$ independent readings from a normal distribution. We prove that the density fails to be smooth exactly on the $\binom{n-1}{2}$ curves traced by samples with three distinct values, together with their endpoints, and we give its leading term along each curve. We also find the rank of the system of differential equations that it generates. For $n$ from 5 to 10 the rank is 2, 6, 8, 13, 18, 23. Samples with two and three values are the vertices and edges of a simplex, and each edge lowers by one an Euler characteristic whose absolute value bounds the rank. If the readings repel one another with a generic exponent, the rank equals this bound, which is $\binom{n-2}{2}$. For the Jarque–Bera statistic we describe the values at which its density can be singular, and for four readings we show that it satisfies an irreducible equation of order four. For six readings we prove, with computer assistance, that the monodromy group is arithmetic.

---

### Sample Kurtosis, a Calabi–Yau Family, and Thin Monodromy

[PDF](https://tavisrudd.github.io/kurtosis-monodromy/main.pdf) · [repo](https://github.com/tavisrudd/kurtosis-monodromy) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25821550-blue.svg)](https://doi.org/10.5281/zenodo.25821550) · First public deposit 2026-12-31 ([10.5281/zenodo.25821551](https://doi.org/10.5281/zenodo.25821551))

Take six readings from a normal distribution and compute their kurtosis. Its exact density has four special values. Follow a formula for the density around one of them through complex numbers and it can come back changed. These changes form a group of integer matrices, and for six readings that group is a vanishingly small part of all the matrices that preserve the same form.

> **Abstract.** The exact density of sample kurtosis for $n$ independent normal readings satisfies a linear differential equation. Continuing its solutions around the singular values gives a group of integral matrices, the monodromy group. We prove that for $n=6$ this group is thin: it is Zariski dense in a symplectic group of rank four but has infinite index in the integral group, and modulo $\pm1$ it is a free product $\mathbb Z*\mathbb Z*\mathbb Z*\mathbb Z/2$. The density is then a period of a family of Calabi–Yau threefolds whose singular members lie over the Igusa quartic, the Burkhardt quartic and two other quartics with $\mathfrak S_6$ symmetry. For $n=7$ we prove, with computer assistance, that the group is a cocompact arithmetic group in $\mathrm O(2,2)$. For every even $n\ge8$ not divisible by three we prove that it is arithmetic, because two kinds of local minima of kurtosis give commuting transvections.

---

### Period Defects, Minimal Integration Dimension, and Moment Non-Vanishing for Exact Sampling Distributions

[PDF](https://tavisrudd.github.io/sampling-period-defects/main.pdf) · [repo](https://github.com/tavisrudd/sampling-period-defects) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25557630-blue.svg)](https://doi.org/10.5281/zenodo.25557630) · First public deposit 2026-12-23 ([10.5281/zenodo.25557631](https://doi.org/10.5281/zenodo.25557631))

Divide a level-set integral by the volume of a sphere and the result need not be a period. How many factors of π repair it, and how many variables does it then need?

> **Abstract.** The exact density of a location- and scale-invariant polynomial statistic of a normal sample is an integral over a level set in a sphere, divided by the volume of the sphere. How many factors of π must be restored before such a number is a period in the sense of Kontsevich and Zagier, and how many variables does an integral for it then need? Every conjugate of the Hodge cocharacter moves a period in r variables through a polynomial of degree at most r, by a theorem proved in Lean, and it multiplies π by the parameter. We deduce lower bounds for both numbers from the Hodge type of the level-set integral. For the skewness of seven observations the central density f₇(0) comes from a smooth fourfold, the intersection of a quadric and a cubic in ℙ⁶. Neither f₇(0) nor π f₇(0) is a period, while π³ f₇(0) is a period that no integral in at most two variables represents. The same exponents govern vanishing moments. Extending theorems of Rudge and Barez, we prove for independent Gamma variables with rational shape parameters that the moments of a nonzero polynomial cannot all vanish if an explicit weight of the shape parameters is zero, for example if their fractional parts have sum less than one. For two or more chi-squared variables with one degree of freedom the weight is positive, and the obstruction disappears.

---

### Working Notes in Mathematics and Statistics

[PDF](https://tavisrudd.github.io/init-working-notes/statistics-and-information.pdf) (Part A) · [Part B](https://tavisrudd.github.io/init-working-notes/probability-geometry-and-computation.pdf) · [Part C](https://tavisrudd.github.io/init-working-notes/voting-ranking-and-games.pdf) · [Part D](https://tavisrudd.github.io/init-working-notes/positivity-and-hidden-structure.pdf) · [Part E](https://tavisrudd.github.io/init-working-notes/categories-and-discrete-structures.pdf) · [Part F](https://tavisrudd.github.io/init-working-notes/harmonic-analysis-and-interpolation.pdf) · [Part G](https://tavisrudd.github.io/init-working-notes/arithmetic-geometry-and-representation-theory.pdf) · [Part H](https://tavisrudd.github.io/init-working-notes/observation-inference-and-dynamics.pdf) · [Part I](https://tavisrudd.github.io/init-working-notes/periods-and-algebraic-geometry.pdf) · [Part Z1](https://tavisrudd.github.io/init-working-notes/preprints/price-of-global-positivity.pdf) · [Part Z2](https://tavisrudd.github.io/init-working-notes/preprints/distinguishable-temperatures.pdf) · [Part Z3](https://tavisrudd.github.io/init-working-notes/preprints/zeros-and-decay.pdf) · [Part Z4](https://tavisrudd.github.io/init-working-notes/preprints/statistical-price-of-independence.pdf) · [Part Z5](https://tavisrudd.github.io/init-working-notes/preprints/observers-arrow-of-time.pdf) · [Part Z6](https://tavisrudd.github.io/init-working-notes/preprints/non-adaptive-gradient-descent-synthesis.pdf) · [repo](https://github.com/tavisrudd/init-working-notes) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25574602-blue.svg)](https://doi.org/10.5281/zenodo.25574602) · First public deposit 2026-12-23 ([10.5281/zenodo.25574603](https://doi.org/10.5281/zenodo.25574603))

Working notes with one topic to a chapter. Each chapter is self-contained, and a table gives the version in which each theorem first appeared.

> **Abstract.** This volume collects theorems with complete proofs, one topic to a chapter. Each chapter states its hypotheses in full and can be read on its own. If it uses a result of another chapter, it says so. Part A, Statistics and Information, is about Bayesian inference and mixture models, exact and approximate sampling, likelihood ratio, permutation and randomisation tests, estimation and information geometry, the memory and the number of samples that inference needs, the value and the cost of information in sensing and planning, what surveys and experiments determine, recurrences for sequences from probability and combinatorics, and related inequalities. Part B, Probability, Geometry, and Computation, is about rounding to lattices, optimal polynomial designs and Poncelet polygons, summation and products in one pass, serial correlation and elliptic L-values, heat flows of polynomials with random roots, critical percolation, coarse-grained entropy production of Markov chains, and the calibration of tempered posteriors. Part C, Voting, Ranking and Games, is about stable matching and assignment markets, fair division, trading cycles, elections and majority cycles, round-robin tournaments, and equilibria of matrix games. Part D, Positivity and Hidden Structure, is about positive definite functions and kernels on graphs and groups, completely positive matrices, conditioned random samples, Markov blankets and circulation in particle systems and diffusions, and probability models with hidden sources. Part E, Categories, Logic and Discrete Structures, has the chapters: Weak Double Cycles Generate All Integer Relations Among the Directed Cycles of a Finite Digraph; Commuting Idempotent Taylor Theories Collapse Unless They Share a Characteristic; The Aufhebung of Vector Spaces: From Level l ≥ 2 to l+2 over Fields and to l+1 over Noncommutative Division Rings; On a Finite-Dimensional Vector Space, Functions of at Most l Linear Forms Are Recognised on Subspaces of Dimension l+1; Maps That Respect Moving One of Six or More Points on a Projective Line over an Infinite Field Are Algebraic; Compact Hausdorff Test Spaces Determine All Others Exactly When the Square Has a Light Map to One of Them; Three Laws of Logic as Choice from Pairs in Localic Toposes; Finitely Generated Algebraic Theories Model All Homotopy Types If Some Nonempty Algebra Has No One-Element Subalgebra, and Only Then; The Integral Regular Path Homology of the Chamber Graph of a Real Hyperplane Arrangement Is the Homology of Its Normal-Crossing Locus; The Magnitude Homology of Every Building Is Free on Chains of Opposite Chambers in Shrinking Spherical Residues; How Many Categories Have N Objects and All Hom-Sets of Size h: An Extremal Problem on Digraphs; The Shapes of Most Finite Categories, Given That Almost All Finite Semigroups Are 3-Nilpotent; For Every Connected Space, Some Small Category Sees Exactly Its Connected Coverings and the Point; A Finite Real Reflection Group with All Its Reflections as Generators Has Diagonal Magnitude Homology If and Only If Its Arrangement Is Supersolvable; Every Family of Finite Groups Closed under Subgroups Is Seen by Finite Structures; A Three-Element Multiplication Table Whose Powers Always See Phantom Points in the Next One; Stable Colourings of Graphs Can Form Any Finite Lattice; Fractional Edge Colourings of Multigraphs: A Share for Each Edge; When a Table Is Split in Two and Rejoined, Double Stars Give the Most False Rows for Their Loss of Information; Labelling Rules with Equal Counts on Sets of Equal Size: Matchings, Steiner Systems and Designs; Stable Colourings Shared by a Graph and One Reversible Chain Can Form Any Closure System in Any Finite Lattice; Two Exact Reductions Force Their Common Refinement Exactly When the Graph of Their Cell Intersections Is a Forest or the Refinement Separates All Points; Whole-Number Counts at Every Size Are Whole-Number Combinations of Orders; Three Exact Reductions of a Markov Chain That Each Forget a Different One of Three Coordinates Force the Triple If Every State Has at Most Three Successors; Homotopy Types and Finite Choice for Categories of Algebras; Centralizer Arity, Copy Number, and Polymorphism Bounds for Finite Clones; The Last Extinction of Integer Thinning Tables; Hodge-Orthogonal Stability, Positive-Definite Reversibility, and Noisy-Channel Forcing for Multimodal Fusion. Part F, Harmonic Analysis and Interpolation, has the chapters: Fourier Zeros of Positive Functions on the Line and a Half-Line; Infinite Divisibility and Critical Exponents for Finite Additive Convolution; Exact Zeros in a Strip and Convolution Roots of Positive Densities; Exponential Sums for Bilateral Laplace Transforms; Spherical Fourier Zeros and Simultaneous Derivative Bounds; Exterior Replicas of Fourier Jets Under a Line Interpolation Estimate; Critical Pulses for Layered Strings with Mixed Ends; Uniform Fourier Recovery on Products of Radial Blocks; The Cost of Fourier Zeros under Two Positivity Constraints; First Failure Degrees for Fractional Convolution Powers; Prescribed Cumulants at Fixed Strip Zeros; Fourier Zeros on Complex Quadrics under Exponential Decay; Cyclic Samples and Exact Real Fourier Zeros; Prescribing the First Failing Degree and the Real-Root Threshold; Fourier Zeros at the Critical Tube Width; Minimax Garbling of Binary Experiments Across Affinity Orders; Weighted Exponential Completeness Under Logarithmic Perturbations; Relative Precision for Power Sums from Sparse Equal-Prior Risks; Sharp Support Radii for Positive Measures with Repeated Fourier Zeros on a Grid; Least-Favourable Orders for Affinity and Log Affinity; The Smallest Ball Cancelling Odd Harmonics on Three Axes; Heat Scale Counts for Inverse Powers at Fixed Relative Error; Sharp Score Bounds for Positive Exponential Transforms on Intervals and Spheres; Binary Ghosts, Sharp Cyclotomic Support Optimality, and Density Dichotomy for Finite-Window Discrete Tomography; Spectral Delay and the Cost of Extrapolation; The Supremum for Strings with Fixed Inventory; How an Optimal Delay Pattern Changes; Why an Optimal String Must Mix; Spectral Delays from Diffusion on a String; Two Smooth Squares on a Line or Circle; Single Layers Detect Green Kernel Order; Sharp Width for Finite Differences; Continuous Families of Factors at a Zero; Stability of the Narrow Layer Test. Part G, Arithmetic Geometry and Representation Theory, has the chapters: Sparse Relations among Averaged Weyl Densities of Spanning Reduced Subsystems in Type BC; Principal Polarizations on Powers of Trace Kernels; Gaussian Rayleigh Quotients, Adjacent SLE(8) Partition Functions, and Real Periods; Testing Full Symplectic Monodromy by Mean Extension Orders; Zeros from Split-Cubic Counts under the Riemann Hypothesis and Two Prime Estimates for Odd Symmetric Powers; Transfers of Curve Classes on Powers of Odd Cyclic Trace Kernels; Joint Symmetry from the Upper Tail of Extension Orders; Cycle Weights on Four or Five Parallel Paths under Artin and Interpolation Hypotheses; Curve Classes and Split Torsors on Odd Galois Trace Kernels; Finite Bounds and Growth of Symplectic Extension Means; Dyadic Signs and Frobenius Angle Ranks; Sharp Cutoffs for Determinants of Laurent Interval Sections; Nef Twists and Euler Polynomials on Products of Curves; Zeros up to Fixed Height from One Noisy Interval of Split Counts under the Riemann Hypothesis and Two Prime Means; Recovering Frobenius Polynomials from Paired Extension Orders; Kernels and Determinants of Two-Branch Jacobian Height Jumps; Symplectic Spectra from Weighted K3 Reductions with Full Orthogonal Image; Conditional Descent for Three Families of Artin Twists; Twice the Minimal Curve Class on Two Families of Trace Powers; Minimum Coefficient Extensions and First Vanishing Layers; Fixed-Height Zeros of Odd Symmetric Powers from Two Blocks of Split Counts and Quartic Counts under the Riemann Hypothesis; One Threshold for Element Orders in Galois Closures; Independent Sunset Fibres; Uncut Sunset Periods; Isogenies in the Equal-Mass Sunrise Family; A Shared Threshold for Hecke Eigenvalues in Short Prime Intervals; Prime Supports of Rational Parameters; One-Bit Recovery of Zeros and Prime-Square Poles from One Block; Equal Radicals of Primitive Triples; A Real Obstruction for the Sunset Pair; Labelled Character Probes for Reciprocal Spectra; Signed Speed from One Epoch; Recognizing Infinite Families of Isogenous Integer Specializations; Polynomial Möbius Sums and Sample Skewness-Kurtosis Varieties; Hyperoctahedral Projectors, Wild 2-Adic Conductors, and Symmetric-Power Analytic Ranks; Alternating Cohomology, Polynomial Möbius Sums, and Tate-Pole Bounds on the Seven-Observation Skewness Fourfold; Odd-Convolution Tate-Pole Bounds, Sunset K3 Picard Ranks, and Five-Edge Calabi–Yau Analytic Ranks; Wild Local Conductor Laws, Multi-Term Convolution Kernels, and Symmetric-Power Analytic Ranks; Support Filtrations for Diagonalizable Groups. Part H, Observation, Inference and Dynamics, has the chapters: Colours and Word Lengths That Detect Time Reversal in Stationary Records; Lag Defects at a Fixed Law and Equilibrium Lifts of Marked Parity Records; Tilted Numerical Shadows and Reflections of Hermitian Pencils; Stable Recovery from Angular Affinities; Dependence and Time Reversal in Pooled Cosine Signs on a Haar Subtorus; Sharp Moment Recovery of a Compression Under a Balanced Complex Bingham Tilt; Recovering a Pencil Polynomial from a Tilted Likelihood Law with Repeated Slopes; Rank-Two Shadows of Four-Dimensional Hermitian Pencils with One Simple Difference; The State Cost of Prescribing Time Asymmetry in Deterministic Observations; Time Reversal After One Bit Deletion in Stationary Single-Flip Cube Chains; One Pair of Deterministic Labels on a Finite Stationary Reversible Chain with Free Hidden Law; Haar Packing and the Complex Double-Cap Conjecture; Binary Experiments on Irregular Log-Odds Meshes; Covariance Convexity for Entropic Quadratic Transport to a Centred Gaussian; Optimal Reweighted Particle Banks in Fixed Dimension; Covariance of the Gaussian Fit Under Sinkhorn Divergence; The Haar Price of the Qubit Identity; Relaxation under the Normalized Heat Score on a Torus; Common Weights for Attention at Multiple Scales; Recovering a Binary Experiment from Repeated Bayes Errors at Two Priors; The Least Classical Witness for a Depolarising Qubit; Time Reversal after Deleting a Bit; The Cost of Unequal Column Means in Reversible Tests; One Prior per Sample Size for Comparing Binary Experiments; Marginal Autonomy for Logarithmic Kernel Drift; Joint Log-Partition Compression for Ising Models; What Survives Imitation?. Part I, Periods and Algebraic Geometry, has the chapters: A Unique Singleton Among the Orientation Fields of a K3 Pencil; Counting Attractors in the Kurtosis Pencil; Seven Derivatives Determine the Scale of a Period Metric; Every p-Rank Occurs on Smooth Cubic Threefolds in Odd Characteristic; Dimension of the p-Rank Strata of Cubic Threefolds. Part Z, Syntheses and Compressions, has the chapters: The Price of Global Positivity; Sampling and Compressing a Gibbs Family; Zeros and Decay in a Strip; The Statistical Price of Independence; The Observer's Arrow of Time; The Spectrum of Non-Adaptive Gradient Descent: Positivity Barriers, Fractal Schedules, and the cot(pi/beta) Phase Diagram.

---

## Dynamical Systems and Networks

### Noise Chooses Six States: Barrierless Switching of Ten Kuramoto Oscillators

[PDF](https://tavisrudd.github.io/conference-noise-metastability/main.pdf) · [Repository](https://github.com/tavisrudd/conference-noise-metastability) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24986561-blue.svg)](https://doi.org/10.5281/zenodo.24986561) · First public deposit 2026-12-08 ([10.5281/zenodo.24986562](https://doi.org/10.5281/zenodo.24986562))

Ten oscillators coupled by a conference matrix can travel between six states of minimum energy without ever climbing uphill. Why does weak noise keep them near those six states for so long? Where the paths meet, the restoring force loses its linear term in three more directions. The oscillators have more room to wander at almost no energy cost there than along the narrow paths between junctions.

> **Abstract.** Consider ten identical Kuramoto oscillators coupled through a conference matrix, so that each pair either attracts or repels with unit strength. No configuration satisfies every pair, and the minimum energy is attained along a connected network: thirty arcs of minimum energy joining six binary states, in which every oscillator is in phase or in antiphase with the others. No energy barrier separates these states. We prove that weak noise of diffusivity ε nevertheless selects them and makes the system switch among them on the polynomial timescale ε^(−3/2). On that timescale the occupied state, observed at any finite set of times, converges to a random walk on the six states with explicit jump rates, both for the stationary process and for the process started from the stationary law near one state. The mechanism is entropic: at each binary state three transverse restoring rates vanish, so that, together with the direction along an arc, the energy rises only quartically in four directions, vanishing along the arcs through the state; the region around the state therefore outweighs the narrow arcs, which act as resistors. More generally, we prove the same selection and switching for graphs of straight arcs on a flat torus meeting at nondegenerate quartic junctions with a common number d > 2 of soft directions, on the timescale ε^(−(d+2)/4). Six oscillators coupled in the same way have isolated minima and relax at Arrhenius rates, exponentially slow in 1/ε.

---

### The Energy Barrier to Synchrony in a Split Square of Kuramoto Oscillators

[PDF](https://tavisrudd.github.io/kuramoto-split-square-barrier/main.pdf) · [repo](https://github.com/tavisrudd/kuramoto-split-square-barrier) · [visual guide](https://tavisrudd.github.io/kuramoto-split-square-barrier/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25317096-blue.svg)](https://doi.org/10.5281/zenodo.25317096) · First public deposit 2026-12-17 ([10.5281/zenodo.25317097](https://doi.org/10.5281/zenodo.25317097))

In the split square, escaping to lower energy and reaching synchrony cost the same to leading order. Every nearly optimal path passes close to one of four saddles in rescaled coordinates.

> **Abstract.** Does reaching synchrony cost more energy than escaping a stable nonsynchronous state? We prove that the two barriers agree to leading order for O’Keeffe’s path-corrected family of seven weighted clusters. Escape here means reaching any state of lower energy. Let s > 0 be the angular splitting and t ≥ 0 the shortfall in the baseline crossed-link density from its critical value. We determine the leading term of the barrier uniformly in both parameters. It has order s⁶(s + t)² as s + t → 0. At t = 0 the barrier vanishes to eighth order in s. Allowing a third, stiffer rotation to adjust produces a negative quartic term in the energy of the two soft rotations. Every asymptotically optimal path to either target must pass near one of four limiting saddles in rescaled coordinates.

---

### Almost Every Symmetric Start Reaches Structural Balance

[PDF](https://tavisrudd.github.io/structural-balance-almost-every-start/main.pdf) · [repo](https://github.com/tavisrudd/structural-balance-almost-every-start) · [visual guide](https://tavisrudd.github.io/structural-balance-almost-every-start/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25402666-blue.svg)](https://doi.org/10.5281/zenodo.25402666) · First public deposit 2026-12-19 ([10.5281/zenodo.25402667](https://doi.org/10.5281/zenodo.25402667))

When friends of friends influence one another, almost every symmetric group ends in at most two camps. Every other resting state has a direction in which small changes grow.

> **Abstract.** In the pure-influence model of structural balance, appraisals evolve by Ẋ = X² with the diagonal deleted, so that nobody appraises themselves. We prove that from Lebesgue-almost every symmetric start the group ends as one friendly faction, or as two that are friendly inside and hostile to each other. This is the symmetric case of a conjecture of Cisneros-Velarde, Friedkin, Proskurnikov and Bullo. The appraisals diverge in finite time, and the ratios of their magnitudes tend to one. The reason is convexity of the square, which gives every unbalanced equilibrium of the normalized gradient flow an unstable direction. For random starts whose law has a density and is unchanged when one individual's appraisals all reverse sign, the 2ⁿ⁻¹ balanced states are equally likely. The asymmetric case remains open.

---

### Reversible Obstructions and Transverse Stability in Asymmetric Pure-Influence Balance

[PDF](https://tavisrudd.github.io/asymmetric-pure-influence-balance/main.pdf) · [repo](https://github.com/tavisrudd/asymmetric-pure-influence-balance) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25510250-blue.svg)](https://doi.org/10.5281/zenodo.25510250) · First public deposit 2026-12-22 ([10.5281/zenodo.25510251](https://doi.org/10.5281/zenodo.25510251))

In the asymmetric pure-influence model, balanced manifolds are locally attracting for every group size, yet split-signature reversibility creates positive-measure non-balancing traps at n = 3 and reversible KAM 3-tori at n = 4.

> **Abstract.** In the asymmetric pure-influence model of structural balance, interpersonal appraisals evolve on real zero-diagonal n × n matrices by Ẋ = off(X²), where off deletes the diagonal. Cisneros-Velarde, Friedkin, Proskurnikov, and Bullo conjectured that for sufficiently large n, generic asymmetric starts diverge in finite time while their normalized directions converge to a scale-symmetric balanced equilibrium. We prove that Ẋ = off(X²) is the gradient flow of (1/3) tr(X³) with respect to the split-signature bilinear form tr(XY), which makes the flow simultaneously volume-preserving and time-reversible under σ(X) = −Xᵀ. From this structure we establish four results: (1) for every n ≥ 3, each (n − 1)-dimensional manifold of scale-symmetric balanced equilibria is locally normally hyperbolic and exponentially attracting, yielding an open positive-measure basin of finite-time balance and finite-time blow-up; (2) for n = 3, the system is integrable by quadratures and solutions starting in an explicit open set of positive measure exist globally without blow-up while, for almost every start in it, the normalized direction tends to a single directed edge; (3) for n = 4, a V₄-equivariant, σ-equivariant diagonal-similarity reduction around the quaternionic skew-orthogonal family produces a positive-measure Cantor family of invariant 3-tori on which X(t) stays bounded for all time and xᵢⱼ(t)xⱼᵢ(t) < 0 for all i ≠ j, and the same obstruction extends to every even-power flow Ẋ = off(X²ᵏ); and (4) for every even n = 2m ≥ 4, the transverse normal form (Uₚₚ = 0) around block-diagonal skew-symmetric equilibria has vanishing resonant terms of orders 2 and 3, with exact symbolic order-4 vanishing and five functionally independent quadratic first integrals at order 5 when n = 4 (yielding compact level sets on an open cone). Adding arbitrarily small skew-damping −γ(X − Xᵀ) breaks reversibility and eliminates all nonzero skew-symmetric equilibria. Generic convergence for n ≥ 5 remains open.

---

### Symmetry-Protected Selection and Instability of Irreducible-Representation Kernels in Convex Balance Flows

[PDF](https://tavisrudd.github.io/irrep-selection-convex-balance/main.pdf) · [repo](https://github.com/tavisrudd/irrep-selection-convex-balance) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25511806-blue.svg)](https://doi.org/10.5281/zenodo.25511806) · First public deposit 2026-12-22 ([10.5281/zenodo.25511807](https://doi.org/10.5281/zenodo.25511807))

Under normalized hollow strictly convex Hebbian balance flows, exact group symmetry selects a single irreducible-representation kernel from every generic invariant start, while breaking symmetry leaves every higher-dimensional irrep unstable.

> **Abstract.** We study the normalized hollow convex gradient flow Z' = off(φ(Z)) − λ(Z) Z on real symmetric zero-diagonal n × n matrices of unit Frobenius norm, where φ is real-analytic and strictly convex on an open interval containing [−1, 1] (encompassing one-step Hebbian plasticity φ(t) = t², leaky linear rate dynamics φ(t) = (1 − κt)⁻¹ for 0 < κ < 1, and Gaussian entropy ascent φ(t) = ρ/(1 + ρt) for 0 < ρ < 1 up to a factor 1/2). Let a finite group G act transitively on {1, …, n}. We prove four results. First, for every real G-irreducible subspace W of dimension k (1 ≤ k < n) with orthogonal projection P, Z_W = off(P)/‖off(P)‖_F is an exact equilibrium, and we determine its exact unrestricted Hessian index for both connected (r = 1) and disconnected (r > 1) support graphs; every k ≥ 2 irrep kernel has at least k(k − 1)/2 strictly unstable symmetry-breaking directions, so two-faction balanced states (k = 1) are the unique unrestricted sinks among irrep equilibria. Second, restricted to the G-invariant sphere S^G, Z_W has no unstable directions: it is an exponential sink when W has multiplicity 1, and lies on a projective Morse–Bott attracting manifold P^{m−1}(D) when W has multiplicity m > 1; for every transitive G-set (with arbitrary multiplicities) and every strictly convex analytic φ, every start Z(0) ∈ S^G whose largest eigenvalue has a single irreducible eigenspace W* converges exponentially to Z_{W*}. Third, for a multiplicity-free transitive G-set with q ≥ 3 irreps under an isotropic Gaussian start on V^G, eigenvalue variances scale as 1/d_i − 1/n and common-shift decoupling proves a strict probabilistic bias toward lower-dimensional irreps (on C_24, 26.91% combined for the two 1D irreps vs. 6.64% per 2D cosine harmonic, ratio 2.025×), whereas in regular representations with multiplicity m_ι > 1 this bias reverses. Fourth, for the n-neuron cosine head-direction ring (n ≥ 5, k = 2, φ(t) = t²), we derive the exact closed-form leading unstable eigenvalue ν_max(n) = √(n/(2(n − 2))) · (n − 4 + √(n² + 16))/(2n) (matching (1 + √5)/4 times α − β at n = 8), yielding sharp linear-stabilization thresholds for equivariance penalties and linear drives; numerically at n = 24, hard box clipping |W_ij| ≤ 1 also fails to hold the noisy cosine ring, collapsing to a saturated frustrated signed fixed point.

---

### Stochastic Collapse into Social Isolates in Structural Balance Dynamics

[PDF](https://tavisrudd.github.io/stochastic-collapse-social-balance/main.pdf) · [repo](https://github.com/tavisrudd/stochastic-collapse-social-balance) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25539202-blue.svg)](https://doi.org/10.5281/zenodo.25539202) · First public deposit 2026-12-22 ([10.5281/zenodo.25539203](https://doi.org/10.5281/zenodo.25539203))

In deterministic structural balance, isolated nodes are unstable saddles; adding independent multiplicative triad noise reverses stability and collapses the entire network into a single active triangle with $n-3$ social isolates.

> **Abstract.** In the deterministic normalized pure-influence model of structural balance, $Z' = \mathrm{off}(Z^2) - \mathrm{tr}(Z^3) Z$ on the unit Frobenius sphere $\mathcal{S}_n \subset \mathrm{Sym}_0(n)$ ($n \ge 4$), Lebesgue-almost every initial condition converges to a two-faction balanced state $Z_s$, while the switching-invariant isolated-node submanifolds $\{Z_{1j} = 0\ \forall j\}$ contain only unstable saddles. We prove that independent multiplicative triad noise reverses this local stability and turns every balanced single-triangle isolate state $Z_\triangle = E Z_{\mathbf{1}_3} E \oplus 0_{n-3}$ (leaving $n - 3$ social isolates) into a strict local stochastic attractor, driving $100\%$ empirical collapse from generic starts in the tested attracting parameter regimes. First, in continuous time, adding independent Brownian noise $\sigma V_\tau(Z)\,\mathrm{d}W_\tau$ to each triangle $\tau \in \binom{[n]}{3}$ with Itô spherical projection makes every $Z_\triangle$ an exact stochastic fixed point with exact tangential Lyapunov exponent $\Lambda_T^{\mathrm{It\hat{o}}}(3,\sigma) = -\frac{2}{\sqrt{6}} - \frac{\sigma^2}{3} < 0$ for all $\sigma \ge 0$; a computer-free Khasminskii proof establishes $\Lambda_N^{\mathrm{It\hat{o}}}(\sigma) \le C_0 - \frac{7}{384}\sigma^2 \to -\infty$ uniformly over all invariant measures on $\mathbf{RP}^2$, with formal small-$\sigma$ expansion $\frac{1}{\sqrt{6}} - \frac{7}{36}\sigma^2 + O(\sigma^4)$ and numerical threshold $\sigma_c^+ \approx 1.419$. Second, because each $V_\tau$ is a Riemannian gradient field, the Stratonovich form of the Itô-projected SDE is noisy gradient ascent on the exact effective potential $F_{\mathrm{eff}}(Z) = \frac{1}{3}\mathrm{tr}(Z^3) - \frac{\sigma^2}{4}\sum_\tau \|V_\tau(Z)\|_F^2$, whereas the pure Stratonovich SDE shifts the normal exponent by $+\frac{1}{4}\sigma^2$ (proved strictly positive for all $\sigma > 3^{1/2}6^{1/4}$, with formal small-$\sigma$ expansion $\frac{1}{\sqrt{6}} + \frac{1}{18}\sigma^2 + O(\sigma^4) > 0$, and observed positive throughout); moreover, anti-balanced triangles $-Z_\triangle$ also become locally attracting at large $\sigma$ (numerically above $\sigma_c^- \approx 2.603$). Third, in discrete time, tangent-space stochastic Euler with i.i.d. triangle-symmetric Bernoulli masking $B_\tau^{(t)} \sim \mathrm{Bern}(p)/p$ makes $Z_\triangle$ a strict local stochastic attractor on an explicit open step-size window $(\eta_{\mathrm{bd}}(p), p\sqrt{6})$, collapsing $100\%$ of uniform random starts—and $100\%$ of starts directly at full structural balance $Z_{\mathbf{1}_n}$—to $Z_\triangle$ across $n \in \{4, 5, 6\}$ at $p = 0.2, \eta = 0.48$, whereas projective normalization exhibits $0/15$ collapse from random starts at each $n \in \{4, 5, 6\}$. Fourth, we classify normal contraction on arbitrary finite simple graphs containing a triangle (yielding exact exponents for degrees $d_a \in \{0, 1, 2\}$, while $d_a = 3$ reduces to the complete-graph $3\times 3$ block), show that discrete asymmetric flows resist collapse on $(\frac{2}{3}p\sqrt{6}, p\sqrt{6})$ via an unstable cyclic skew mode, and generalize discrete local attraction to $4$-tuple-masked $4$-cycle balance onto $K_4 \oplus 0_{n-4}$.

---

### Global Canonical Hamiltonian Foliation and Positive-Measure Quasi-Periodicity in Asymmetric Structural Balance

[PDF](https://tavisrudd.github.io/hamiltonian-foliation-asymmetric-balance/main.pdf) · [repo](https://github.com/tavisrudd/hamiltonian-foliation-asymmetric-balance) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25545956-blue.svg)](https://doi.org/10.5281/zenodo.25545956) · First public deposit 2026-12-22 ([10.5281/zenodo.25545957](https://doi.org/10.5281/zenodo.25545957))

The asymmetric pure-influence ODE $\dot X = \mathrm{off}(X^2)$ admits an exact global parameterized family of $n$-DOF canonical Hamiltonian systems for every $n \ge 2$, refuting Conjecture 1(i) of Cisneros-Velarde et al. with strictly positive $n(n-1)$-dimensional Lebesgue measure for every even $n = 2m \ge 6$ (and all even $n \ge 4$ with the $n=4$ companion).

> **Abstract.** We prove that the asymmetric pure-influence ordinary differential equation of structural balance, $\dot X = \mathrm{off}(X^2)$ on the space $V$ of real $n \times n$ matrices with zero diagonal, admits an exact global family of semi-conjugate $n$-degree-of-freedom canonical Hamiltonian systems for every integer $n \ge 2$. For every invertible $A \in \mathrm{GL}_n(\mathbf{R})$, the real-analytic Hamiltonian $H_A(\theta, \rho) = -\sum_{i=1}^n \log \rho_i - 2 \log|\det(\mathrm{diag}(\cos\theta) A + \mathrm{diag}(\sin\theta))|$ on $(\mathbf{R}/2\pi\mathbf{Z})^n \times \mathbf{R}_{>0}^n$ with the standard Darboux symplectic form $\sum_{i=1}^n d\theta_i \wedge d\rho_i$ is globally semi-conjugate to $\dot X = \mathrm{off}(X^2)$ via an explicit smooth map $\Phi_A$. As a consequence, we refute Conjecture 1(i) of Cisneros-Velarde, Friedkin, Proskurnikov, and Bullo (2021) for every even $n = 2m \ge 6$ by a self-contained argument combining an analytic proof with a finite interval-arithmetic certificate (and, combined with the $n = 4$ refutation, for every even $n \ge 4$): the set of initial matrices in $V \cong \mathbf{R}^{n(n-1)}$ whose trajectories remain bounded, smooth, and quasi-periodic on embedded real-analytic invariant $2m$-tori for all time—neither reaching structural balance nor blowing up—has strictly positive $n(n-1)$-dimensional Lebesgue measure. This resolves the "sufficiently large $n$" clause left open at $n = 4$ and explains why all $\binom{2m}{m}$ degree-$m$ bipartition determinants are exact global first integrals of $\dot X = \mathrm{off}(X^2)$.

---

### Cubic Poisson Geometry, Balanced-Cut Controllability Obstructions, and Stochastic Leaf Confinement in Asymmetric Network Dynamics

[PDF](https://tavisrudd.github.io/poisson-balance-control/main.pdf) · [repo](https://github.com/tavisrudd/poisson-balance-control) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25548846-blue.svg)](https://doi.org/10.5281/zenodo.25548846) · First public deposit 2026-12-23 ([10.5281/zenodo.25548847](https://doi.org/10.5281/zenodo.25548847))

Controlled and stochastic asymmetric pure-influence dynamics on zero-diagonal matrices carry an intrinsic anticommutator cubic Poisson structure $\Pi = \frac{1}{2}\sum W_k \wedge V_k$ with infinite-dimensional Lie-algebra closure ($\dim \mathrm{Lie}_{\mathbf{R}}\lbrace V_i, W_i\rbrace = \infty$ for $n \ge 3$), exact balanced-cut and $(2n+4)$-dimensional single-edge controllability obstructions, simultaneous Itô–Stratonovich leaf confinement under independent diagonal noise, and explicit separable symplectic splitting integrators in $2n$ variables.

> **Abstract.** We develop the intrinsic cubic Poisson geometry, nonlinear controllability theory, stochastic leaf confinement, and symplectic integration of controlled and stochastic asymmetric pure-influence network dynamics, $\dot X = \mathrm{off}(X D(t) X) + L(t) X + X L(t) + \sum_{(i,j)\in S} u_{ij}(t)\,E_{ij}$, on the $N = n(n-1)$-dimensional space $V$ of real $n \times n$ matrices with zero diagonal. We prove that the global cubic bivector $\Pi(X) = \frac{1}{2}\sum_{k=1}^n W_k(X)\wedge V_k(X)$ defines an anticommutator Poisson structure on $V$ whose involutive leaf distribution $\mathcal{D} = \mathrm{span}\lbrace V_i, W_i\rbrace$ generates an infinite-dimensional real Lie algebra for every $n \ge 3$ and foliates the Zariski-open locus $V^{\mathrm{reg}}$ into $2n$-dimensional symplectic leaves of codimension $n(n-3)$ for $n \ge 5$ (rank $6$ inside $7$-dimensional $\mathcal{D}$-leaves at $n = 4$). Consequently, arbitrary diagonal controls $(D(t), L(t))$ are trapped inside a maximal integral manifold of $\mathcal{D}$, every ratio of ordered balanced bipartition determinants avoiding a directed edge-control set $S$ is an exact global invariant for even $n = 2m$, and no single directed edge control can restore controllability for $n \ge 4$ (closing an involutive distribution $\mathcal{D}^{(i,j)}$ of rank at most $2n+4$, or $9$ at $n=4$). Under independent diagonal Brownian noise, both Stratonovich and Itô solutions remain confined to the initial regular leaf almost surely up to exit or explosion, whereas transverse off-diagonal noise breaks confinement immediately. Finally, separability of the canonical leaf Hamiltonian $H_A(\theta,\rho) = T(\rho) + U_A(\theta)$ yields explicit symmetric symplectic integrators in $2n$ variables conserving all Casimir ratios identically in exact arithmetic.

---

### Rotation and Returns in an Aging Spring

[PDF](https://tavisrudd.github.io/rotation-and-returns/main.pdf) · [repo](https://github.com/tavisrudd/rotation-and-returns) · [visual guide](https://tavisrudd.github.io/rotation-and-returns/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25677197-blue.svg)](https://doi.org/10.5281/zenodo.25677197) · First public deposit 2026-12-27 ([10.5281/zenodo.25677198](https://doi.org/10.5281/zenodo.25677198))

A mass on a weakening spring may keep returning home, or leave for good. Slowly turning the stiff direction, without changing either stiffness, can prevent every return, up to an exact limit. Past that limit turning can backfire.

> **Abstract.** A mass on a weakening spring may keep returning home, or leave for good. Suppose the spring is stiff in one direction and soft in the other, and slowly turn those directions without changing either stiffness. Can the turning alone prevent every return? For planar springs that weaken as 1/t² with a fixed stiffness ratio, we prove the exact limit. If the spring must weaken in every direction, there is a fastest it can turn, and turning that fast is the best strategy. Over all ratios it raises the no-return threshold from 1/4 to 27/64, attained at a ratio of 9:1. The same ceiling holds for the stretched exponential, measured at its peak, as its aging exponent tends to zero. Above the threshold turning can backfire and produce more returns, while for strong, slowly aging springs it changes the count by at most a logarithmic term. At one special speed, the first return just above the threshold is timed by a clamped elastic beam. The spring turns out to be one example among several.


---

## Finite Geometry, Arcs, and Reed–Solomon Codes

### High-Weight Cosets of Generalized and Extended Reed–Solomon Codes

[PDF](https://tavisrudd.github.io/high-weight-grs-cosets/high-weight-grs-cosets.pdf) · [Repository](https://github.com/tavisrudd/high-weight-grs-cosets) · [![Version 1 concept DOI](https://img.shields.io/badge/Version_1_concept_DOI-10.5281%2Fzenodo.21682069-blue.svg)](https://doi.org/10.5281/zenodo.21682069) · First public deposit 2026-07-29 ([10.5281/zenodo.21682070](https://doi.org/10.5281/zenodo.21682070))

Classifies every coset of weight at least `r − 1` for arbitrary-redundancy (`r ≥ 6`) point-deleted GRS/EGRS codes in every characteristic above one explicit field bound, turning the top two syndrome shells directly into MDS/NMDS one-column extensions and aggregate weight enumerators.

> **Abstract.** Let a redundancy-r generalized Reed–Solomon code have evaluation set S = P¹(F_q) \ A, where |A| = s, with nonzero column multipliers. For r ≥ 6 and q ≥ 6(r+s) − 16 + ⌊2√(6(r+s) − 18)⌋, we classify every coset of weight at least r−1 in every characteristic. If s = 0, the covering radius is r−1, and its maximum-weight directions are the tangent and conjugate-secant points of the normal rational curve. If s > 0, the radius is r: omitted curve points have weight r, while tangents, conjugate secants, and interior points of rational secants incident with A give exactly weight r−1. For r ∈ {6,7} and q an odd power of two, a binary Lucas carrier joins the weight-(r−1) shell. We count the shells and their MDS/NMDS extensions and aggregate enumerators.
>
> The proof converts low-weight syndrome representations into split forms in a Hankel kernel. A simultaneous contraction reduces arbitrary redundancy to a cubic terminal problem. An exact genus-one count constructs witnesses outside the rank-two locus of the second catalecticant; above the threshold only the two characteristic-two carriers can obstruct it.

---

### Secant Defects with Prescribed Holes: Arcs, Caps, and Matching Designs

[PDF](https://tavisrudd.github.io/arcs-complete-outside-conic/arcs_complete_outside_conic.pdf) · [Repository](https://github.com/tavisrudd/arcs-complete-outside-conic) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21682567-blue.svg)](https://doi.org/10.5281/zenodo.21682567) · First public deposit 2026-07-29 ([10.5281/zenodo.21682568](https://doi.org/10.5281/zenodo.21682568))

Join every pair of points of an arc by a line. If we set aside some points of the plane as holes, how close can we come to covering the rest? The shortfall from the counting bound splits into a sum of local costs, each at least zero. What would equality look like? At every multiple crossing outside the arc and the holes, the lines must pair up as many points of the arc as possible.

> **Abstract.** Let A be an arc in a finite projective plane of order q and let H be any prescribed set of points disjoint from A. The first two secant moments give an exact defect identity: the amount by which the secant-covered points outside A ∪ H fall short of their counting ceiling is a sum of nonnegative local terms. When |H| = q + 1 and the secants cover everything outside A ∪ H, it yields |A| ≥ √(2q) + 3/2 − 8/√(2q), and the constant 3/2 survives any o(q^{3/2}) exempt points. At zero defect the concurrency classes of secants are maximum matchings forming a simple MATCH(k,⌊k/2⌋,1) design, realized in Desarguesian planes by concurrent chord families; positive defect gives quantitative deletion stability, and Hirzebruch's inequality shows that no such design with at least six points is realized in characteristic zero. For caps in PG(n,q) the identity persists with coplanar quadruples in place of C(k,4), giving |A| ≥ √2·q + 1/2 + 3/√2 − o(1) for complete caps in PG(3,q), against 1/2 + √2 from the counting bound.
>
> For holes on a nonsingular conic C ⊆ PG(2,q), let ρ_C(q) denote the minimum size. In characteristic two, a zero-defect C-complete arc with odd k ≥ 7 is an oval whose nucleus lies on C, and even k ≥ 6 forces a hyperoval. The coordinate triangle gives ρ_C(3) = 3; a kernel-checked classification gives ρ_C(16) = 9, and exhaustive classifications with kernel-checked witnesses give ρ_C(13) = 8, ρ_C(17) = 9, and ρ_C(19) = 10. The defect identity, equality criterion, and deletion stability are formalized in Lean.

---

### Secant–Hyperplane Defects of Complete Caps

[PDF](https://tavisrudd.github.io/secant-hyperplane-defects/secant_hyperplane_defects.pdf) · [Repository](https://github.com/tavisrudd/secant-hyperplane-defects) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22556906-blue.svg)](https://doi.org/10.5281/zenodo.22556906) · First public deposit 2026-09-07 ([10.5281/zenodo.22556907](https://doi.org/10.5281/zenodo.22556907))

Distributes the overlap loss of a complete cap in `PG(d,q)` over its hyperplane sections by an exact quadratic identity, and uses the resulting admissible section sizes to exclude five complete caps at the counting bound.

> **Abstract.** A cap in PG(d,q) is complete when every point off it lies on a secant. We show that the overlap loss of a complete k-cap, the number C(k,2)(q − 1) − θ_d + k of coincidences among the points its secants cover, is carried by every hyperplane in a prescribed amount: the loss inside a hyperplane meeting the cap in s points is the quadratic C(k,2) − θ_{d−1} + q·C(s,2) − (k − 2)s. Since that quantity lies between zero and the total loss, the hyperplane sections of a complete cap have sizes in a finite admissible set, which near the counting bound is very small. Feeding the admissible set into the hyperplane character equations, globally and through a fixed secant, gives integer feasibility conditions and a lower bound on the number of coplanar quadruples through every secant. These exclude complete caps of size 31 in PG(4,7), 37 in PG(4,8), 97 in PG(4,16), 293 in PG(6,8), and 387 in PG(6,9), each equal to the counting bound. A formal model shows that the degree constraints on coplanar quadruples cannot by themselves force collisions on a positive proportion of secants, so the hyperplane constraint is an essential ingredient. The identity extends to caps complete outside a prescribed set of holes.

---

### Integral Secant Distributions and Line-Code Obstructions for Complete (k,n)-Arcs

[PDF](https://tavisrudd.github.io/integral-secant-arcs/integral_secant_arcs.pdf) · [Repository](https://github.com/tavisrudd/integral-secant-arcs) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22087679-blue.svg)](https://doi.org/10.5281/zenodo.22087679) · First public deposit 2026-08-25 ([10.5281/zenodo.22087680](https://doi.org/10.5281/zenodo.22087680))

How much difference can a fraction of a line make? Count the maximal secants through each point, keeping separate tallies on and off the arc. Suppose the average in one tally is halfway between two and three. A point with two lines gives one pair and a point with three gives three pairs. Substituting 2.5 in the formula for counting pairs gives less than their average of two. Across the plane, such discrepancies can raise the lower bound on the size of a complete arc by an amount proportional to the order of the plane.

> **Abstract.** We study complete (k,n)-arcs through the numbers of maximal secants incident with each point. Splitting the exact block-pair count between the arc and its complement gives sharp integer bounds for both degree sequences; their real relaxation recovers the classical incidence bound. On every rational equality family with integral limiting degrees, the integer remainders give a positive linear improvement. For each factorization λ = uv, we make this improvement explicit when every external point lies on at least λ maximal secants. On characteristic-compatible families, near equality forces bounded modular repair, and completeness converts each repair point into further linear excess. In characteristic three, exact moment identities produce a small-weight word in the projective-plane line code. Its short line representation excludes a fixed linear neighborhood of the modular-repair bound and proves t_{2q/3+1}(2,q) ≥ q²/3 + 5q/3 − o(q) for q = 3^h. At the exact linear endpoint, the three-line equality cases reduce to two triangular cores, and both are impossible for all sufficiently large fields. An analogous parity argument improves the characteristic-two bound under double maximal-secant coverage. The integer theorem also applies to selected blocks of symmetric designs and to minimal multiple blocking sets and nonextendible projective codes.

---

### Reconstructing the Clebsch Code from Its Deep-Hole Syndrome Locus

[PDF](https://tavisrudd.github.io/clebsch-rigidity/clebsch_rigidity.pdf) · [Repository](https://github.com/tavisrudd/clebsch-rigidity) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21652792-blue.svg)](https://doi.org/10.5281/zenodo.21652792) · First public deposit 2026-07-28 ([10.5281/zenodo.21652793](https://doi.org/10.5281/zenodo.21652793))

Draw six points in `PG(2,11)`, no three in a line. Draw all fifteen lines through pairs of them, then erase everything except the points the lines missed. Can we recognize the code those six points defined? If the points left over lie on a conic, they fill it, and the six original points must form a Clebsch hexagon up to projective equivalence. The counting argument is a special case of the identity in *Secant Defects with Prescribed Holes*.

> **Abstract.** Let $A$ be a six-arc in $\mathrm{PG}(2,11)$ and let $\mathcal{U}(A)$ be the projective points on no chord of $A$: the projective deep-hole syndrome locus of its $[6,3,4]_{11}$ MDS code. We prove that $\mathcal{U}(A)$ lies on a conic if and only if $A$ is projectively equivalent to the Clebsch hexagon, and then $\mathcal{U}(A)$ is exactly a nonsingular conic. The deep-hole locus is thus a recognition invariant for the non-GRS Clebsch code up to monomial equivalence: from this locus we recover the parity-check geometry, the conic then determines its polarity, and Dye’s theorem identifies the stabilizer as $A_5$. From the decoder multiplicities we recover the Brianchon points, the self-polar triangles, and an intrinsic bipartition of the three-coordinate supports.
>
> From nearest-codeword ambiguity we reconstruct a complementary pair of conference two-graphs, equivalently a conference matrix up to switching and global negation. Either signed orbital representative satisfies $B^2=5I$, and the switching-invariant triangle products $c_{ijk}=B_{ij}B_{jk}B_{ki}$ give the support cubic, the sole nonsymmetric term in the diagonal determinant pencil of $B$. The decoder data thus yield incidence, symmetry, the conference structure, and the integral quadratic order $\mathbf Z[B]\simeq\mathbf Z[\sqrt5]$.
>
> We prove rigidity from a universal chord-defect identity and a partial-cover bound, and deduce one uniform consequence: any $k$-arc whose uncovered locus is a nonsingular conic has $q$ odd and $2k-3\le q\le(k(k-1)+3)/3$, so for each fixed $k$ the all-field conic-filling existence problem reduces to finitely many field orders.

#### Computational Strengthenings of Clebsch Syndrome Rigidity *(companion)*

[PDF](https://tavisrudd.github.io/clebsch-rigidity/clebsch_rigidity_computational_companion.pdf) · [Repository](https://github.com/tavisrudd/clebsch-rigidity) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21652792-blue.svg)](https://doi.org/10.5281/zenodo.21652792) · First public deposit 2026-07-28 ([10.5281/zenodo.21652793](https://doi.org/10.5281/zenodo.21652793))

Housed in `clebsch-rigidity`, this computational companion separates exhaustive finite checks from the conceptual proof and shows that `q = 11` is the unique field order admitting a conic-filling six-arc.

> **Abstract.** This companion maps the finite boundary of the structural reconstruction theorem for Clebsch syndrome rigidity. For a projective arc $A\subset\mathrm{PG}(2,q)$, let $\mathcal{U}(A)$ be the points on no chord of $A$. The geometric paper proves, without an exhaustive classification, that a six-arc in $\mathrm{PG}(2,11)$ whose uncovered locus lies on a conic is the Clebsch hexagon. Here exact finite computation sharpens that result and closes its remaining bounded parameter ranges. There are fifteen projective classes of six-arcs over $\mathbb{F}_{11}$; the Clebsch class is the unique one whose uncovered locus is contained in a cubic, and it is separated from every other class by a four-point gap in uncovered-set size. A Sylvester-graph obstruction shows that $q=11$ is the only field order admitting a conic-filling six-arc. Exhaustive orbit searches then classify all conic-filling arcs through eight points: only the projective four-frame over $\mathbb{F}_5$ and the Clebsch six-arc over $\mathbb{F}_{11}$ occur. The companion also preserves the original $q=13$ computations underlying *Reconstructing $\mathrm{PG}(2,13)$, its conic, and polarity from the minimum words of a binary conic code*, which gives the passant-code reconstruction theorem a standalone structural and reproducible account. The finite claims are accompanied by exact replay routes and a claim-by-claim trust ledger separating human proofs, published inputs, Lean theorems, finite certificates, and trusted executions.

---

### Quadratic Trade Rigidity and Cubic Orientation in Conic Matching Quotients

[PDF](https://tavisrudd.github.io/clebsch-factorization/clebsch_factorization.pdf) · [Repository](https://github.com/tavisrudd/clebsch-factorization) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21682217-blue.svg)](https://doi.org/10.5281/zenodo.21682217) · First public deposit 2026-07-29 ([10.5281/zenodo.21682218](https://doi.org/10.5281/zenodo.21682218))

Pair up the marked points on a conic and draw a chord for each pair. On the conic itself we see the same endpoints however we pair them. What trace of the pairing survives off the conic? In two exceptional orbits over odd finite fields there is a way to assign two weights to the matchings so that every signed moment through degree two vanishes. A cubic moment finally tells the two groups apart.

> **Abstract.** A perfect matching of marked points on a conic determines a product of secant lines; restricting that product to the conic forgets the pairing. Among full PGL₂(q)-orbits of such matchings over odd finite fields, we classify those whose conic-quotient evaluation space has a one-dimensional strength-two trade—a signed relation annihilating all quadratic coordinate products—generated by a two-valued vector: exactly two such orbits occur, the balanced B₃/F₇ and H₃/F₁₁ orbits. Targeted modular detectors, made exhaustive by Faber's tame subgroup theorem, exclude every other orbit without a field census. From the trade we reconstruct the two complementary sheets up to interchange, assuming neither self-association nor Gorensteinness, and we orient them by the first nonzero signed moment: the signed moments vanish through degree two, and that first survivor is an anti-invariant cubic.
>
> We prove the matching hypothesis sharp. For either surviving stabilizer the fixed locus in the ambient conic-product fiber is an affine line of q pairwise nonconjugate rational points: q − 2 of them are nonmatching orbits satisfying the same trade condition, one is the coalescence parameter, and only the matching point splits completely into linear factors. The exceptional one-factorizations are classical; the boundary we isolate is that fixed line and its unique completely split point.
>
> The 14- and 22-point homogenizations are self-associated and arithmetically Gorenstein, with the cubic as the Macaulay inverse system of an Artinian reduction—a consequence of general self-dual-code criteria for the Schur square, not a hypothesis.

---

### Reconstructing PG(2,13), Its Conic, and Polarity from the Minimum Words of a Binary Conic Code

[PDF](https://tavisrudd.github.io/q13-passant-code/passant_code_q13.pdf) · [Repository](https://github.com/tavisrudd/q13-passant-code) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21783970-blue.svg)](https://doi.org/10.5281/zenodo.21783970) · First public deposit 2026-08-04 ([10.5281/zenodo.21783971](https://doi.org/10.5281/zenodo.21783971))

A `q = 13` counterpart to Clebsch syndrome rigidity: weighted pair concurrences of the 364 minimum words of the `[78,36,12]₂` passant-line code suffice to reconstruct the code, `PG(2,13)`, its conic, and its polarity with no coordinates or triple concurrences.

> **Abstract.** Let K be the binary nullspace of the passant-by-internal incidence matrix of a nonsingular conic in PG(2,13). We prove that K has parameters [78,36,12]₂ and exactly 364 minimum words, forming four PGL(2,13)-orbits—one octahedral family and three chord-indexed punctured-conic families—each spanning K.
>
> From weighted pair concurrences in the minimum supports we recover the 78 passant incidence rows and the six-class elliptic association scheme; pair parity alone recovers K. The recovered scheme has automorphism group PGL(2,13), whose Sylow-13 subgroups and involutions let us reconstruct all 183 points and lines of PG(2,13), the distinguished conic, and its polarity, without coordinates or a projective frame. The weighted 2-section of the minimum-support hypergraph is therefore a complete invariant of this marked presentation up to isomorphism, while unary minimum-support statistics are constant: reconstruction has exact arity two. The binary relation algebra acts on K through F₈, making K twelve-dimensional over that field.
>
> The distance proof excludes weight eight by a positive-semidefinite clique obstruction and weight ten by two line-moment profiles followed by bounded stabilizer exhaustion. The theorem is intentionally specific to q = 13: it gives complete ambient reconstruction, not a uniform distance formula.

---

### Recognizing Symplectic Graphs from Affine Designs

[PDF](https://tavisrudd.github.io/symplectic-graph-reconstruction/main.pdf) · [Repository](https://github.com/tavisrudd/symplectic-graph-reconstruction) · [Recognition guide](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf) · [Fano proof](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25136068-blue.svg)](https://doi.org/10.5281/zenodo.25136068) · First public deposit 2026-12-12 ([10.5281/zenodo.25136069](https://doi.org/10.5281/zenodo.25136069))

Two rings give graphs with the same degree and common-neighbour counts. Either adjacency rule still distinguishes the rings. The proof recovers the affine spaces inside the graph and tests how their hyperplanes fit together.

> **Abstract.** Place an affine space at each point of a finite symplectic space. For each pair of orthogonal points, match two parallel classes of hyperplanes, one in each fibre. How much freedom in these matchings can a graph detect? In symplectic rank at least three we prove that a double-perpendicular count characterizes the graphs whose matchings become translations with shifts satisfying a linearity condition on totally isotropic lines. We classify the graphs that pass this test. Each of two adjacency rules gives exactly two types in odd characteristic. In characteristic two there is one split type and a projective line of further types modulo field automorphisms. Testing only matched pairs suffices precisely when the field has more than two elements. Already in rank two the construction includes the symplectic graphs over finite commutative rings with three ideals and separates the dual numbers from the length-two Witt ring.

---

### Reconstructing Projective Frames from Their Continuation Graphs

[PDF](https://tavisrudd.github.io/continuation-graph-rigidity/continuation_graph_rigidity.pdf) · [Repository](https://github.com/tavisrudd/continuation-graph-rigidity) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22651105-blue.svg)](https://doi.org/10.5281/zenodo.22651105) · First public deposit 2026-09-08 ([10.5281/zenodo.22651106](https://doi.org/10.5281/zenodo.22651106))

Start with four points in a projective plane, no three on a line. List every legal fifth point and join two candidates whenever taking both would put three points on a line. Can we recover the original four points from this graph alone? Over any field with at least nine elements we can even recover the field. The first clue is that all the candidates on the same line through an original point rule one another out.

> **Abstract.** Four points with no three collinear in a projective plane PG(2,F) over a field F determine a graph on the points that can be adjoined without creating three collinear points; two vertices are adjacent when they cannot be adjoined together. For every field with at least nine elements, finite or infinite, we prove that every isomorphism between these uncoloured graphs extends uniquely to a semilinear equivalence of the frames. The graph also determines the field up to isomorphism. The proof recovers the legal points on each tangent line, groups these lines by their selected point, then uses compatibility between multiplication and translation to recover the field action. Completing a punctured division table makes the reconstruction algorithmic. Over a supplied finite field it gives recognition with O(n²) adjacency queries and field operations on n vertices, which is optimal for deterministic algorithms in the adjacency-query model, and an independently checkable coordinate certificate. An exhaustive finite computation closes the range 5 ≤ q < 9: semilinear rigidity holds at q = 7, whereas q = 5, 8 each have exactly two resolutions into four parallel classes of cliques, and the semilinear subgroup has index two in the full automorphism group. The stable-range proof is independent of this computation.

---

### Frobenius-Equivariant Pair Extension and Robust Repair of Eight-Arcs

[PDF](https://tavisrudd.github.io/equivariant-robust-completion/equivariant-robust-completion.pdf) · [Repository](https://github.com/tavisrudd/equivariant-robust-completion) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22051735-blue.svg)](https://doi.org/10.5281/zenodo.22051735) · First public deposit 2026-08-22 ([10.5281/zenodo.22051736](https://doi.org/10.5281/zenodo.22051736))

Establishes a carrierwise theory of Frobenius-compatible conjugate-pair extensions of arcs in `PG(2,s²)`, proving every invariant eight-arc over `s ≥ 5` extends with explicit multiplicity bounds and exact `F₂₅` minimum `32` for the exceptional two-fixed-point profile.

> **Abstract.** Let φ be the quadratic Frobenius involution of PG(2,s²). We study extensions of φ-invariant arcs by fresh nonfixed conjugate pairs, or equivalently Frobenius-compatible two-column extensions of the associated dimension-three MDS codes. Every pair lies on a unique fixed mate line. Counting pairs carrier by carrier gives a uniform lower bound, and an exact correction records secant orbits that disappear at fixed centers and visible orbits that collide on one candidate.
>
> Every invariant eight-arc over every prime-power base order s ≥ 5 admits such an extension. Over F₂₅ there are at least four legal pairs; the exceptional two-fixed-point profile has exact minimum 32. For s ≥ 7 there are at least 319 legal pairs. These bounds yield alternate repairs after deletion of a selected orbit, and a parameterized criterion gives the corresponding result for invariant (k+2)-arcs. The structural reductions have human-scale Lean support. A separate Mathlib-only certificate checks the normalized exceptional census; the projective normalizations and semantic transport are manuscript arguments.

---

### Reconstructing a Conic from Two Punctured Cubes

[Repository](https://github.com/tavisrudd/punctured-conic-reconstruction) · [PDF](https://tavisrudd.github.io/punctured-conic-reconstruction/main.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25141307-blue.svg)](https://doi.org/10.5281/zenodo.25141307) · First public deposit 2026-12-13 ([10.5281/zenodo.25141308](https://doi.org/10.5281/zenodo.25141308))

Seven points carry the seven nonzero binary triples. Draw the edges of their punctured cube, then invert the labels in the field of eight elements and draw the edges again. Why should the two drawings together force a conic?

> **Abstract.** We prove that $2d+1$ prescribed concurrences of chords determine a labelled arc of $q-1$ points in the projective plane over any field $K$, where $q=2^d\ge8$. The projective classes correspond to the embeddings of $\mathbb F_q$ into $K$, each giving a conic with two points omitted. Two punctured binary cubes give additive coordinates whose compatibility under inversion forces the conic. After arbitrary erasures leaving at least $7q/8$ labels, a linear number of chord tests still suffices if chosen after the erasures.

---

### Two-Batch Recovery of Projective Line Records at the Unique Decoding Radius

[PDF](https://tavisrudd.github.io/projective-block-recovery/main.pdf) · [repo](https://github.com/tavisrudd/projective-block-recovery) · [visual guide](https://tavisrudd.github.io/projective-block-recovery/visual_proof/access.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25171184-blue.svg)](https://doi.org/10.5281/zenodo.25171184) · First public deposit 2026-12-14 ([10.5281/zenodo.25171185](https://doi.org/10.5281/zenodo.25171185))

A few damaged lines can make a local prediction ambiguous. If two lines each see most of the allowed damage, their neighborhoods must overlap. The first uncertain line tells the reader where to spend the second batch, even when later digits have yet to be decoded.

> **Abstract.** We study the number of records needed to recover a whole message from a corrupted array indexed by the lines of a finite projective space. Each record measures how the lifted points on one line depart from linearity. For a fixed field and $U$ points, we prove that two batches of randomized reads suffice with $O(U)$ probes at the full unique decoding radius. Both fixed randomized lists and deterministic adaptive strategies require $\Omega(U^2)$ probes for the same success probability of two thirds. With probability at least two thirds, the first inconclusive local vote, if any, identifies enough lines to cover every later request for data. The bounds hold at every finite precision when a probe returns the complete record. Deciding whether the input meets the fault promise requires order $U^2$ probes even with randomized adaptation.

---

## Quantum Information and Linear Recovery

### Local-Unitary Equivalence and Canonical Forms for CSS Codes in Prime Dimension

[PDF](https://tavisrudd.github.io/css-local-equivalence/main.pdf) · [repo](https://github.com/tavisrudd/css-local-equivalence) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25218211-blue.svg)](https://doi.org/10.5281/zenodo.25218211) · First public deposit 2026-12-15 ([10.5281/zenodo.25218212](https://doi.org/10.5281/zenodo.25218212))

Two codes can have matching shift checks and matching phase checks when each comparison is made separately. A three-site example shows why the two changes of scale must be reciprocal on each site.

> **Abstract.** When do two quantum codes differ only by a change of basis at each site? We prove that for CSS codes on labelled sites of prime dimension, every local-unitary equivalence can be replaced by a local Clifford equivalence. On each common indecomposable block, the two check spaces may be exchanged and their coordinates rescaled by reciprocal factors. Comparing conditional states separates the sites where both Pauli axes mix. On the remaining sites, phases cancel across four coordinate sets. We construct a canonical representative and a conversion in a cubic number of field operations. For a code encoding one qudit, products of single-site Clifford gates realize every logical Clifford exactly when the two check spaces on the block encoding that qudit are diagonally equivalent.

---

### Sharp Mean Leakage Costs for Transversal Logical Gates

[PDF](https://tavisrudd.github.io/transversal-leakage-cost/main.pdf) · [repo](https://github.com/tavisrudd/transversal-leakage-cost) · [visual guide](https://tavisrudd.github.io/transversal-leakage-cost/visual_proof/leakage.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25219786-blue.svg)](https://doi.org/10.5281/zenodo.25219786) · First public deposit 2026-12-15 ([10.5281/zenodo.25219787](https://doi.org/10.5281/zenodo.25219787))

A randomly timed test and a test at the worst instant reward different gate designs. How much does bounding the peak cost in mean leakage?

> **Abstract.** A fixed sum of one-site Hamiltonians implements a logical Pauli $Z$ in unit time. How small can the mean leakage be under a bound on its peak? We optimize over codes of distance at least $d$ and generators of half spectral width at most $L$. As $d$ and $L/d$ tend to infinity, the minimum worst-input mean is asymptotic to $\pi d/L$. Achieving it forces a peak twice as large. Minimizing the peak instead makes both costs asymptotic to $\pi^2d/(2L)$. We prove that the full limiting tradeoff is a linear optimization problem for measures on a circle. Its boundary touches a smooth lower bound at every regular polygon and has a periodic fourth-order correction near the minimum peak. We also determine the second term of the minimum mean uniformly over the relative growth rates.

---

### Sharp Traversal Bounds for Local Quantum Circuits

[PDF](https://tavisrudd.github.io/local-circuit-traversal/main.pdf) · [repo](https://github.com/tavisrudd/local-circuit-traversal) · [visual guide](https://tavisrudd.github.io/local-circuit-traversal/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25222050-blue.svg)](https://doi.org/10.5281/zenodo.25222050) · First public deposit 2026-12-15 ([10.5281/zenodo.25222051](https://doi.org/10.5281/zenodo.25222051))

To move between 000 and 111 using two-qubit gates, how much probability has to appear on the other six strings?

> **Abstract.** How little probability can a local circuit leave outside two orthogonal subspaces while transferring a state between them? When each gate has zero matrix elements from source to target, we prove that the sum of the intermediate outside probabilities is at least the final target probability. Two-qubit gates on three qubits attain the optimal peak $1/(m-1)$ for exact transfer in every length $m\ge2$. We also determine the sharp order of the peak energy guaranteed by the commuting Hamiltonian construction of Gosset, Mehta and Vidick. For a fixed lower bound on the sum of the two input layers, the order changes from $m^{-2}$ below one to $m^{-3/2}$ at one and $m^{-1}$ above one. The inverse-square regime requires input layers that do not commute. A signed probability tracks the transfer even when the two layers interfere.

---

### Sharp Product Bounds under Limited Independence and a Distance-Five Threshold for Quantum Codes

[PDF](https://tavisrudd.github.io/limited-independence-leakage/main.pdf) · [repo](https://github.com/tavisrudd/limited-independence-leakage) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25213743-blue.svg)](https://doi.org/10.5281/zenodo.25213743) · First public deposit 2026-12-14 ([10.5281/zenodo.25213744](https://doi.org/10.5281/zenodo.25213744))

[Visual guide](https://tavisrudd.github.io/limited-independence-leakage/visual_proof/guide.pdf)

Three-wise independence allows a product of many weak rotations to implement a logical Pauli while barely disturbing the code. A fourth order of independence changes the error from linear to quadratic and forces a common loss of survival.

> **Abstract.** How many coordinates must be independent to control the expectation of a product? We prove that for $k$-wise independent complex variables in the unit disk, the optimal power of the total variance in the factorization error is $\lfloor k/2\rfloor$. Matching examples on the unit circle give the sharp dependence on the variance and the independence order up to absolute constants inside the power. The proof bounds the cost of reaching a given number of active coordinates and returning to the constants. Its operator form gives a threshold for pure quantum codes. At distance five and above, every continuous path of product unitaries between projectively distinct exact physical gates reaches a common time when the probability of remaining in the code is exponentially small in the distance for every input. At distance four, a product path can implement a logical Pauli with arbitrarily little leakage on every input throughout.

---

### Exponential Survival Bounds for Transversal Paths in Stabilizer LDPC Codes

[PDF](https://tavisrudd.github.io/transversal-survival/transversal_survival.pdf) · [repo](https://github.com/tavisrudd/transversal-survival) · [visual guide](https://tavisrudd.github.io/transversal-survival/visual_proof/guide.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25213164-blue.svg)](https://doi.org/10.5281/zenodo.25213164) · First public deposit 2026-12-14 ([10.5281/zenodo.25213165](https://doi.org/10.5281/zenodo.25213165))

Two codes agree on how cheaply every logical Pauli can be generated. Can a single protected qubit survive exponentially better in one of them?

> **Abstract.** How much of a quantum code survives a transversal implementation of a logical gate? We prove that every continuous path of products on fixed bounded sites between distinct exact logical actions on a qubit stabilizer LDPC code has a common time of exponentially small survival in the code distance for all inputs. For a prescribed logical Pauli the distance needed to generate it can be much larger. We prove matching exponential bounds at this larger scale when survival is required on every input at every observed step, for arbitrary families of allowed updates. If each site is correctable, a positive fraction of the logical dimensions must be lost together. Yet a fixed encoded qubit can fare exponentially better, even on codes with the same distances for generating every logical Pauli. The proof compares products of rotated code projections that differ in one gate.

---

### Robust Local-Unitary Rigidity of Stabilizer AME States

[PDF](https://tavisrudd.github.io/ame-lu/ame-lu.pdf) · [Repository](https://github.com/tavisrudd/ame-lu) · [Reference implementation](https://github.com/tavisrudd/ame-lu/tree/main/software/prime-recognition) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21681856-blue.svg)](https://doi.org/10.5281/zenodo.21681856) · First public deposit 2026-07-29 ([10.5281/zenodo.21681857](https://doi.org/10.5281/zenodo.21681857))

Uniform two-state rounding, sharp spectral radius for q ≥ 64, tests of encoded conversions and a leakage barrier for continuous product paths. Fixed-label prime-field recognition takes O(m³ + log q) field operations.

> **Abstract.** Can two inequivalent stabilizer perfect tensors become arbitrarily close under independent changes of local basis? We prove a gap independent of both the number of parties and the local dimension. Let ψ, φ be additive stabilizer AME(2m,q) states with m ≥ 2 and q a prime power. If a product unitary takes ψ within vector distance ε ≤ 1/4 of the ray of φ, a product Clifford takes it there exactly. After adjusting local phases, the squared normalized Hilbert–Schmidt errors sum to at most 4ε²/3. The proof recovers local Weyl axes from paired stabilizer supports and their phases from balanced cuts.
>
> For encoders with these Choi states, small average leakage controls the conversion error on every input. Now fix any encoder with an AME(2m,q) Choi state, even a nonstabilizer state. Every continuous path of product unitaries between two code-preserving gates distinct up to phase incurs average leakage of at least 1/4 somewhere. The guaranteed peak approaches one exponentially in m.

---

### Exact Transversal Logical Groups of Quantum MDS–CSS Codes

[PDF](https://tavisrudd.github.io/mds-css-transversal-groups/mds-css-transversal-groups.pdf) · [Repository](https://github.com/tavisrudd/mds-css-transversal-groups) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21766797-blue.svg)](https://doi.org/10.5281/zenodo.21766797) · First public deposit 2026-08-03 ([10.5281/zenodo.21766798](https://doi.org/10.5281/zenodo.21766798))

Classifies the exact fixed-coordinate, site-dependent projective transversal logical group of `[2m,m,m+1]_q` quantum MDS–CSS codes—by a single Schur-square codimension test over odd prime fields and by a `GL_d / Sp_{2d} / GU_{2d}` Galois-sector trichotomy over prime-power fields `F_{p^e}`, using AME rigidity to rule out non-Clifford implementations.

> **Abstract.** Transversal gates implement encoded operations by tensor products of single-qudit unitaries. We determine the exact projective transversal logical group for the quantum MDS–CSS codes associated with linear [2m,m,m+1]_q maximum distance separable codes over odd prime fields, allowing the one-qudit gate to depend on the coordinate. The classification reduces to the code conductor Cond(C,C⊥) = {s ∈ F_q²ᵐ : s ⋆ C ⊆ C⊥} = (C^(⋆2))⊥, where ⋆ denotes coordinatewise multiplication and code products are linearly spanned. The half-rate MDS hypotheses force this space to have dimension zero or one. The exact logical group is F_q² ⋊ T in the zero-dimensional case and F_q² ⋊ SL₂(q) in the one-dimensional case, where T = {diag(a,a⁻¹) : a ∈ F_q×} is the diagonal determinant-one subgroup, also called a split torus. Thus the codimension of the Schur square determines all transversal logical unitaries. The corresponding coordinatewise CSS endomorphism algebra is F_q × F_q or M₂(F_q). The construction is explicit, and an imported rigidity theorem for stabilizer absolutely maximally entangled states excludes non-Clifford product implementations. Over F_{p^e}, where local Cliffords act by F_p-linear label maps, the fixed-coordinate label group is a general linear, symplectic, or unitary group over the subfield generated by the code's cross-ratios, and the exact transversal group is its full preimage in the projective Clifford group.
>
> A projective tensor of signed complementary Pluecker products classifies fixed-party local-unitary equivalence of these equal-phase CSS states over prime fields, and its Frobenius orbit does so over every prime power. Its fibres are marked configurations and their associates. For length six, the nonzero-conductor branch is equivalent to the six parity-check points lying on a conic. On a stated regular locus of an explicit non-GRS pencil, a degree-eight invariant classifies projective and monomial-code equivalence over odd fields; its Frobenius orbit classifies local-Clifford and local-unitary equivalence over odd prime powers. These geometric applications are independent of the all-length proof.

---

### Strength-Two Trades and Transversal Cubic Gates: The Clebsch Cubic-Phase Codes and Their Magic

[PDF](https://tavisrudd.github.io/clebsch-cubic-phase/clebsch-cubic-phase.pdf) · [Repository](https://github.com/tavisrudd/clebsch-cubic-phase) · [![Concept DOI](https://img.shields.io/badge/Concept_DOI-10.5281%2Fzenodo.22666172-blue.svg)](https://doi.org/10.5281/zenodo.22666172) · First public deposit 2026-09-08 ([10.5281/zenodo.22666173](https://doi.org/10.5281/zenodo.22666173))

Turns strength-two signed trades into high-rate error-detecting qudit codes whose surviving third moment is a transversal logical cubic phase, certifying genuine multipartite non-product magic for `[[22,10,2]]₁₁` and a direct-preparation advantage for `[[14,6,2]]₇` under a declared noise and distillation menu.

> **Abstract.** Can a symmetric point configuration define a multiqudit phase resource whose structure and preparation cost can both be certified? We study this question through strength-two signed trades: cancellation of their quadratic moments makes the third moment a transversal logical phase. Conic matchings give error-detecting codes with binary-invariant logical cubics, while an elementary translation trade supplies the same [[2p,p−1,2]]_p parameters at every prime p ≥ 5. Exact Hessian-rank censuses identify the conic resources through their Pauli spectra. The ten-qudit example over F₁₁ is not Clifford-equivalent to a product across any bipartition. For the six-qudit example over F₇, joint preparation beats a specified independent primitive-distillation menu at the same target block infidelity: fewer than 16.116 raw inputs versus a lower bound of 54, or 36 when all weighted cubic types have unit cost. This comparison assumes independent uniform Z noise, ideal Clifford operations, and input error at most 1%. A chordal restriction of the logical phase explains how geometric sign choices act as gate inversion and changes of logical frame.

---

### Minimum-Cost Spanning Families Resilient to One Subspace Loss

[PDF](https://tavisrudd.github.io/surviving-block-loss/main.pdf) · [repo](https://github.com/tavisrudd/surviving-block-loss) · [visual guide](https://tavisrudd.github.io/surviving-block-loss/visual_proof/width.pdf) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25171262-blue.svg)](https://doi.org/10.5281/zenodo.25171262) · First public deposit 2026-12-14 ([10.5281/zenodo.25171263](https://doi.org/10.5281/zenodo.25171263))

Moving two fragments between storage racks can change the cheapest safe repair even when all the rows and prices stay the same. The algorithm tracks which partial sums can still cancel, then keeps the cheapest ways to finish a basis.

> **Abstract.** A purchase supplies a subspace of a finite vector space. We seek a minimum-cost family that still spans after any one purchase is lost. For a fixed finite field and bounded purchase dimension, we prove that the problem admits a deterministic algorithm with rank dependence $2^{O(r\log(r+1))}$ and linear dependence on the number of candidates after input reduction. The algorithm carries a small space of partial sums across each cut in the input order. Relations must project onto every purchased subspace, so that a whole missing block can be replaced. We determine the sharp worst-case cut dimension for inclusion-minimal resilient families of single vectors. For larger blocks our upper and lower bounds differ by at most one dimension.

---

### Minimum-Cost Spanning Families under Multiple Subspace Failures

[PDF](https://tavisrudd.github.io/surviving-multiple-losses/main.pdf) · [repo](https://github.com/tavisrudd/surviving-multiple-losses) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25171746-blue.svg)](https://doi.org/10.5281/zenodo.25171746) · First public deposit 2026-12-14 ([10.5281/zenodo.25171747](https://doi.org/10.5281/zenodo.25171747))

Two copies of a vector cover a single failure. If both can disappear, the surviving purchases must be able to replace them together. The algorithm keeps enough information to test every allowed loss without recording each earlier column.

> **Abstract.** A purchase supplies a subspace of a finite vector space. We prove that a cheapest spanning family surviving up to $k$ vulnerable purchase failures can be found deterministically in $m\,2^{O(kr\log(r+1))}$ operations for $m$ purchases in rank $r$, at fixed field size and bounded vulnerable dimension, after input reduction. Safe purchases may have arbitrary dimension. A single polynomial evaluation per certificate encodes relations for all permitted losses. At most $r$ column coefficients need to be stored individually.

---

### Exact Compositional Transfer of Bounded Linear Recovery

[PDF](https://tavisrudd.github.io/compositional-recovery/compositional_recovery.pdf) · [Repository](https://github.com/tavisrudd/compositional-recovery) · [ergodis](https://github.com/tavisrudd/ergodis) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22051903-blue.svg)](https://doi.org/10.5281/zenodo.22051903) · First public deposit 2026-08-22 ([10.5281/zenodo.22051904](https://doi.org/10.5281/zenodo.22051904))

When a repair uses outside helpers, try dropping them. If the remaining local helpers cannot supply a requested direction, a linear functional can certify what they miss. This gives a way to find the cheapest repair that really needs another block.

> **Abstract.** We study which local recovery data suffice to compose bounded linear repairs through concatenated codes. We determine two exact thresholds. The first counts the fewest helpers in a recovery system that uses an external coefficient. The second counts the fewest in a repair that needs an external helper. For the second, a separating functional certifies that the local helpers alone miss a requested direction. Both calculations retain the functional supplied by each block. These labelled costs compose associatively and allow reconstruction of coefficient witnesses from local choices. For a single recoverable target coordinate, tests on two blocks determine both thresholds in every finite outer context. If every outer dual word touching the target block has weight greater than r+1, all minimal repairs with at most r helpers stay local, regardless of inner dual distance. The exact second threshold characterizes when reliability transfers for all availability laws and when fractional and integral support allocations transfer for all capacities.

---

### Repair Prices and Subspace Containment in Linear Codes

[PDF](https://tavisrudd.github.io/repair-prices/repair_prices.pdf) · [Repository](https://github.com/tavisrudd/repair-prices) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25245966-blue.svg)](https://doi.org/10.5281/zenodo.25245966) · First public deposit 2026-12-15 ([10.5281/zenodo.25245967](https://doi.org/10.5281/zenodo.25245967))

Can the minimal repair sets tell us whether two columns are parallel? If every label occurs, they determine all column ranks. They can still miss how the span of those same two columns meets the target.

> **Abstract.** A linear repair port lists the minimal sets of columns that span a target subspace. We classify the implications among nine observations of a repair system, including implications from combined data and the additional rules over the binary and ternary fields. The full port recovers the column rank of every subset of the labels it uses. The images of differences between repair maps span the space of dependencies on those labels. Even with coefficients and prices, a cutoff one below the ambient dimension can lose a minimal repair. For a proper target of dimension at least two, spanned by local helpers whose nonzero columns lie outside it, we determine the largest ambiguity left by operational prices up to a common field multiplier. We also give the exact adaptive cost of identifying a target by tagged spanning tests on a known list. Eight binary designs in degree six are inequivalent under field multiplication yet agree on all operational prices and all labelled tag assignments.

### Which Information Profiles Can Finite Channels Realize?

[PDF](https://tavisrudd.github.io/channel-information-profiles/main.pdf) · [Repository](https://github.com/tavisrudd/channel-information-profiles) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25303120-blue.svg)](https://doi.org/10.5281/zenodo.25303120) · First public deposit 2026-12-16 ([10.5281/zenodo.25303121](https://doi.org/10.5281/zenodo.25303121))

Two blocks share one bit. Which observers can recover it, which learn nothing and which can retain a prescribed fraction of the dependence? Even four input letters can force a long wait for an exact answer.

> **Abstract.** Two dependent input blocks pass through independent copies of the same channel. What fraction of their mutual information survives? We ask which fractions a single input law can realize simultaneously for a finite list of channels. The closure of the attainable profiles is the polytope cut out by the less noisy order. Every point in its relative interior occurs at finite block length. For two ordered channels, equality of the fractions forces the observed pairs to simulate each other by independent local processing. If any common value strictly between zero and one occurs, every such value occurs. Two tests on single uses of the channels decide this question for rational tables. Together with conditions for exact recovery and privacy, this characterizes all finite profiles for two channels. At opposite endpoints the conditions can still involve arbitrarily long words. Even for four input letters and binary outputs, the shortest witness can grow exponentially in the bit length of the channel description.

### Two Allocations Suffice for Verifying Absolutely Maximally Entangled States Under a Total Site Budget

[PDF](https://tavisrudd.github.io/ame-verification/main.pdf) · [Repository](https://github.com/tavisrudd/ame-verification) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25306415-blue.svg)](https://doi.org/10.5281/zenodo.25306415) · First public deposit 2026-12-16 ([10.5281/zenodo.25306416](https://doi.org/10.5281/zenodo.25306416))

Two errors favor spreading the tests across three registers. Three errors favor testing two registers in full. Which assumptions about the error count force the verifier to mix these choices?

> **Abstract.** A verifier can inspect nine sites across four registers of four sites each. Should it inspect two registers completely or three in part? We study this decision for a pure absolutely maximally entangled target on an even number of sites. The source may entangle the registers. Its only constraint concerns the distribution of how many registers would fail an ideal test against the target. The verifier does not observe this count. We prove that at most two allocations of any total site budget suffice for optimal detection at every false-alarm level. A mixture of one-site errors gives a matching bound against joint measurements whose individual outcome effects respect the budget. Even when every alternative is orthogonal to the target product, a single allocation up to permutation need not suffice.

### Linear Broadcasts from Quantum Circuits with Odd Prime-Power Phases

[PDF](https://tavisrudd.github.io/phase-deletion/main.pdf) · [Repository](https://github.com/tavisrudd/phase-deletion) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25503347-blue.svg)](https://doi.org/10.5281/zenodo.25503347) · First public deposit 2026-12-21 ([10.5281/zenodo.25503348](https://doi.org/10.5281/zenodo.25503348))

Can a sender choose one classical message before learning what each receiver knows or wants to compute?

> **Abstract.** A sender encodes a binary string in a quantum message using a fixed Clifford circuit augmented by diagonal gates. Suppose the orders of all added gates divide a common odd prime power. We prove that one list of parities serves every receiver who can decode a function without error given classical side information. The list costs at most one bit per transmitted qubit and agrees on inputs with identical messages. We extract it in polynomial time by deleting the added gates and tracking Pauli operators. This rules out exact Toffoli synthesis with Clifford gates and the single-qubit phase gate of order twelve, even with clean ancillas. This gate factors into a Clifford phase and a phase of order three. For coherent encoders the same deletion preserves every exactly correctable erasure pattern.

### Quantum Exponential Families for Petz Monotone Metrics: Universal Classification, Power Leaves, and Single-Qutrit Obstructions

[PDF](https://tavisrudd.github.io/monotone-quantum-exponential-families/main.pdf) · [Repository](https://github.com/tavisrudd/monotone-quantum-exponential-families) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25508271-blue.svg)](https://doi.org/10.5281/zenodo.25508271) · First public deposit 2026-12-22 ([10.5281/zenodo.25508272](https://doi.org/10.5281/zenodo.25508272))

When do the expectation gradients of a Hermitian score subspace integrate to an autoparallel quantum exponential family under a Petz monotone metric, and how far does a local patch extend?

> **Abstract.** Nagaoka's problem asks which spaces $P$ of Hermitian scores generate an autoparallel quantum exponential family through a given faithful state, for a Petz monotone metric $g_f$. We determine all pairs of state and score space with this property for the power family of metrics, which contains the Bogoliubov–Kubo–Mori, Wigner–Yanase and SLD metrics, and for the harmonic and geometric means. One commuting plane of scores at one explicit qutrit state already decides whether a metric belongs to the power family. For every metric with $f(0^+)>0$, a single family through a single state forces $P$ to be a Lie triple system, and every Lie triple system generates the family $\{e^A/\mathrm{Tr}\,e^A:A\in P\}$ for all Petz metrics at once. For the harmonic mean, where $f(0^+)=0$, other score spaces generate families too. Outside the power family, the space of all diagonal scores integrates exactly at the states whose coherence graph has components of at most two vertices. We prove this for every such metric in dimensions three and four. In every dimension we prove it when $\int_0^1 f(t)\,dt/t$ diverges, and for the harmonic and geometric means and all their mixtures, through a monotonicity condition on $f$. For every metric and score space, a local family extends to a unique maximal one with global expectation coordinates. The common mechanism is an explicit formula: in logarithmic coordinates, the Lie bracket of two expectation gradients measures how far $b(r)=(e^r-1)/f(e^r)$ is from being additive.

### Sub-Riemannian Control Geometry of Quantum Monotone Metrics: Curvature-Scale Cost Spectra and Holonomy Tomography

[PDF](https://tavisrudd.github.io/quantum-control-geometry/main.pdf) · [Repository](https://github.com/tavisrudd/quantum-control-geometry) · [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25556017-blue.svg)](https://doi.org/10.5281/zenodo.25556017) · First public deposit 2026-12-23 ([10.5281/zenodo.25556018](https://doi.org/10.5281/zenodo.25556018))

What does it cost to steer a quantum state off its exponential family when the metric is close to the Bogoliubov–Kubo–Mori metric?

> **Abstract.** On the manifold $\mathcal{S}_n$ of faithful $n\times n$ density matrices equipped with a power-family Petz monotone metric $f_q$ ($0<q\le 1$), expectation-gradient flows of a Hermitian score subspace $P$ lift to right-invariant matrix congruences on $\mathrm{SL}(n,\mathbb{C})/\mathrm{SU}(n)$, where the exponent $q$ acts as the curvature scale flattening the symmetric space to its Euclidean tangent space (Bogoliubov–Kubo–Mori, $q=0$). We prove that for any bracket-generating score space $P$, the optimal unrestricted $L^1$-Frobenius control cost from $I/n$ to a target $\rho_*\neq I/n$ with traceless log-state $L_*$ of odd Lie-bracket depth $r_*$ satisfies $\ell_q(\rho_*)=\frac{2}{q}\inf_{k\in\mathrm{SU}(n)}d_P(I,e^{qL_*/2}k)\asymp q^{-(1-1/r_*)}$ as $q\downarrow 0$, and extends to any faithful initial state $b$, with $r_*$ the depth of $L_*-L(b)$, whenever $r_*\ge s_{\mathrm{Herm}}/3$. An exact rational certificate on three levels exhibits four control-cost regimes ($\Theta(1)$, $q^{-2/3}$, $q^{-4/5}$, $q^{-6/7}$) at odd depths $1,3,5,7$ (step $8$). Under a compact log-norm bound $\|L(t)\|_F\le R$, every target with $L_*\notin P$ costs $\Omega(q^{-2})$, and for large $R$ this rate is attained on the $K_1$-orbit span $P_{K_1}$ up to an $O(q^2)$ endpoint error (with no error if $P_{K_1}=\mathrm{Herm}_0(n)$), whereas for two observables an exact drift one-form obstructs the phase commutator $i[B,A]$, and every target with a component along it costs $\Omega(q^{-4})$. Finally, for noisy qutrit holonomy tomography of any Petz metric, we establish optimal loop angles, a universal cubic anchor bias, relative errors that saturate at large $r$ for power metrics, and a compact-versus-unrestricted sample-complexity dichotomy ($\Theta(q^{-4}R^{-6})$ under Gaussian noise versus $O(1)$).
