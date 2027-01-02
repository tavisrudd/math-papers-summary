# Reconstruction, Rigidity, and Computational Tractability through Mathematical Structure

*117 preprints including companions · 1 exact Rust solver*

[Intro](#intro) · [Discover](#discover) · [Explore](#explore) · [Investigate](#investigate) · [All visual guides](GUIDES.md) · [Ergodis](#research-software-ergodis)

## Intro

I’m on a quest to discover hidden structure behind difficult problems. I work with frontier AI models and software we’ve built to look for connections between problems that seem to have little to do with one another.

Inspired by John Horton Conway, we pick a mathematical object that intrigues us and follow it wherever it leads. **How much of it can we throw away and still reconstruct it?** What can we safely ignore when we solve one problem, and what must we remember when we combine solutions?

We try to replace long searches with short arguments. When we find a shortcut, we try to break it. A single counterexample can tell us just what we need to assume for the argument to work across a whole family of problems.

We use [**Ergodis**](#research-software-ergodis), our **exact solver and reasoning engine**, to explore those questions and spot patterns we might otherwise miss. When we prove a theorem that lets us skip work, we build it into Ergodis. We can then use the faster solver to hunt for counterexamples in cases that were once too large to check.

<a name="visual-guides"></a>

[Browse all visual guides](GUIDES.md) · [See the portfolio map](#portfolio-map)

[![Cover. Ten ways to divide six readings into two triples surround a sketch of the skewness density. The same ten splits give the nodes of the Segre cubic.](guides/research-programme/pages/page-1.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf)

<p>
<a id="programme-thumbnails" name="programme-thumbnails"></a><a name="user-content-programme-thumbnails"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=2"><img src="guides/research-programme/pages/page-2.png" width="110" alt="Go to programme plate 1"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=3"><img src="guides/research-programme/pages/page-3.png" width="110" alt="Go to programme plate 2"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=4"><img src="guides/research-programme/pages/page-4.png" width="110" alt="Go to programme plate 3"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=5"><img src="guides/research-programme/pages/page-5.png" width="110" alt="Go to programme plate 4"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=6"><img src="guides/research-programme/pages/page-6.png" width="110" alt="Go to programme plate 5"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=7"><img src="guides/research-programme/pages/page-7.png" width="110" alt="Go to programme plate 6"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=8"><img src="guides/research-programme/pages/page-8.png" width="110" alt="Go to programme plate 7"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=9"><img src="guides/research-programme/pages/page-9.png" width="110" alt="Go to programme plate 8"></a>
</p>

<details>
<summary><strong>Show or hide all 8 plates</strong></summary>

<a id="programme-plate-1" name="programme-plate-1"></a><a name="user-content-programme-plate-1"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 1. Twelve directions missed by fifteen lines trace a conic that identifies a six-position code.](guides/research-programme/pages/page-2.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=2)

<a id="programme-plate-2" name="programme-plate-2"></a><a name="user-content-programme-plate-2"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 2. The four soft directions at each junction give it more room than the open arcs between oscillator states.](guides/research-programme/pages/page-3.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=3)

<a id="programme-plate-3" name="programme-plate-3"></a><a name="user-content-programme-plate-3"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 3. The twenty balanced samples give a corner at zero. A certified interval picks out one power of two and fixes the height.](guides/research-programme/pages/page-4.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=4)

<a id="programme-plate-4" name="programme-plate-4"></a><a name="user-content-programme-plate-4"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 4. Ten opposite pairs mark a singular cubic. Smooth examples stay distinct with one spare variable and become rational with two.](guides/research-programme/pages/page-5.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=5)

<a id="programme-plate-5" name="programme-plate-5"></a><a name="user-content-programme-plate-5"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 5. Twenty affine points at 23 and one at infinity give trace three. Tests at two primes leave 49 of 64 squares outside.](guides/research-programme/pages/page-6.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=6)

<a id="programme-plate-6" name="programme-plate-6"></a><a name="user-content-programme-plate-6"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 6. Cover the cheap copy of a missing bit. The two other rows recover it for two coins.](guides/research-programme/pages/page-7.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=7)

<a id="programme-plate-7" name="programme-plate-7"></a><a name="user-content-programme-plate-7"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 7. Ergodis performance on four application problems, SMT-LIB, MATA automata, the IBM gross code and structured SAT.](guides/research-programme/pages/page-8.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=8)

<a id="programme-plate-8" name="programme-plate-8"></a><a name="user-content-programme-plate-8"></a>[↑ Thumbnails](#user-content-programme-thumbnails)

[![Plate 8. A faster Ergodis reveals new patterns. Proven shortcuts make Ergodis faster in turn. Four thousand scheduling requests reduce to six kinds.](guides/research-programme/pages/page-9.png)](https://tavisrudd.github.io/math-papers-summary/guides/research-programme/guide.pdf#page=9)

</details>

## Discover

### Six places to start

**Exact Sampling Distributions** · [Paper](https://tavisrudd.github.io/skewness-k3/main.pdf) · [Visual guide](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf)

*How often do six readings almost balance?* The skewness density has a corner at zero. A period of a K3 surface gives its exact height for six independent normal observations.

**Dynamical Systems and Networks** · [Paper](https://tavisrudd.github.io/conference-noise-metastability/main.pdf) · [Visual guide](https://tavisrudd.github.io/conference-noise-metastability/visual_proof/noise_visual_proof.pdf)

*Where will ten noisy clocks spend their time?* Thirty arcs have the same minimum energy. At the six junctions the landscape flattens, and a small amount of noise favours those spots.

**Finite Geometry, Arcs, and Reed–Solomon Codes** · [Paper](https://tavisrudd.github.io/clebsch-rigidity/clebsch_rigidity.pdf) · [Visual guide](https://tavisrudd.github.io/clebsch-rigidity/visual_proof/guide.pdf)

*What makes twelve missing points so distinctive?* In the plane over the field with eleven elements, if the points missed by the fifteen lines lie on a conic, they fill it. Those twelve points identify the Clebsch code up to permutation and rescaling.

**Quantum Information and Linear Recovery** · [Paper](https://tavisrudd.github.io/compositional-recovery/compositional_recovery.pdf) · [Visual guide](https://tavisrudd.github.io/compositional-recovery/visual_proof/guide.pdf)

*Why keep the second-cheapest repair?* A repair that looks expensive in one block can be the key to a cheaper repair across several blocks. We can work out exactly what each block must remember.

**Algebraic Geometry and Hodge Theory** · [Paper](https://tavisrudd.github.io/cubic-stabilization-m1/irrationality_after_one_stabilization.pdf) · [Visual guide](https://tavisrudd.github.io/cubic-stabilization-m1/visual_proof/guide.pdf)

*Can an extra variable make a cubic threefold rational?* For every smooth complex cubic threefold, one extra variable fails. For some, two suffice. Quantum multiplication detects the obstruction that survives the first step.

**Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions** · [Paper](https://tavisrudd.github.io/sym5-griffiths-density/sym5_griffiths_density.pdf) · [Visual guide](https://tavisrudd.github.io/sym5-griffiths-density/visual_proof/guide.pdf)

*How far can one calculation at the prime 23 take us?* A local calculation starts a construction of infinitely many independent classes of cycles on the fifth power of an elliptic curve. The argument reaches almost every elliptic curve over the rationals.

<a id="infinitely-many-block-lengths-three-sums"></a>

### Two Hard Problems, One Fool?

In June we made up a game. We spent months trying to prove that the second player could always win on odd board sizes. At size 31 we proved ourselves wrong.

Then an elliptic curve gave us another early pattern, this time with a reason behind it. When should we trust a pattern? And when should we leave the windmills for a while and chase butterflies? A pentagon takes us all the way to continued fractions.

[**Open the visual guide**](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf) · [The guess](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=3) · [Size 31](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=7) · [Why?](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=13) · [Arithmetic](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=17) · [Chasing butterflies](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=22) · [Further reading](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=26)

[![Don Quixote rides at two windmills, one for the cap game and one for Bloch–Kato.](guides/two-hard-problems-one-fool/pages/page-1.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf)

<p>
<a id="windmills-thumbnails" name="windmills-thumbnails"></a><a name="user-content-windmills-thumbnails"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=2"><img src="guides/two-hard-problems-one-fool/pages/page-2.png" width="29" alt="Page 2. Eight queens solvers on a log scale. Total time falls about 250-fold, mostly because the node count falls by a factor of 56. Time per node falls about 4.5-fold."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=3"><img src="guides/two-hard-problems-one-fool/pages/page-3.png" width="29" alt="Page 3. Part I, the guess. Kayles on a path, the cap game and a pattern on the small boards."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=4"><img src="guides/two-hard-problems-one-fool/pages/page-4.png" width="29" alt="Page 4. Kayles on a path. Copying wins on odd paths, and the values repeat with period 34 after five exceptions."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=5"><img src="guides/two-hard-problems-one-fool/pages/page-5.png" width="29" alt="Page 5. On the board of size 3 a fourth point closes every remaining move."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=6"><img src="guides/two-hard-problems-one-fool/pages/page-6.png" width="29" alt="Page 6. At size 5 every game ends on move six. Of 33,762 short rules none wins at size 17."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=7"><img src="guides/two-hard-problems-one-fool/pages/page-7.png" width="29" alt="Page 7. Part II, size 31. The guess meets a bigger board and fails."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=8"><img src="guides/two-hard-problems-one-fool/pages/page-8.png" width="29" alt="Page 8. At a billion games a second, four moves take 14 minutes and eight take 2.9 million years."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=9"><img src="guides/two-hard-problems-one-fool/pages/page-9.png" width="29" alt="Page 9. A change of coordinates reduces the opening to one position. Five points on a conic form a regular pentad."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=10"><img src="guides/two-hard-problems-one-fool/pages/page-10.png" width="29" alt="Page 10. At size 31 the first player wins. At size 29 two targets give the second player a reply to every fifth move."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=11"><img src="guides/two-hard-problems-one-fool/pages/page-11.png" width="29" alt="Page 11. Twenty-three pairs reconstruct the replies to all 703 sixth moves."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=12"><img src="guides/two-hard-problems-one-fool/pages/page-12.png" width="29" alt="Page 12. A strategy tree checks every legal move and needs one good reply to each."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=13"><img src="guides/two-hard-problems-one-fool/pages/page-13.png" width="29" alt="Page 13. Part III, why? Symmetry, a smaller game and copying each explain part of the play."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=14"><img src="guides/two-hard-problems-one-fool/pages/page-14.png" width="29" alt="Page 14. The same candidate lies on a blocked line modulo 29 and clears it modulo 31."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=15"><img src="guides/two-hard-problems-one-fool/pages/page-15.png" width="29" alt="Page 15. Eight points at size 13 leave Kayles on a path of four. At size 23 one line of three reverses the winner."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=16"><img src="guides/two-hard-problems-one-fool/pages/page-16.png" width="29" alt="Page 16. A half-turn pairs all remaining moves once one row and one column have no legal points at size 61."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=17"><img src="guides/two-hard-problems-one-fool/pages/page-17.png" width="29" alt="Page 17. Part IV, arithmetic. The Bloch–Kato conjecture gives a reason to expect two."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=18"><img src="guides/two-hard-problems-one-fool/pages/page-18.png" width="29" alt="Page 18. The double zero agrees with rank two at 5 and 7, where separate towers preserve both bases. A third independent class at 29 remains possible."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=19"><img src="guides/two-hard-problems-one-fool/pages/page-19.png" width="29" alt="Page 19. Chains of 3-isogenies form a tree with four branches and then three. Each depth adds an independent piece."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=20"><img src="guides/two-hard-problems-one-fool/pages/page-20.png" width="29" alt="Page 20. Our curve has 21 points modulo 23, so its trace is 3 and it passes the first of three tests."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=21"><img src="guides/two-hard-problems-one-fool/pages/page-21.png" width="29" alt="Page 21. Checking stops at length 174 for Kayles. Size 37 is open, and the possible exceptional curves have no complete list."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=22"><img src="guides/two-hard-problems-one-fool/pages/page-22.png" width="29" alt="Page 22. The knight leaps off his horse, leaving his lance and shield behind to chase a butterfly labelled Lovász."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=23"><img src="guides/two-hard-problems-one-fool/pages/page-23.png" width="29" alt="Page 23. One game reveals the draw threshold for tournaments. Two fair coin records together reveal the direction of time."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=24"><img src="guides/two-hard-problems-one-fool/pages/page-24.png" width="29" alt="Page 24. The Lovász number has different one-sided tangents at the pentagon ratio 5/2. A geometric series and the derivative criterion give a finite positive slope at 1 plus the square root of two."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=25"><img src="guides/two-hard-problems-one-fool/pages/page-25.png" width="29" alt="Page 25. One Fool? The knight sees mirror lines among thirty points. Three villagers see the same points lost in noise."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=26"><img src="guides/two-hard-problems-one-fool/pages/page-26.png" width="29" alt="Page 26. Six papers on Selmer groups, heights and symmetric power L-functions."></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=27"><img src="guides/two-hard-problems-one-fool/pages/page-27.png" width="29" alt="Page 27. Six papers on Griffiths groups, isogeny towers and exceptional curves."></a>
</p>

<details>
<summary><strong>Show or hide the remaining 26 pages</strong></summary>

<a id="windmills-plate-1" name="windmills-plate-1"></a><a name="user-content-windmills-plate-1"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Eight queens solvers on a log scale. Total time falls about 250-fold, mostly because the node count falls by a factor of 56. Time per node falls about 4.5-fold.](guides/two-hard-problems-one-fool/pages/page-2.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=2)

<a id="windmills-plate-2" name="windmills-plate-2"></a><a name="user-content-windmills-plate-2"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Part I, the guess. Kayles on a path, the cap game and a pattern on the small boards.](guides/two-hard-problems-one-fool/pages/page-3.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=3)

<a id="windmills-plate-3" name="windmills-plate-3"></a><a name="user-content-windmills-plate-3"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Kayles on a path. Copying wins on odd paths, and the values repeat with period 34 after five exceptions.](guides/two-hard-problems-one-fool/pages/page-4.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=4)

<a id="windmills-plate-4" name="windmills-plate-4"></a><a name="user-content-windmills-plate-4"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![On the board of size 3 a fourth point closes every remaining move.](guides/two-hard-problems-one-fool/pages/page-5.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=5)

<a id="windmills-plate-5" name="windmills-plate-5"></a><a name="user-content-windmills-plate-5"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![At size 5 every game ends on move six. Of 33,762 short rules none wins at size 17.](guides/two-hard-problems-one-fool/pages/page-6.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=6)

<a id="windmills-plate-6" name="windmills-plate-6"></a><a name="user-content-windmills-plate-6"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Part II, size 31. The guess meets a bigger board and fails.](guides/two-hard-problems-one-fool/pages/page-7.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=7)

<a id="windmills-plate-7" name="windmills-plate-7"></a><a name="user-content-windmills-plate-7"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![At a billion games a second, four moves take 14 minutes and eight take 2.9 million years.](guides/two-hard-problems-one-fool/pages/page-8.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=8)

<a id="windmills-plate-8" name="windmills-plate-8"></a><a name="user-content-windmills-plate-8"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![A change of coordinates reduces the opening to one position. Five points on a conic form a regular pentad.](guides/two-hard-problems-one-fool/pages/page-9.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=9)

<a id="windmills-plate-9" name="windmills-plate-9"></a><a name="user-content-windmills-plate-9"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![At size 31 the first player wins. At size 29 two targets give the second player a reply to every fifth move.](guides/two-hard-problems-one-fool/pages/page-10.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=10)

<a id="windmills-plate-10" name="windmills-plate-10"></a><a name="user-content-windmills-plate-10"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Twenty-three pairs reconstruct the replies to all 703 sixth moves.](guides/two-hard-problems-one-fool/pages/page-11.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=11)

<a id="windmills-plate-11" name="windmills-plate-11"></a><a name="user-content-windmills-plate-11"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![A strategy tree checks every legal move and needs one good reply to each.](guides/two-hard-problems-one-fool/pages/page-12.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=12)

<a id="windmills-plate-12" name="windmills-plate-12"></a><a name="user-content-windmills-plate-12"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Part III, why? Symmetry, a smaller game and copying each explain part of the play.](guides/two-hard-problems-one-fool/pages/page-13.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=13)

<a id="windmills-plate-13" name="windmills-plate-13"></a><a name="user-content-windmills-plate-13"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![The same candidate lies on a blocked line modulo 29 and clears it modulo 31.](guides/two-hard-problems-one-fool/pages/page-14.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=14)

<a id="windmills-plate-14" name="windmills-plate-14"></a><a name="user-content-windmills-plate-14"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Eight points at size 13 leave Kayles on a path of four. At size 23 one line of three reverses the winner.](guides/two-hard-problems-one-fool/pages/page-15.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=15)

<a id="windmills-plate-15" name="windmills-plate-15"></a><a name="user-content-windmills-plate-15"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![A half-turn pairs all remaining moves once one row and one column have no legal points at size 61.](guides/two-hard-problems-one-fool/pages/page-16.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=16)

<a id="windmills-plate-16" name="windmills-plate-16"></a><a name="user-content-windmills-plate-16"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Part IV, arithmetic. The Bloch–Kato conjecture gives a reason to expect two.](guides/two-hard-problems-one-fool/pages/page-17.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=17)

<a id="windmills-plate-17" name="windmills-plate-17"></a><a name="user-content-windmills-plate-17"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![The double zero agrees with rank two at 5 and 7, where separate towers preserve both bases. A third independent class at 29 remains possible.](guides/two-hard-problems-one-fool/pages/page-18.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=18)

<a id="windmills-plate-18" name="windmills-plate-18"></a><a name="user-content-windmills-plate-18"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Chains of 3-isogenies form a tree with four branches and then three. Each depth adds an independent piece.](guides/two-hard-problems-one-fool/pages/page-19.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=19)

<a id="windmills-plate-19" name="windmills-plate-19"></a><a name="user-content-windmills-plate-19"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Our curve has 21 points modulo 23, so its trace is 3 and it passes the first of three tests.](guides/two-hard-problems-one-fool/pages/page-20.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=20)

<a id="windmills-plate-20" name="windmills-plate-20"></a><a name="user-content-windmills-plate-20"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Checking stops at length 174 for Kayles. Size 37 is open, and the possible exceptional curves have no complete list.](guides/two-hard-problems-one-fool/pages/page-21.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=21)

<a id="windmills-plate-21" name="windmills-plate-21"></a><a name="user-content-windmills-plate-21"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![The knight leaps off his horse, leaving his lance and shield behind to chase a butterfly labelled Lovász.](guides/two-hard-problems-one-fool/pages/page-22.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=22)

<a id="windmills-plate-22" name="windmills-plate-22"></a><a name="user-content-windmills-plate-22"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![One game reveals the draw threshold for tournaments. Two fair coin records together reveal the direction of time.](guides/two-hard-problems-one-fool/pages/page-23.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=23)

<a id="windmills-plate-23" name="windmills-plate-23"></a><a name="user-content-windmills-plate-23"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![The Lovász number has different one-sided tangents at the pentagon ratio 5/2. A geometric series and the derivative criterion give a finite positive slope at 1 plus the square root of two.](guides/two-hard-problems-one-fool/pages/page-24.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=24)

<a id="windmills-plate-24" name="windmills-plate-24"></a><a name="user-content-windmills-plate-24"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![One Fool? The knight sees mirror lines among thirty points. Three villagers see the same points lost in noise.](guides/two-hard-problems-one-fool/pages/page-25.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=25)

<a id="windmills-plate-25" name="windmills-plate-25"></a><a name="user-content-windmills-plate-25"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Six papers on Selmer groups, heights and symmetric power L-functions.](guides/two-hard-problems-one-fool/pages/page-26.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=26)

<a id="windmills-plate-26" name="windmills-plate-26"></a><a name="user-content-windmills-plate-26"></a>[↑ Thumbnails](#user-content-windmills-thumbnails)

[![Six papers on Griffiths groups, isogeny towers and exceptional curves.](guides/two-hard-problems-one-fool/pages/page-27.png)](https://tavisrudd.github.io/math-papers-summary/guides/two-hard-problems-one-fool/guide.pdf#page=27)

</details>

### The up-set test for noisy channels

Can making two blocks independent lower a weighted sum of output entropies? Our [channel preprint](https://github.com/tavisrudd/channel-information-profiles) extends the [up-set test for single-letter optimality](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/positive-results/proofs/13-universal-single-letter-test.md#L13-L83) to noisy receivers. Once we know the receiver order, one minimum cut tests every block length.

The original projection test is a separate positive result in the project Dimitris Papailiopoulos announced. Our extension does not address the [uncomputability of channel capacity](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/paper/paper.tex#L76-L89).

[**Open the visual guide**](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf) · [Three parts](guides/information-at-the-cut/#three-parts) · [Go to the algorithm](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=14)

[![Cover. A projection reads the middle bit exactly. A noisy receiver flips it with probability one quarter.](guides/information-at-the-cut/pages/page-1.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf)

<p>
<a id="information-thumbnails" name="information-thumbnails"></a><a name="user-content-information-thumbnails"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2"><img src="guides/information-at-the-cut/pages/page-2.png" width="55" alt="Go to Information plate 1"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=3"><img src="guides/information-at-the-cut/pages/page-3.png" width="55" alt="Go to Information plate 2"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=4"><img src="guides/information-at-the-cut/pages/page-4.png" width="55" alt="Go to Information plate 3"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=5"><img src="guides/information-at-the-cut/pages/page-5.png" width="55" alt="Go to Information plate 4"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=6"><img src="guides/information-at-the-cut/pages/page-6.png" width="55" alt="Go to Information plate 5"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=7"><img src="guides/information-at-the-cut/pages/page-7.png" width="55" alt="Go to Information plate 6"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=8"><img src="guides/information-at-the-cut/pages/page-8.png" width="55" alt="Go to Information plate 7"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=9"><img src="guides/information-at-the-cut/pages/page-9.png" width="55" alt="Go to Information plate 8"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=10"><img src="guides/information-at-the-cut/pages/page-10.png" width="55" alt="Go to Information plate 9"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=11"><img src="guides/information-at-the-cut/pages/page-11.png" width="55" alt="Go to Information plate 10"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=12"><img src="guides/information-at-the-cut/pages/page-12.png" width="55" alt="Go to Information plate 11"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=13"><img src="guides/information-at-the-cut/pages/page-13.png" width="55" alt="Go to Information plate 12"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=14"><img src="guides/information-at-the-cut/pages/page-14.png" width="55" alt="Go to Information plate 13"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=15"><img src="guides/information-at-the-cut/pages/page-15.png" width="55" alt="Go to Information plate 14"></a>
</p>

<details>
<summary><strong>Show or hide all 14 plates</strong></summary>

<a id="information-plate-1" name="information-plate-1"></a><a name="user-content-information-plate-1"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 1. The direct connection. The projection test decides when splitting a block can lower the score. The extension allows noisy receivers.](guides/information-at-the-cut/pages/page-2.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2)

<a id="information-plate-2" name="information-plate-2"></a><a name="user-content-information-plate-2"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 2. The capacity question ranges over tables of increasing size. The entropy test replaces a joint input law by the product of its block marginals.](guides/information-at-the-cut/pages/page-3.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=3)

<a id="information-plate-3" name="information-plate-3"></a><a name="user-content-information-plate-3"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 3. The increase in output entropy equals the mutual information across the split. Selecting a coordinate forces every projection that contains it.](guides/information-at-the-cut/pages/page-4.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=4)

<a id="information-plate-4" name="information-plate-4"></a><a name="user-content-information-plate-4"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 4. The triangle has corner gains 1, 2 and 0. Each intended receiver can decode a row of shares while each excluded receiver misses a column.](guides/information-at-the-cut/pages/page-5.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=5)

<a id="information-plate-5" name="information-plate-5"></a><a name="user-content-information-plate-5"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 5. Optional related preprints. Partial information in index coding, sign detection and quantum verification.](guides/information-at-the-cut/pages/page-6.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=6)

<a id="information-plate-6" name="information-plate-6"></a><a name="user-content-information-plate-6"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 6. The XOR of three bits serves three receivers. Losing one known bit raises the minimum broadcast length from one bit to two.](guides/information-at-the-cut/pages/page-7.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=7)

<a id="information-plate-7" name="information-plate-7"></a><a name="user-content-information-plate-7"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 7. Two local helpers recover the target for five units. Without either one, the outside helper costs six.](guides/information-at-the-cut/pages/page-8.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=8)

<a id="information-plate-8" name="information-plate-8"></a><a name="user-content-information-plate-8"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 8. Centering removes the shift shared by all the Gaussian projections when every guessed sign is reversed.](guides/information-at-the-cut/pages/page-9.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=9)

<a id="information-plate-9" name="information-plate-9"></a><a name="user-content-information-plate-9"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 9. Ten opposite pairs of stationary directions locate the critical value at zero for the skewness of six normal readings.](guides/information-at-the-cut/pages/page-10.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=10)

<a id="information-plate-10" name="information-plate-10"></a><a name="user-content-information-plate-10"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 10. The nullity of a linear system determines whether fixed-site transversal gates can exchange the logical Pauli axes.](guides/information-at-the-cut/pages/page-11.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=11)

<a id="information-plate-11" name="information-plate-11"></a><a name="user-content-information-plate-11"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 11. With nine available sites, mixing two full inspections and three partial inspections equalizes the two worst-case miss probabilities.](guides/information-at-the-cut/pages/page-12.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=12)

<a id="information-plate-12" name="information-plate-12"></a><a name="user-content-information-plate-12"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 12. Back to channels. Testing every split by a minimum cut and asking how many channel uses perfect privacy requires.](guides/information-at-the-cut/pages/page-13.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=13)

<a id="information-plate-13" name="information-plate-13"></a><a name="user-content-information-plate-13"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 13. The minimum cut selects an upper set. If no split loses score, splitting off one letter at a time proves that independent repetition is optimal.](guides/information-at-the-cut/pages/page-14.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=14)

<a id="information-plate-14" name="information-plate-14"></a><a name="user-content-information-plate-14"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 14. For flip probability one quarter the two required masses first fit at length three. Exact privacy can require exponentially many channel uses.](guides/information-at-the-cut/pages/page-15.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=15)

</details>

### One arithmetic, many languages?

Could the apparent randomness of the primes be the visible consequence of a much more rigid underlying geometry? [**Our visual response to Steven Strogatz**](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf) begins with two geometric cycles, three primes and a double zero predicted by Bloch–Kato.

The guide presents a double zero as a prediction. The [revised proof for 176c2](https://tavisrudd.github.io/sym5-fano-selmer/sym5_fano_selmer.pdf#page=3) now establishes it.

[![Cover. A response to Steven Strogatz. We proved the Selmer rank is two for the symmetric fifth of 176c2. The predicted double zero would contribute a nonoscillating term of −4√x. The first pair of zeta zeros contributes a wave.](guides/one-arithmetic-many-languages/pages/page-1.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf)

<p>
<a id="arithmetic-thumbnails" name="arithmetic-thumbnails"></a><a name="user-content-arithmetic-thumbnails"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=2"><img src="guides/one-arithmetic-many-languages/pages/page-2.png" width="40" alt="Go to arithmetic plate 1"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=3"><img src="guides/one-arithmetic-many-languages/pages/page-3.png" width="40" alt="Go to arithmetic plate 2"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=4"><img src="guides/one-arithmetic-many-languages/pages/page-4.png" width="40" alt="Go to arithmetic plate 3"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=5"><img src="guides/one-arithmetic-many-languages/pages/page-5.png" width="40" alt="Go to arithmetic plate 4"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=6"><img src="guides/one-arithmetic-many-languages/pages/page-6.png" width="40" alt="Go to arithmetic plate 5"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=7"><img src="guides/one-arithmetic-many-languages/pages/page-7.png" width="40" alt="Go to arithmetic plate 6"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=8"><img src="guides/one-arithmetic-many-languages/pages/page-8.png" width="40" alt="Go to arithmetic plate 7"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=9"><img src="guides/one-arithmetic-many-languages/pages/page-9.png" width="40" alt="Go to arithmetic plate 8"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=10"><img src="guides/one-arithmetic-many-languages/pages/page-10.png" width="40" alt="Go to arithmetic plate 9"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=11"><img src="guides/one-arithmetic-many-languages/pages/page-11.png" width="40" alt="Go to arithmetic plate 10"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=12"><img src="guides/one-arithmetic-many-languages/pages/page-12.png" width="40" alt="Go to arithmetic plate 11"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=13"><img src="guides/one-arithmetic-many-languages/pages/page-13.png" width="40" alt="Go to arithmetic plate 12"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=14"><img src="guides/one-arithmetic-many-languages/pages/page-14.png" width="40" alt="Go to arithmetic plate 13"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=15"><img src="guides/one-arithmetic-many-languages/pages/page-15.png" width="40" alt="Go to arithmetic plate 14"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=16"><img src="guides/one-arithmetic-many-languages/pages/page-16.png" width="40" alt="Go to arithmetic plate 15"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=17"><img src="guides/one-arithmetic-many-languages/pages/page-17.png" width="40" alt="Go to arithmetic plate 16"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=18"><img src="guides/one-arithmetic-many-languages/pages/page-18.png" width="40" alt="Go to arithmetic plate 17"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=19"><img src="guides/one-arithmetic-many-languages/pages/page-19.png" width="40" alt="Go to arithmetic plate 18"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=20"><img src="guides/one-arithmetic-many-languages/pages/page-20.png" width="40" alt="Go to arithmetic plate 19"></a>
</p>

<details>
<summary><strong>Show or hide all 19 plates</strong></summary>

<a id="arithmetic-plate-1" name="arithmetic-plate-1"></a><a name="user-content-arithmetic-plate-1"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 1. Two cycles, three primes, a proved rank of two and a predicted double zero.](guides/one-arithmetic-many-languages/pages/page-2.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=2)

<a id="arithmetic-plate-2" name="arithmetic-plate-2"></a><a name="user-content-arithmetic-plate-2"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 2. The tests give (0,1), (3,0) and (5,2) modulo seven at 23, 97 and 653.](guides/one-arithmetic-many-languages/pages/page-3.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=3)

<a id="arithmetic-plate-3" name="arithmetic-plate-3"></a><a name="user-content-arithmetic-plate-3"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 3. A central double zero is predicted and the rank-two Selmer basis is proved.](guides/one-arithmetic-many-languages/pages/page-4.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=4)

<a id="arithmetic-plate-4" name="arithmetic-plate-4"></a><a name="user-content-arithmetic-plate-4"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 4. The quadratic coefficient and a geometric height give a ratio within 44 digits of a simple fraction.](guides/one-arithmetic-many-languages/pages/page-5.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=5)

<a id="arithmetic-plate-5" name="arithmetic-plate-5"></a><a name="user-content-arithmetic-plate-5"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 5. One cubic family links sample skewness, a quantum gate and the cycles we tested at three primes.](guides/one-arithmetic-many-languages/pages/page-6.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=6)

<a id="arithmetic-plate-6" name="arithmetic-plate-6"></a><a name="user-content-arithmetic-plate-6"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 6. The top-left oscillator is circled in all six patterns. It opposes the reference in the first and fourth.](guides/one-arithmetic-many-languages/pages/page-7.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=7)

<a id="arithmetic-plate-7" name="arithmetic-plate-7"></a><a name="user-content-arithmetic-plate-7"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 7. A highlighted oscillator row gives one of ten opposite pairs of singular directions in the sample skewness problem.](guides/one-arithmetic-many-languages/pages/page-8.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=8)

<a id="arithmetic-plate-8" name="arithmetic-plate-8"></a><a name="user-content-arithmetic-plate-8"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 8. The quantum gate and skewness belong to one cubic family. Each of the two negative rational values of h squared gives a conjugate pair, yielding cycles A and B over the rationals.](guides/one-arithmetic-many-languages/pages/page-9.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=9)

<a id="arithmetic-plate-9" name="arithmetic-plate-9"></a><a name="user-content-arithmetic-plate-9"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 9. Two quantum codes have identical entanglement spectra. One allows 306 times as many actions on encoded labels.](guides/one-arithmetic-many-languages/pages/page-10.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=10)

<a id="arithmetic-plate-10" name="arithmetic-plate-10"></a><a name="user-content-arithmetic-plate-10"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 10. Three labelled partitions of A through F have different signed links but identical normalized squared singular values.](guides/one-arithmetic-many-languages/pages/page-11.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=11)

<a id="arithmetic-plate-11" name="arithmetic-plate-11"></a><a name="user-content-arithmetic-plate-11"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 11. Matching entropies accompany 16 and 4896 actions on logical labels.](guides/one-arithmetic-many-languages/pages/page-12.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=12)

<a id="arithmetic-plate-12" name="arithmetic-plate-12"></a><a name="user-content-arithmetic-plate-12"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 12. Two real waves in log x with envelopes proportional to the square root of x and to x raised to three quarters. RH excludes the second.](guides/one-arithmetic-many-languages/pages/page-13.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=13)

<a id="arithmetic-plate-13" name="arithmetic-plate-13"></a><a name="user-content-arithmetic-plate-13"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 13. In the skewness problem, the tests at 3 and 5 must agree.](guides/one-arithmetic-many-languages/pages/page-14.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=14)

<a id="arithmetic-plate-14" name="arithmetic-plate-14"></a><a name="user-content-arithmetic-plate-14"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 14. Five masses give an exact test on a clock with 48 positions.](guides/one-arithmetic-many-languages/pages/page-15.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=15)

<a id="arithmetic-plate-15" name="arithmetic-plate-15"></a><a name="user-content-arithmetic-plate-15"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 15. The permutation at 3 and its reverse at 5 have the same sign but fail the compatibility test.](guides/one-arithmetic-many-languages/pages/page-16.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=16)

<a id="arithmetic-plate-16" name="arithmetic-plate-16"></a><a name="user-content-arithmetic-plate-16"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 16. Modulo 30 captures the congruence closure for seven readings, while modulo 48 decides actual membership in the five-edge model.](guides/one-arithmetic-many-languages/pages/page-17.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=17)

<a id="arithmetic-plate-17" name="arithmetic-plate-17"></a><a name="user-content-arithmetic-plate-17"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 17. An integer strictly between seven and nine fixes the scale of a K3 period.](guides/one-arithmetic-many-languages/pages/page-18.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=18)

<a id="arithmetic-plate-18" name="arithmetic-plate-18"></a><a name="user-content-arithmetic-plate-18"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 18. Two spectra show how avoiding one ratio forces another.](guides/one-arithmetic-many-languages/pages/page-19.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=19)

<a id="arithmetic-plate-19" name="arithmetic-plate-19"></a><a name="user-content-arithmetic-plate-19"></a>[↑ Thumbnails](#user-content-arithmetic-thumbnails)

[![Plate 19. How this research was done. These projects were developed with extensive assistance from OpenAI Codex and Anthropic Claude. Under the author's direction, the systems assisted with proof exploration, literature research, exact computation, verification, and manuscript drafting and revision. The author checked the resulting arguments, computations, code, and cited sources, reviewed and edited all AI-assisted material, and assumes responsibility for all content.](guides/one-arithmetic-many-languages/pages/page-20.png)](https://tavisrudd.github.io/math-papers-summary/guides/one-arithmetic-many-languages/guide.pdf#page=20)

</details>

### The Clebsch series

[**Clebsch: Rigidity from Sparse Shadows**](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf) takes a closer look at the six Clebsch papers. Start with the points missed by fifteen lines. How much of the original configuration do those absences determine? The last reconstruction identifies a cubic from one point count at a prime chosen for a finite list of candidates.

[![Cover. Rigidity from Sparse Shadows introduces the six Clebsch papers.](guides/clebsch-series/pages/page-1.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf)

<p>
<a id="clebsch-thumbnails" name="clebsch-thumbnails"></a><a name="user-content-clebsch-thumbnails"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=2"><img src="guides/clebsch-series/pages/page-2.png" width="77" alt="Go to Clebsch plate 1"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=3"><img src="guides/clebsch-series/pages/page-3.png" width="77" alt="Go to Clebsch plate 2"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=4"><img src="guides/clebsch-series/pages/page-4.png" width="77" alt="Go to Clebsch plate 3"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=5"><img src="guides/clebsch-series/pages/page-5.png" width="77" alt="Go to Clebsch plate 4"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=6"><img src="guides/clebsch-series/pages/page-6.png" width="77" alt="Go to Clebsch plate 5"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=7"><img src="guides/clebsch-series/pages/page-7.png" width="77" alt="Go to Clebsch plate 6"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=8"><img src="guides/clebsch-series/pages/page-8.png" width="77" alt="Go to Clebsch plate 7"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=9"><img src="guides/clebsch-series/pages/page-9.png" width="77" alt="Go to Clebsch plate 8"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=10"><img src="guides/clebsch-series/pages/page-10.png" width="77" alt="Go to Clebsch plate 9"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=11"><img src="guides/clebsch-series/pages/page-11.png" width="77" alt="Go to Clebsch plate 10"></a>
</p>

<details>
<summary><strong>Show or hide all 10 plates</strong></summary>

<a id="clebsch-plate-1" name="clebsch-plate-1"></a><a name="user-content-clebsch-plate-1"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 1. Reconstruction starts with the information that survives a change of representation.](guides/clebsch-series/pages/page-2.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=2)

<a id="clebsch-plate-2" name="clebsch-plate-2"></a><a name="user-content-clebsch-plate-2"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 2. The sixty rotations permute six unoriented axes.](guides/clebsch-series/pages/page-3.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=3)

<a id="clebsch-plate-3" name="clebsch-plate-3"></a><a name="user-content-clebsch-plate-3"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 3. The missing syndromes and the supports of minimum words give two reconstruction problems.](guides/clebsch-series/pages/page-4.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=4)

<a id="clebsch-plate-4" name="clebsch-plate-4"></a><a name="user-content-clebsch-plate-4"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 4. A triangle product survives a change of signs at the vertices.](guides/clebsch-series/pages/page-5.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=5)

<a id="clebsch-plate-5" name="clebsch-plate-5"></a><a name="user-content-clebsch-plate-5"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 5. Four marked constructions give the same normalized cubic.](guides/clebsch-series/pages/page-6.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=6)

<a id="clebsch-plate-6" name="clebsch-plate-6"></a><a name="user-content-clebsch-plate-6"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 6. Real sections show how equations in the pencil change shape.](guides/clebsch-series/pages/page-7.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=7)

<a id="clebsch-plate-7" name="clebsch-plate-7"></a><a name="user-content-clebsch-plate-7"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 7. The cubic retains information about frames and skew-matrix presentations.](guides/clebsch-series/pages/page-8.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=8)

<a id="clebsch-plate-8" name="clebsch-plate-8"></a><a name="user-content-clebsch-plate-8"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 8. Folding the counts at 5220 over the field of 17 elements merges the Fricke partners 729 and 1 while 9 remains distinct.](guides/clebsch-series/pages/page-9.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=9)

<a id="clebsch-plate-9" name="clebsch-plate-9"></a><a name="user-content-clebsch-plate-9"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 9. A reading map links to each of the six papers.](guides/clebsch-series/pages/page-10.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=10)

<a id="clebsch-plate-10" name="clebsch-plate-10"></a><a name="user-content-clebsch-plate-10"></a>[↑ Thumbnails](#user-content-clebsch-thumbnails)

[![Plate 10. The coda arranges the six reconstructions around their shared geometry.](guides/clebsch-series/pages/page-11.png)](https://tavisrudd.github.io/math-papers-summary/guides/clebsch-series/guide.pdf#page=11)

</details>

## Explore

**From lines to clocks.** The [Clebsch construction](#the-clebsch-series) gives us a six-by-six matrix of signs with zeros on the diagonal. A larger matrix of the same kind tells ten oscillators which pairs should attract and which should repel. [**Common Threads**](THREADS.md) follows objects like this across the papers and explains which arguments travel with them.

For another way in, follow a [random walk into a Feynman integral](#feynman-integrals-and-monodromy), or see how much of a [probability distribution](#exact-sampling-distributions) we can recover from a differential equation.

### Portfolio Map

How far is it from a cubic threefold to a question about six readings from a bell curve? One trail takes us there by way of ten noisy oscillators.

**[Open the linked atlas (PDF)](https://tavisrudd.github.io/math-papers-summary/atlas/atlas.pdf)**. Under **Papers**, choose a region for a closer look or a numbered landmark for the paper itself. **Objects** traces thirteen journeys across the map. **Questions** lets you start with a puzzle.

[![Our map of mathematics. Dotted roads join numbered papers across regions. The windmill on its own island marks Ergodis.](atlas/map.png)](https://tavisrudd.github.io/math-papers-summary/atlas/atlas.pdf)

<details>
<summary>See the connections between individual papers</summary>


*Each manuscript has its own node. Follow the arrows for related reading. Dotted links mark shared objects or methods. Each paper states which results it uses.*

```mermaid
flowchart LR
  subgraph AG["Algebraic Geometry and Hodge Theory"]
    direction TB
    cubic_stabilization_m1__irrationality_after_one_stabilization["One-Stabilization Irrationality<br/>(all 17 rank-1 Fano families)"]
    cubic_stabilization_irrationality["Sharp Level-2 Stabilization<br/>(3-param cubics · dP₄ × A²)"]
    cubic_stabilization_m1__six_axis_cubic_pencil["A₅ Cubic Pencil<br/>(CH₀-trivial + X×P¹ irrational)"]
    hodge_atom_marker_ledger["Hodge-Atom Marker Ledger"]
    discrepancy_one_flips["Discrepancy-One Flips (ν = 1)"]
    blown_up_theta_lattice["Blown-Up Theta Lattice<br/>(rank 130 · mod-3 RHL failure)"]
    cubic_stabilization_m1__cubic_framed_monodromy["Framed Formal Monodromy<br/>(conditional)"]
    elliptic_integral_hodge["Integral Hodge on Elliptic Products<br/>(codim ≤ 4 · powers of four curves)"]
    cubic_gluing_resolvent["A₅ Discriminant Resolvent<br/>(X₀(6) · r² = T)"]
    cm_divisor_threshold["Divisor products on RM and CM varieties<br/>(ramification threshold in every degree)"]
    elliptic_integral_hodge -. integral divisor lattices .-> cm_divisor_threshold
    cubic_theta_notes["Theta Reconstruction of Cubic Threefolds<br/>(working notes)"]
    blown_up_theta_lattice -. saturation quotient .-> cubic_theta_notes
    cubic_stabilization_m1__irrationality_after_one_stabilization -. Hodge conservation .-> cubic_theta_notes
    cubic_stabilization_m1__irrationality_after_one_stabilization --> cubic_stabilization_irrationality
    cubic_stabilization_m1__irrationality_after_one_stabilization --> cubic_stabilization_m1__six_axis_cubic_pencil
    cubic_stabilization_m1__six_axis_cubic_pencil --> cubic_gluing_resolvent
    hodge_atom_marker_ledger -. formal spine .-> cubic_stabilization_m1__irrationality_after_one_stabilization
    discrepancy_one_flips -. blow-up input .-> cubic_stabilization_m1__irrationality_after_one_stabilization
    elliptic_integral_hodge -. powers of J(X) .-> cubic_stabilization_m1__six_axis_cubic_pencil
    clebsch_passages["Hitchin Double Cover<br/>(z² = 5J₀ · Gaunt cubic)<br/>also in combinatorics"]
    chordal_conference_reconstruction["Chordal vs. Conference Cubics<br/>(golden frame determinants)"]
    icosahedral_cubic_pencil["Icosahedral Pencil (VI)<br/>(Pfaffian torsor · X₀(3))"]
    clebsch_passages --> chordal_conference_reconstruction
    chordal_conference_reconstruction --> icosahedral_cubic_pencil
  end

  subgraph AR["Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions"]
    direction TB
    sunset_rational["Rational sunset fibres<br/>Four exceptions to dyadic openness"]
    split_witness_traces["Split cubics and zeros<br/>(odd symmetric powers)"]
    odd_symmetric_nonvanishing["Odd symmetric powers<br/>(one sequence for all twists)"]
    frobenius_avoidance["Forced Frobenius ratios<br/>(one cycle gives the obstruction)"]
    frobenius_avoidance -. local parameter question .-> sym5_fano_selmer
    ordinary_tamagawa["Odd symmetric powers<br/>Tamagawa factors at ordinary primes"]
    ordinary_tamagawa -. local factors .-> sym5_fano_selmer
    ordinary_symmetric_stabilization["Ordinary symmetric powers<br/>Bounded exponent, unbounded stabilization"]
    ordinary_symmetric_stabilization -. ordinary filtration .-> ordinary_tamagawa
    sym9_35a3_sha["Ninth symmetric powers<br/>Conductor 35 isogeny class"]
    sym9_35a3_sha -. symmetric powers .-> sym5_fano_selmer
    sym5_artin_cycles["Sym⁵ beyond solvable extensions<br/>Signed Artin classes"]
    sym5_artin_cycles -. projected Fano cycles .-> sym5_fano_selmer
    sym5_fano_selmer["Sym⁵ of 176c2<br/>Selmer basis of two cycles"]
    adjacent_odd_descent["Adjacent odd symmetric powers<br/>elliptic descent and localization"]
    sym5_fano_selmer --> adjacent_odd_descent
    sym5_fano_heights["Heights of the two Fano cycles<br/>(draft · 44-digit leading-term match)"]
    sym5_fano_rigidity["Generic Sym⁵ cohomology<br/>(rank two over every L(u))"]
    sym5_fano_family["Sym⁵ Selmer rank in the Fano family<br/>(fixed ℓ ≥ 7 · cofinite rank ≥ 2)"]
    sym5_griffiths_tower["Infinite-dimensional Sym⁵ Griffiths group<br/>(176c2 · depths divisible by 3)"]
    sym5_griffiths_density["Sym⁵ Griffiths density one<br/>(local certificates at 23 and 47)<br/>also in algebraic geometry"]
    sym5_griffiths_exceptional["Sym⁵ Griffiths cofinite in rational j<br/>(affine torsor + gonality bound)<br/>also in algebraic geometry"]
    sym5_griffiths_certificates["Sym⁵ Griffiths groups for algebraic j<br/>(field criterion via a conic)<br/>also in algebraic geometry"]
    sym5_griffiths_level3["Level-3 Sym⁵ exceptional curves<br/>(8 → 3 curves · two genus-3 models)"]
    paired_division_fields["Paired branch points<br/>Simultaneous image at exact depth"]
    projective_nine_signs["Square roots over projective 9-division fields<br/>(sharp genus bound · three rational ratios)"]
    sym5_fano_second_fibre["Sym⁵ at u = 3/2<br/>Order two and leading term"]
    sym3_bst_comparison["Sym³ leading-term comparison<br/>(Buhler–Schoen–Top cycles · 1/638976)"]
    sym3_bst_selmer["Uniform line-field descent & Sym³ Selmer bases<br/>(rank 2 & III[5^∞]=0 on 3 BST curves · ERH)"]
    sym3_griffiths_cofinite["Griffiths groups of E³<br/>(cofinite in every bounded j-degree)<br/>also in algebraic geometry"]
    sym5_griffiths_all_depth["All-depth Sym⁵ Griffiths classes<br/>(every depth n ≥ 1 on 176c2 · conditional)"]
    optimal_selmer_fields["Optimal Selmer fields<br/>(minimal degree 2ʳ × stabilizer index)<br/>also in group theory"]
    sym5_fano_selmer -. same cycles .-> sym5_fano_heights
    sym5_fano_selmer -. same cycles .-> sym5_fano_family
    sym5_fano_family --> sym5_fano_rigidity
    sym5_fano_selmer -. same cycles .-> sym5_griffiths_tower
    sym5_griffiths_tower --> sym5_griffiths_density --> sym5_griffiths_exceptional --> sym5_griffiths_level3
    sym5_griffiths_exceptional --> sym5_griffiths_certificates
    projective_nine_signs -. shared square roots .-> paired_division_fields
    sym5_griffiths_exceptional -. signs on triples .-> projective_nine_signs
    sym5_griffiths_tower --> sym5_griffiths_all_depth
    sym5_griffiths_all_depth -. field degrees .-> optimal_selmer_fields
    sym5_fano_heights -. same pipeline .-> sym5_fano_second_fibre
  end

  cubic_stabilization_m1__six_axis_cubic_pencil -. same icosahedral pencil .-> sym5_fano_selmer

  subgraph FI["Feynman Integrals and Monodromy"]
    direction TB
    sunset_order["Sunset Picard–Fuchs order<br/>Positive mass multiplicities"]
    sunset_monodromy__sunset_monodromy["Integral sunset monodromy<br/>Closed periods · n ≥ 3<br/>also in group theory"]
    sunset_monodromy__sunset_congruence["Congruence images · odd n ≥ 3<br/>Distinct subset sums · level 48 at n = 5<br/>also in group theory"]
    sunset_order -. same pencil .-> sunset_monodromy__sunset_monodromy
    sunset_monodromy__sunset_monodromy --> sunset_monodromy__sunset_congruence
  end

  subgraph GT["Group Theory: Braids and Matrix Groups"]
    direction TB
    transvection_paths["Symplectic transvection groups<br/>Dyadic counting and shortest paths"]
    strand_deletion_images["Strand deletion in braid groups<br/>Common lifts and shortest words"]
    strand_deletion_images -. symplectic generators .-> transvection_paths
  end

  sunset_monodromy__sunset_monodromy -. vanishing cycles .-> sunset_rational
  sunset_monodromy__sunset_congruence -. symplectic image tests .-> strand_deletion_images

  subgraph RW["Random Walks and Exact Moments"]
    direction TB
    phasor_moments["Random phasors<br/>Exact moments and gradients"]
    phasor_recurrences["Planar walks<br/>Minimum recurrence width"]
    phasor_moments -. same moments .-> phasor_recurrences
    radial_moment_inversion["Unknown Gaussian noise<br/>Sharp radial moment counts"]
    phasor_moments -. squared displacement .-> radial_moment_inversion
    algebraic_walk_reconstruction["Algebraic step lengths<br/>Single-observation reconstruction"]
    radial_moment_inversion -. algebraic parameters .-> algebraic_walk_reconstruction
    weyl_arc_probability["Classical Weyl laws<br/>One arc count probability"]
    algebraic_walk_reconstruction -. one exact value .-> weyl_arc_probability
    weyl_threshold_sampling["Classical Weyl laws<br/>One bit per sample"]
    weyl_arc_probability -. interior sampling .-> weyl_threshold_sampling
  end

  subgraph COMB["Combinatorics: Graphs, Matrices, and Enumeration"]
    direction TB
    matroid_albanese_lifting["Albanese solutions<br/>Polynomial tests and excluded minors"]
    shared_failure_bases["Greedy bases under shared failures<br/>Exact counts and common orders"]
    edit_robust_summaries["Grid sets with few predecessors<br/>Exact queries after edits"]
    ordered_allocation_tests["Two-resource allocation<br/>Adaptive and fixed lists"]
    cycle_power_cusps["Powers of cycles<br/>Two slopes and optimal sampling"]
    lovasz_theta_renormalization["Arithmetic renormalization of Lovász theta<br/>Sudler reciprocity and Wilton regularity"]
    m0n_forgetful_rigidity["Forgetful-Map Graphs on M₀,ₙ<br/>(Aut = Sₙ × Aut(F))<br/>also in finite geometry"]
    conference_cut_spectra["Conference Cut Spectra<br/>(order 6 unique · holonomy)"]
    balanced_trace_decoding["Balanced fourth traces<br/>Seven matchings · error correction"]
  end

  subgraph ASIM["Approximation and Simulation"]
    direction TB
    attention_subset_cost["Softmax attention<br/>Support and streaming limits"]
    editable_softmax_attention["Editable softmax attention<br/>Counts and precision"]
    attention_observability["Noisy attention queries<br/>Recovering the normalizer"]
    rare_overlap_sketches["Rare overlap<br/>Paired maximum registers"]
    tropical_missing_information["Follow-up failures<br/>Label costs and local EM rates"]
    random_circle_quadrature["Positive circle quadrature<br/>Random nodes and erasures"]
    ordered_reconstruction["One law<br/>Ordered families in total variation"]
    private_multisampling["Private simulation<br/>Known law or observed sample"]
    ordered_reconstruction -. zero privacy budget .-> private_multisampling
    adaptive_laplace_recovery["Multivariate Laplace transforms<br/>Query cost by number of batches"]
  end

  subgraph ST["Exact Sampling Distributions"]
    direction TB
    skewness_distribution["Normal sample skewness<br/>Full density · n ≥ 3"]
    skewness_k3_five["K3 period for five observations<br/>Absolute scale"]
    weighted_sphere_moments["Weighted skewness<br/>Singularities and inverse moments"]
    skewness_k3["K3 period for six observations<br/>Density at zero"]
    skewness_peaks["Two peaks of sample skewness<br/>Rare mass from graph moments"]
    skewness_kurtosis_law["Joint law of skewness and kurtosis<br/>Singular curves · rank"]
    kurtosis_monodromy["Monodromy of sample kurtosis<br/>Calabi–Yau threefolds · thin group"]
    sampling_period_defects["Period defects of exact densities<br/>Seven observations · Gamma moments"]
    init_working_notes["Working notes<br/>Self-contained chapters"]
    skewness_distribution -. high moments .-> skewness_peaks
    skewness_distribution -. central value .-> sampling_period_defects
    skewness_distribution -. joint with kurtosis .-> skewness_kurtosis_law
    skewness_kurtosis_law -. kurtosis alone .-> kurtosis_monodromy
    skewness_distribution -. central value .-> skewness_k3_five
    skewness_distribution -. unequal precisions .-> weighted_sphere_moments
    skewness_distribution -. central value .-> skewness_k3
  end

  sunset_order -. differential order .-> skewness_distribution
  subgraph DN["Dynamical Systems and Networks"]
    direction TB
    conference_noise_metastability["Noise Chooses Six States<br/>(10 Kuramoto oscillators · C² = 9I)"]
    kuramoto_split_square_barrier["Energy barrier to synchrony<br/>(seven Kuramoto clusters)"]
    structural_balance_almost_every_start["Structural balance<br/>(almost every symmetric start)"]
    asymmetric_pure_influence_balance["Asymmetric pure-influence balance<br/>(n = 3, 4 obstructions · split-signature flow)"]
    irrep_selection_convex_balance["Irrep selection in convex balance<br/>(G-protected sinks · ring thresholds)"]
    stochastic_collapse_social_balance["Stochastic collapse into isolates<br/>(Itô triad noise · Khasminskii bound)"]
    hamiltonian_foliation_asymmetric_balance["Hamiltonian foliation &amp; even-n KAM<br/>(global n-DOF Darboux · all even n ≥ 4)"]
    poisson_balance_control["Cubic Poisson geometry &amp; control<br/>(balanced cuts · Itô–Strat · splitting)"]
    rotation_and_returns["Rotation and returns in an aging spring<br/>(sharp 27/64 threshold · reversal)"]
    conference_noise_metastability -. shared sign partitions .-> kuramoto_split_square_barrier
    structural_balance_almost_every_start -. asymmetric flow .-> asymmetric_pure_influence_balance
    asymmetric_pure_influence_balance -. global Hamiltonian foliation .-> hamiltonian_foliation_asymmetric_balance
    hamiltonian_foliation_asymmetric_balance -. cubic Poisson &amp; control .-> poisson_balance_control
    structural_balance_almost_every_start -. equivariant irreps .-> irrep_selection_convex_balance
    structural_balance_almost_every_start -. triad noise .-> stochastic_collapse_social_balance
  end

  subgraph FG["Finite Geometry, Arcs, and Reed–Solomon Codes"]
    direction TB
    high_weight_grs_cosets["High-Weight GRS/EGRS Cosets<br/>(r ≥ 6 · every char)"]
    arcs_complete_outside_conic["Secant Defects with Holes<br/>(arcs · PG(3,q) caps · designs)"]
    integral_secant_arcs["Integral Secant (k,n)-Arcs<br/>(q = 3ʰ three-line bound)"]
    continuation_graph_rigidity["Continuation-Graph Rigidity<br/>(fields with ≥ 9 elements · O(n²) cert)<br/>also in combinatorics"]
    equivariant_robust_completion["Frobenius-Equivariant 8-Arcs<br/>(s ≥ 5 · at least four pairs over F₂₅)"]
    secant_hyperplane_defects["Secant–Hyperplane Cap Defects<br/>(PG(d,q) · five sizes excluded)"]
    q13_passant_code["Binary conic code<br/>364 minimum words recover PG(2,13)"]
    symplectic_graph_reconstruction["Symplectic graph recognition<br/>Affine fibres · rank ≥ 3<br/>also in combinatorics"]
    punctured_conic_reconstruction["Two punctured cubes<br/>Recovering a labelled conic"]
    projective_block_recovery["Projective line records<br/>Two-batch decoding"]
    q13_passant_code -. conic reconstruction .-> punctured_conic_reconstruction
    continuation_graph_rigidity -. graph reconstruction .-> symplectic_graph_reconstruction
    q13_passant_code -. recovering polarity .-> symplectic_graph_reconstruction
    arcs_complete_outside_conic -. integer refinement .-> integral_secant_arcs
    arcs_complete_outside_conic --> secant_hyperplane_defects
    clebsch_rigidity__clebsch_rigidity["Clebsch code from deep holes<br/>Six-arcs in PG(2,11)"]
    clebsch_rigidity__clebsch_rigidity_computational_companion["Computational companion<br/>Conic-filling six-arcs force q = 11"]
    clebsch_factorization["Quadratic Trade Rigidity<br/>(B₃/F₇ & H₃/F₁₁)"]
    clebsch_rigidity__clebsch_rigidity --> clebsch_rigidity__clebsch_rigidity_computational_companion
  end
  high_weight_grs_cosets -. split cubic pencil .-> split_witness_traces

  subgraph QI["Quantum Information and Linear Recovery"]
    direction TB
    css_local_equivalence["CSS codes in prime dimension<br/>Local equivalence and canonical forms"]
    transversal_leakage_cost["Fixed transversal generators<br/>Mean and peak leakage"]
    local_circuit_traversal["Local quantum circuits<br/>Optimal transfer and energy regimes"]
    limited_independence_leakage["Sharp product bounds<br/>Distance-five threshold"]
    transversal_survival["Transversal paths<br/>Prescribed targets and lost dimensions"]
    ame_lu["Stabilizer AME LU Rigidity<br/>(uniform gap + path leakage)"]
    ame_verification["Verifying AME states<br/>Two allocations under a site budget"]
    ame_lu -. marginal tests .-> ame_verification
    phase_deletion["Linear broadcasts<br/>Deleting odd prime-power phases"]
    transversal_survival -. erasure correction .-> phase_deletion
    mds_css_transversal_groups["MDS–CSS Transversal Groups<br/>(GL_d / Sp_2d / GU_2d)"]
    surviving_block_loss["Surviving one block loss<br/>Minimum-cost spanning families"]
    surviving_multiple_losses["Simultaneous subspace failures<br/>One evaluation per certificate"]
    surviving_block_loss --> surviving_multiple_losses
    surviving_block_loss -. shared costs .-> compositional_recovery
    compositional_recovery["Compositional Linear Recovery<br/>(labelled costs · confinement)"]
    repair_prices["Repair Prices and Subspace Containment<br/>(repair ports · reconstruction)"]
    compositional_recovery --> repair_prices
    channel_information_profiles["Information Profiles of Finite Channels<br/>(order · exact realization)"]
    repair_prices -. subspace containment .-> channel_information_profiles
    monotone_quantum_exponential_families["Monotone Quantum Exponential Families<br/>(one qutrit leaf · determinant retraction)"]
    quantum_control_geometry["Control Geometry of Monotone Metrics<br/>(bracket depth · holonomy tomography)"]
    monotone_quantum_exponential_families --> quantum_control_geometry
    ERG["ergodis (Rust exact solver)"]
    limited_independence_leakage -. common survival question .-> transversal_survival
    ame_lu -. Pauli axes .-> css_local_equivalence
    limited_independence_leakage -. encoded labels .-> transversal_leakage_cost
    transversal_survival -. gate boundaries .-> local_circuit_traversal
    ame_lu -. path leakage .-> transversal_survival
    ame_lu --> mds_css_transversal_groups
    compositional_recovery --> ERG
    clebsch_cubic_phase["Clebsch Cubic-Phase Magic<br/>([[22,10,2]]₁₁ · [[14,6,2]]₇)"]
  end

  clebsch_rigidity__clebsch_rigidity --> chordal_conference_reconstruction
  clebsch_factorization --> chordal_conference_reconstruction
  clebsch_factorization --> clebsch_cubic_phase
  projective_block_recovery -. probe complexity .-> balanced_trace_decoding
  symplectic_graph_reconstruction -. graph reconstruction .-> balanced_trace_decoding
  continuation_graph_rigidity -. graph rigidity .-> m0n_forgetful_rigidity
  clebsch_passages --> conference_cut_spectra
  conference_cut_spectra --> conference_noise_metastability
  conference_cut_spectra -. unstable conference states .-> structural_balance_almost_every_start
  arcs_complete_outside_conic -. chord defect .-> clebsch_rigidity__clebsch_rigidity
  chordal_conference_reconstruction -. same pencil .-> cubic_stabilization_m1__six_axis_cubic_pencil
  icosahedral_cubic_pencil -. same pencil .-> cubic_stabilization_m1__six_axis_cubic_pencil
  icosahedral_cubic_pencil -. X₀(3) .-> sym5_fano_selmer
```

</details>

## Investigate

[Algebraic Geometry and Hodge Theory](#algebraic-geometry-and-hodge-theory) ·
[Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions](#arithmetic-geometry-cycles-selmer-groups-and-l-functions) ·
[Feynman Integrals and Monodromy](#feynman-integrals-and-monodromy) ·
[Group Theory: Braids and Matrix Groups](#group-theory-braids-and-matrix-groups) ·
[Random Walks and Exact Moments](#random-walks-and-exact-moments) ·
[Combinatorics: Graphs, Matrices, and Enumeration](#combinatorics-graphs-matrices-and-enumeration) ·
[Approximation and Simulation](#approximation-and-simulation) ·
[Exact Sampling Distributions](#exact-sampling-distributions) ·
[Dynamical Systems and Networks](#dynamical-systems-and-networks) ·
[Finite Geometry, Arcs, and Reed–Solomon Codes](#finite-geometry-arcs-and-reedsolomon-codes) ·
[Quantum Information and Linear Recovery](#quantum-information-and-linear-recovery) ·
[Series](#series) ·
[Examples of cheap witnesses](#examples-of-cheap-witnesses) ·
[Research software](#research-software-ergodis) ·
[Abstracts and verification](#abstracts-and-verification)

> [!NOTE]
> **Status.** These manuscripts have not been externally refereed; each is written to stand on its own. Verification is claim-specific rather than end-to-end, separating prose proofs, cited inputs, Lean kernel checks, certificate-checked computations, and trusted executions. See [VERIFICATION.md](VERIFICATION.md) for the portfolio verification guide and [ABSTRACTS.md](ABSTRACTS.md) for all verbatim abstracts and claim-level attribution boundaries.

In the catalogue, *first release* links to the first public deposit for the repository. The DOI links to all versions. **Working notes** mark arguments still in development.

## Algebraic Geometry and Hodge Theory

![Stabilization ladder for smooth complex cubic threefolds](figures/cubic-stabilization-ladder.svg)

### Highlights

- **`X × P¹` is rational iff `X` is rational across all 17 smooth complex Picard-rank-one Fano threefold families.** Selected generalized eigenspaces of quantum multiplication receive zero contribution from points, curves, and surfaces in the quantum blow-up formula, making them birational invariants of fourfolds by weak factorization. Every smooth complex cubic threefold stays irrational after `× P¹`, and birational first stabilizations among the nine irrational families force `H³(X,Q) ≅ H³(Y,Q)` as rational Hodge structures. ([PDF](https://tavisrudd.github.io/cubic-stabilization-m1/irrationality_after_one_stabilization.pdf) · [repo](https://github.com/tavisrudd/cubic-stabilization-m1) · [DOI](https://doi.org/10.5281/zenodo.21909943) · [first release 2026-08-12](https://doi.org/10.5281/zenodo.21909944))
- **Exact stabilization level two is attained and sharp.** Every stably rational smooth quartic del Pezzo surface satisfies `S × A²` rational; this produces a three-parameter family of smooth cubic threefolds with exact stabilization level two over every extension of a characteristic-zero field. In an explicit rational pencil, potential toric ranks separate a positive-density integer family into pairwise nonbirational irrational fourfolds `X_t × P¹` whose products `X_t × P²` are all rational. ([PDF](https://tavisrudd.github.io/cubic-stabilization-irrationality/cubic_stabilization_irrationality.pdf) · [repo](https://github.com/tavisrudd/cubic-stabilization-irrationality) · [DOI](https://doi.org/10.5281/zenodo.21937490) · [first release 2026-08-14](https://doi.org/10.5281/zenodo.21937491))
- **Universal `CH₀`-triviality coexists with first-stabilization irrationality.** An all-degree integral graph-saturation theorem makes the primitive minimal class of the intermediate Jacobian an integral divisor product for every smooth member of the nonstandard `A₅`-invariant cubic pencil—giving a non-isotrivial family whose products with `P¹` are both universally `CH₀`-trivial and irrational. ([PDF](https://tavisrudd.github.io/cubic-stabilization-m1/companions/six-axis-cubic-pencil/six_axis_cubic_pencil.pdf) · [repo](https://github.com/tavisrudd/cubic-stabilization-m1) · [DOI](https://doi.org/10.5281/zenodo.21909943) · [first release 2026-08-12](https://doi.org/10.5281/zenodo.21909944))
- **Ramification determines which primes divide divisor-product indices, in every degree.** On a maximal-order abelian variety with full real or complex multiplication Hodge group, divided powers of divisors generate the integral Hodge classes, and a prime p divides the ordinary divisor-product index in codimension k exactly when k ≥ p and a ramification index of the real field above p reaches p. A computer-assisted calculation and integral Fourier correspondences prove the integral Hodge conjecture in every degree on the cube of the Jacobian of y² = x⁷ − 1. ([PDF](https://tavisrudd.github.io/cm-divisor-threshold/cm_divisor_threshold.pdf) · [repo](https://github.com/tavisrudd/cm-divisor-threshold) · [DOI](https://doi.org/10.5281/zenodo.24785809) · [first release 2026-12-03](https://doi.org/10.5281/zenodo.24785810))
- **Integral Hodge classes of codimension at most four on products of elliptic curves are algebraic.** On every product of complex elliptic curves, integral Hodge classes of codimension or dimension at most four are algebraic; the integral Hodge conjecture holds in every degree when each non-CM isogeny class occurs at most nine times, and on every power of a product of four elliptic curves. Products of divisors do not suffice: the missing classes are Künneth projections of abelian subvarieties, and a balancing lemma makes the primitive generator of the rational line of each such projection again the Künneth projection of an abelian subvariety of the same product. ([PDF](https://tavisrudd.github.io/elliptic-integral-hodge/elliptic_integral_hodge.pdf) · [repo](https://github.com/tavisrudd/elliptic-integral-hodge) · [DOI](https://doi.org/10.5281/zenodo.24770027) · [first release 2026-12-03](https://doi.org/10.5281/zenodo.24770028))
- **The conference and chordal cubics lie in one icosahedral pencil.** Hitchin's icosahedral incidence cover has exact Stein equation `z² = 5J₀`, with four equivalent operator descriptions of its conference cubic and exact Gaunt multiple `−784000σ₃/1247103`. The conference cubic and the two chordal cubics lie in one `A₅`-invariant pencil with the Segre cubic, the chordal members being `5s ± 3√5·c`; the chordal cubics are the frame determinants of the six icosahedral axes in the two golden eigenspaces, and the conference cubic or the chordal pair reconstructs the six points and the group. ([Hitchin Cover](https://tavisrudd.github.io/clebsch-passages/clebsch_passages.pdf) · [Chordal vs. Conference](https://tavisrudd.github.io/chordal-conference-reconstruction/chordal_conference_reconstruction.pdf))

<details>
<summary>First stabilization · dated versions and the independent proof by Gong and Xu</summary>

The [25 August 2026 deposit](https://doi.org/10.5281/zenodo.22088961) contains the core cubic proof (Theorem 1.1 and §2). The [11 September version](https://doi.org/10.5281/zenodo.22702749) covers all seventeen families and rational Hodge conservation. [Gong and Xu](https://arxiv.org/abs/2609.21642) submitted an independent proof of the cubic result on 18 September. [Visual guide](https://tavisrudd.github.io/cubic-stabilization-m1/visual_proof/guide.pdf) · [Compare the proofs](https://tavisrudd.github.io/cubic-stabilization-m1/visual_proof/comparison/guide.pdf) · [Applications](https://tavisrudd.github.io/cubic-stabilization-m1/visual_proof/afterwards/guide.pdf).

</details>

### Catalogue

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **One-Stabilization Irrationality and Hodge Conservation for Fano Threefolds** | `X × P¹` rational ⇔ `X` rational; birational `X × P¹ ≃ Y × P¹` implies `H³(X,Q) ≅ H³(Y,Q)` (and `X ≅ Y` for very general cubics/quartics). | All 17 smooth complex Picard-rank-one Fano threefold families. | [PDF](https://tavisrudd.github.io/cubic-stabilization-m1/irrationality_after_one_stabilization.pdf) · [repo](https://github.com/tavisrudd/cubic-stabilization-m1) · [DOI](https://doi.org/10.5281/zenodo.21909943) · [first release 2026-08-12](https://doi.org/10.5281/zenodo.21909944) · [abstract](ABSTRACTS.md#one-stabilization-irrationality-and-hodge-conservation-for-fano-threefolds) |
| **Two-Variable Rationalization and Sharp Stabilization of Cubic Threefolds** | `S × A²` rational for stably rational dP₄; 3-param smooth cubics have exact level 2; `∞` nonbirational `X_t × P¹` with rational `X_t × P²`. | Characteristic-zero fields; smooth cubics and Tschinkel–Zhang series `X_{j,r}`. | [PDF](https://tavisrudd.github.io/cubic-stabilization-irrationality/cubic_stabilization_irrationality.pdf) · [Visual guide](https://tavisrudd.github.io/cubic-stabilization-irrationality/visual_proof/guide.pdf) · [repo](https://github.com/tavisrudd/cubic-stabilization-irrationality) · [DOI](https://doi.org/10.5281/zenodo.21937490) · [first release 2026-08-14](https://doi.org/10.5281/zenodo.21937491) · [abstract](ABSTRACTS.md#two-variable-rationalization-and-sharp-stabilization-of-cubic-threefolds) |
| **Theta Reconstruction of Cubic Threefolds and Their Degenerations** | **Working notes.** Recovering cubics from theta jets. A general marked two-tail product has 56 proposed local branches indexed by bitangents with a chosen contact. | Nodal cubics and up to two cusps, with separate period variation and tangent cone calculations. | [PDF](https://tavisrudd.github.io/cubic-theta-notes/main.pdf) · [repo](https://github.com/tavisrudd/cubic-theta-notes) · [DOI](https://doi.org/10.5281/zenodo.25111797) · [first release 2026-12-12](https://doi.org/10.5281/zenodo.25111798) · [abstract](ABSTRACTS.md#theta-reconstruction-of-cubic-threefolds-and-their-degenerations) |
| **Integral Divisor Products on the Nonstandard A₅-Invariant Cubic Pencil** | Every smooth member is universally `CH₀`-trivial via all-degree graph saturation; `X × P¹` stays irrational. | Every smooth member of the nonstandard `A₅`-invariant cubic pencil. | [PDF](https://tavisrudd.github.io/cubic-stabilization-m1/companions/six-axis-cubic-pencil/six_axis_cubic_pencil.pdf) · [repo](https://github.com/tavisrudd/cubic-stabilization-m1) · [DOI](https://doi.org/10.5281/zenodo.21909943) · [first release 2026-08-12](https://doi.org/10.5281/zenodo.21909944) · [abstract](ABSTRACTS.md#integral-divisor-products-on-the-nonstandard-a₅-invariant-cubic-pencil) |
| **The Discriminant Resolvent of the A₅-Cubic Pencil** | Identifies the five-sheet packet of stable principal gluing kernels (three rational, two golden) with the root and discriminant resolvents `X₀(6)` and `r² = T` of the ordered `E[2]`-torsor; common Galois closure in `Γ₀(3) ∩ Γ(2)`. | The nonstandard `A₅`-invariant pencil of cubic threefolds, with `T = 81t²` for the signed cubic parameter `t`. | [PDF](https://tavisrudd.github.io/cubic-gluing-resolvent/cubic_gluing_resolvent.pdf) · [repo](https://github.com/tavisrudd/cubic-gluing-resolvent) · [DOI](https://doi.org/10.5281/zenodo.22051120) · [first release 2026-08-22](https://doi.org/10.5281/zenodo.22051121) · [abstract](ABSTRACTS.md#the-discriminant-resolvent-of-the-a₅-cubic-pencil) |
| **The Clebsch Cubic: Hitchin's Icosahedral Double Cover and Conference-Matrix Rigidity** | Function field `Q(P(H))(√(5J₀))` and Stein eq. `z² = 5J₀`; 4 operator cubics; aligned 4-sets reconstruct every two-graph on `n ≥ 7` vertices. | Characteristic-zero incidence cover; all two-graphs on `n ≥ 7` vertices (sharp). | [PDF](https://tavisrudd.github.io/clebsch-passages/clebsch_passages.pdf) · [repo](https://github.com/tavisrudd/clebsch-passages) · [DOI](https://doi.org/10.5281/zenodo.21682515) · [first release 2026-07-29](https://doi.org/10.5281/zenodo.21682516) · [abstract](ABSTRACTS.md#the-clebsch-cubic-hitchins-icosahedral-double-cover-and-conference-matrix-rigidity) |
| **Chordal and Conference Cubics: Golden Frame Determinants of the Icosahedral Pencil** | `A₅`-invariant cubic pencil `⟨s, c⟩` with chordal members `5s ± 3√5·c` as golden frame determinants; reconstruction of the six points from the conference cubic or the chordal pair; singular members in characteristic zero (computer-assisted); `∑ m² = 16a + n(n−1)(n−2)(6−n)/6`; `Dₙ∨` as the least `(I+S)/2`-stable lattice, with a nonsplit `F₄A₅`-module at `n = 6`. | Fields of characteristic other than 2, 3, 5; two-graphs of any order; symmetric conference matrices. | [PDF](https://tavisrudd.github.io/chordal-conference-reconstruction/chordal_conference_reconstruction.pdf) · [repo](https://github.com/tavisrudd/chordal-conference-reconstruction) · [DOI](https://doi.org/10.5281/zenodo.21895530) · [first release 2026-08-12](https://doi.org/10.5281/zenodo.21895531) · [abstract](ABSTRACTS.md#chordal-and-conference-cubics-golden-frame-determinants-of-the-icosahedral-pencil) |
| **Equivariant Pfaffian Presentations of the Icosahedral Cubic Pencil** | Every member of the `A₅`-invariant cubic pencil is equivariantly Pfaffian; a smooth member has exactly three presentations, a torsor under `J^{A₅}`, a group of order three with the Galois module of a three-isogeny kernel over `X₀(3)`; `J ~ R_z⁵`; Fermat at `z = −3`, Klein at `z = 5 ± 8√−11`. One prime separates any finite list of nonzero rational parameters up to sign by point count. | Every member, characteristic 0 or `p ≥ 7`; torsor theorem for smooth members in characteristic 0. | [PDF](https://tavisrudd.github.io/icosahedral-cubic-pencil/icosahedral_cubic_pencil.pdf) · [repo](https://github.com/tavisrudd/icosahedral-cubic-pencil) · [DOI](https://doi.org/10.5281/zenodo.25031479) · [first release 2026-12-10](https://doi.org/10.5281/zenodo.25031480) · [abstract](ABSTRACTS.md#equivariant-pfaffian-presentations-of-the-icosahedral-cubic-pencil) |
| **Ramification and Integral Products of Divisors on Abelian Varieties** | Ramification criterion for the divisor-product index in every codimension; divided powers of divisors generate. Integral Hodge in every degree on the cube of the Jacobian of y² = x⁷ − 1. | Maximal-order full RM or CM for the threshold. Finite computations for the Jacobian application. | [PDF](https://tavisrudd.github.io/cm-divisor-threshold/cm_divisor_threshold.pdf) · [repo](https://github.com/tavisrudd/cm-divisor-threshold) · [DOI](https://doi.org/10.5281/zenodo.24785809) · [first release 2026-12-03](https://doi.org/10.5281/zenodo.24785810) · [abstract](ABSTRACTS.md#ramification-and-integral-products-of-divisors-on-abelian-varieties) |
| **The Integral Hodge Conjecture in Codimension at Most Four for Products of Elliptic Curves** | Integral Hodge classes of codimension or dimension at most 4 are algebraic; all degrees with each non-CM isogeny class at most 9 times; all powers of a product of four curves, with exact divisor-quotient exponent `D^m`. | Every product of complex elliptic curves; ten or more factors in one non-CM isogeny class open in codimension five. | [PDF](https://tavisrudd.github.io/elliptic-integral-hodge/elliptic_integral_hodge.pdf) · [repo](https://github.com/tavisrudd/elliptic-integral-hodge) · [DOI](https://doi.org/10.5281/zenodo.24770027) · [first release 2026-12-03](https://doi.org/10.5281/zenodo.24770028) · [abstract](ABSTRACTS.md#the-integral-hodge-conjecture-in-codimension-at-most-four-for-products-of-elliptic-curves) |
| **Integral Cohomology and Modular Decomposition for the Theta Divisor of a Cubic Threefold** | `IH³(Θ,Z)` is free of rank 130 with `(Z/2)¹⁰` saturation quotient; `Rσ_*Z_M[4]` has central map `×(−3)` and mod-3 RHL failure. | Theta divisor `Θ` of every smooth complex cubic threefold. | [PDF](https://tavisrudd.github.io/blown-up-theta-lattice/blown_up_theta_lattice.pdf) · [repo](https://github.com/tavisrudd/blown-up-theta-lattice) · [DOI](https://doi.org/10.5281/zenodo.22036585) · [first release 2026-08-21](https://doi.org/10.5281/zenodo.22036586) · [abstract](ABSTRACTS.md#integral-cohomology-and-modular-decomposition-for-the-theta-divisor-of-a-cubic-threefold) |
| **Standard Flips of Discrepancy One: Extremal J-Normalization and the Meijer Aperture at ν = 1** | Proves Givental-cone membership and supplies the `ε = 1/2` Barnes sector, extending Shen–Shoemaker through discrepancy one. | Every standard flip with `r = s + 1`, `s ≥ 1` (all codim-2 blow-ups). | [PDF](https://tavisrudd.github.io/discrepancy-one-flips/discrepancy_one_flips.pdf) · [repo](https://github.com/tavisrudd/discrepancy-one-flips) · [DOI](https://doi.org/10.5281/zenodo.21924798) · [first release 2026-08-13](https://doi.org/10.5281/zenodo.21924799) · [abstract](ABSTRACTS.md#standard-flips-of-discrepancy-one-extremal-j-normalization-and-the-meijer-aperture-at-ν--1) |
| **Hodge Atoms as Occurrence-Indexed Marker Ledgers** | Recovers the Hodge-atom chemical formula as the universal fold of an occurrence groupoid; effective quotient gives one-step rank-2 bundle obstruction. | Smooth projective `d`-folds with explicit quantum-cohomological provider records. | [PDF](https://tavisrudd.github.io/hodge-atom-marker-ledger/hodge_atom_marker_ledger.pdf) · [repo](https://github.com/tavisrudd/hodge-atom-marker-ledger) · [DOI](https://doi.org/10.5281/zenodo.22036390) · [first release 2026-08-21](https://doi.org/10.5281/zenodo.22036391) · [abstract](ABSTRACTS.md#hodge-atoms-as-occurrence-indexed-marker-ledgers) |
| **Framed Formal Monodromy of Cubic Threefolds** | Unconditional counts `ν₆(X) = 2`, `ν₆(X × P¹) = 4`; blow-up and birational invariance conditional on two explicit comparison hypotheses. | Smooth projective varieties of dimension `≤ 4` (conditional invariance). | [PDF](https://tavisrudd.github.io/cubic-stabilization-m1/companions/cubic-framed-monodromy/cubic_framed_monodromy.pdf) · [repo](https://github.com/tavisrudd/cubic-stabilization-m1) · [DOI](https://doi.org/10.5281/zenodo.21909943) · [first release 2026-08-12](https://doi.org/10.5281/zenodo.21909944) · [abstract](ABSTRACTS.md#framed-formal-monodromy-of-cubic-threefolds) |

<!-- guests:start -->

**Also in this field**

- [Infinite-Dimensional Griffiths Groups of E³ for Cofinitely Many Bounded-Degree j-Invariants](ABSTRACTS.md#infinite-dimensional-griffiths-groups-of-e³-for-cofinitely-many-bounded-degree-j-invariants) · Home field: [Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions](#arithmetic-geometry-cycles-selmer-groups-and-l-functions)
- [Infinite-Dimensional Symmetric-Fifth Griffiths Groups for Almost All Elliptic Curves over Q](ABSTRACTS.md#infinite-dimensional-symmetric-fifth-griffiths-groups-for-almost-all-elliptic-curves-over-q) · Home field: [Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions](#arithmetic-geometry-cycles-selmer-groups-and-l-functions)
- [Infinite-Dimensional Symmetric-Fifth Griffiths Groups for All but Finitely Many Rational j-Invariants](ABSTRACTS.md#infinite-dimensional-symmetric-fifth-griffiths-groups-for-all-but-finitely-many-rational-j-invariants) · Home field: [Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions](#arithmetic-geometry-cycles-selmer-groups-and-l-functions)
- [Symmetric-Fifth Griffiths Groups for Algebraic j-Invariants](ABSTRACTS.md#symmetric-fifth-griffiths-groups-for-algebraic-j-invariants) · Home field: [Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions](#arithmetic-geometry-cycles-selmer-groups-and-l-functions)

<!-- guests:end -->

---

## Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions

### Highlights

- **Two division fields of the same degree can miss different square roots.** For hyperelliptic Jacobians with paired branch points the intersection of entire two-power towers is already visible at four-torsion. Ratio multiplicities decide which field occurs.
- **Infinite-dimensional Griffiths groups of `E³` for cofinitely many `j`-invariants of every bounded degree.** For every integer `d ≥ 1`, outside a finite ineffective set of `j`-invariants of degree at most `d`, the rational Griffiths group of one-cycles on `E³` over `ℚ̄` is infinite-dimensional, without local valuation, sign, or Galois-image hypotheses. The explicit rational value `j = 13027640977/21609` satisfies the conclusion without Cadoret’s specialisation theorem or Serre’s open image theorem. ([PDF](https://tavisrudd.github.io/sym3-griffiths-cofinite/sym3_griffiths_cofinite.pdf))
- **Infinite-dimensional `Sym⁵` Griffiths groups for all but finitely many rational `j`-invariants, with level-three obstructions reduced from eight curves to three.** Starting from Fano-surface cycles along 3-isogeny towers on `X₀(3)` and computer-assisted local certificates at 23 and 47, a mod-`ℓ` Abel–Jacobi torsor with full affine monodromy, a gonality bound, and a Galois-image criterion prove that the `Sym⁵` summand of the rational Griffiths group of `E⁵` is infinite-dimensional over `ℚ̄` and `ℂ` for all but finitely many rational `j` (not effective; tower, density-one, and cofinite papers in draft). Comparing the eight level-three avoiding subgroups against the Rouse–Sutherland–Zureick-Brown 3-adic image classification and a curve of Elkies excludes non-CM rational points on five of the eight curves and maps two of the remaining three to explicit genus-three curves. ([Cofinite PDF](https://tavisrudd.github.io/sym5-griffiths-exceptional/sym5_griffiths_exceptional.pdf) · [Level-3 PDF](https://tavisrudd.github.io/sym5-griffiths-level3/sym5_griffiths_level3.pdf))
- **Infinite-dimensional `Sym⁵` Griffiths groups over number fields.** Working notes. If `F` has a real place or a place above 3 of odd local degree, the theorem applies to every elliptic curve with `j ∈ F` outside a finite set. A conic detects the obstruction to obtaining certificates at a positive lower density of primes.
- **Two algebraic cycles give a full Selmer basis for the symmetric fifth power of 176c2.** The cycles come from the Fano surfaces of two cubic threefolds. A computer-assisted proof shows that their Abel–Jacobi classes form a basis of the integral Bloch–Kato Selmer lattice at 7. At 29 one of the cycles forces the central value to vanish by reciprocity. The two classes remain independent modulo 29 after localization at 29. The functional equation and a certified positive second derivative then give a double zero. For each fixed prime ℓ ≥ 7 the cycles give ℓ-adic Selmer rank at least two for all but finitely many rational parameters. After normalization, dividing both classes by ℓ requires and can be achieved in degree ℓ¹². Outside the CM exceptions they also give Griffiths rank at least two on those fibres. ([176c2 PDF](https://tavisrudd.github.io/sym5-fano-selmer/sym5_fano_selmer.pdf) · [Family DOI](https://doi.org/10.5281/zenodo.24882643))
- **Beilinson–Bloch heights and central second derivatives for `Sym⁵` and `Sym³` (drafts).** For 176c2, the proved double zero and independent height and interval `L''` calculations give `|q/q₀ − 1| < 3.208·10⁻⁴⁹` for `q = L''(Sym⁵E,3)/(2ΩR)` and `q₀ = 1/(2¹³·11³)` (rationality and equality remain open). The same pipeline at a second `Sym⁵` fibre (`u = 3/2`) matches `405/29³` to relative error below `9·10⁻¹⁰`, and for `Sym³` of 39a4 at `t = 5/2` (Buhler–Schoen–Top cycles) matches `1/638976` to thirteen digits, each under stated input hypotheses. ([176c2 Heights DOI](https://doi.org/10.5281/zenodo.24852205) · [u = 3/2 DOI](https://doi.org/10.5281/zenodo.24886283) · [Sym³ DOI](https://doi.org/10.5281/zenodo.24886219))

### Catalogue

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **The Rational Exceptional Fibres of the Binary Five-Edge Sunset Pencil** | The dyadic Galois image is open except at 4, 16, 64 and 256. At each exception an elliptic curve contributes a summand. | Full third cohomology at every smooth rational parameter for masses 1, 2, 4, 8, 16. Computer-assisted. | [PDF](https://tavisrudd.github.io/sunset-rational/sunset-rational.pdf) · [repo](https://github.com/tavisrudd/sunset-rational) · [DOI](https://doi.org/10.5281/zenodo.25811287) · [first release 2026-12-30](https://doi.org/10.5281/zenodo.25811288) · [abstract](ABSTRACTS.md#the-rational-exceptional-fibres-of-the-binary-five-edge-sunset-pencil) |
| **Infinite-Dimensional Griffiths Groups of E³ for Cofinitely Many Bounded-Degree j-Invariants** | The rational Griffiths group of one-cycles on `E³` over `ℚ̄` is infinite-dimensional; also proved for `j = 13027640977/21609` without Cadoret or Serre. | Every bounded degree of `j`, outside a finite ineffective exceptional set; no local valuation, sign, or Galois-image hypotheses. | [PDF](https://tavisrudd.github.io/sym3-griffiths-cofinite/sym3_griffiths_cofinite.pdf) · [repo](https://github.com/tavisrudd/sym3-griffiths-cofinite) · [DOI](https://doi.org/10.5281/zenodo.24956772) · [first release 2026-12-07](https://doi.org/10.5281/zenodo.24956773) · [abstract](ABSTRACTS.md#infinite-dimensional-griffiths-groups-of-e³-for-cofinitely-many-bounded-degree-j-invariants) |
| **Simultaneous Elliptic Descent for Adjacent Odd Symmetric Powers** | An elliptic descent compares adjacent symmetric powers. At five the cubic and linear residual finite Selmer groups vanish for a curve of conductor 162. | Good supersingular primes with full residual image and stated pole conditions. The bound at 29 uses additional signed hypotheses. | [PDF](https://tavisrudd.github.io/adjacent-odd-descent/main.pdf) · [repo](https://github.com/tavisrudd/adjacent-odd-descent) · [DOI](https://doi.org/10.5281/zenodo.25824231) · [first release 2026-12-31](https://doi.org/10.5281/zenodo.25824232) · [abstract](ABSTRACTS.md#simultaneous-elliptic-descent-for-adjacent-odd-symmetric-powers) |
| **Tamagawa Factors of Odd Symmetric Powers at Ordinary Primes** | We compute the local Bloch–Kato factor of every centrally twisted odd symmetric power at an odd prime of good ordinary reduction. Two curves with identical reduction at three have fifth-power factors 9 and 1. | [PDF](https://tavisrudd.github.io/ordinary-tamagawa/ordinary_tamagawa.pdf) · [repo](https://github.com/tavisrudd/ordinary-tamagawa) · [DOI](https://doi.org/10.5281/zenodo.25871722) · [first release 2027-01-01](https://doi.org/10.5281/zenodo.25871723) · [abstract](ABSTRACTS.md#tamagawa-factors-of-odd-symmetric-powers-at-ordinary-primes) |
| **Symmetric-Fifth Cycles beyond Solvable Extensions** | For non-CM curves supersingular at 29, infinitely many symmetric-fifth directions survive modulo solvably defined classes. A fixed period across places recovers their integral coefficients. | [PDF](https://tavisrudd.github.io/sym5-artin-cycles/sym5_artin_cycles.pdf) · [repo](https://github.com/tavisrudd/sym5-artin-cycles) · [DOI](https://doi.org/10.5281/zenodo.25890289) · [first release 2027-01-02](https://doi.org/10.5281/zenodo.25890290) · [abstract](ABSTRACTS.md#symmetric-fifth-cycles-beyond-solvable-extensions) |
| **Bounded Exponent and Unbounded Stabilization in Ordinary Symmetric Powers** | At three, arbitrarily congruent Tate modules give local kernels of orders 3⁸ and 3⁹ in the thirteenth symmetric power. Both kernels are killed by nine. | [PDF](https://tavisrudd.github.io/ordinary-symmetric-stabilization/ordinary_symmetric_stabilization.pdf) · [repo](https://github.com/tavisrudd/ordinary-symmetric-stabilization) · [DOI](https://doi.org/10.5281/zenodo.25887071) · [first release 2027-01-02](https://doi.org/10.5281/zenodo.25887072) · [abstract](ABSTRACTS.md#bounded-exponent-and-unbounded-stabilization-in-ordinary-symmetric-powers) |
| **Ninth Symmetric Powers in the Conductor 35 Isogeny Class** | Along the two degree-three isogenies the groups have orders 3², 3¹⁴ and 3²⁹. At the last curve a new summand of order three lies outside the forward image and dies under the reverse isogeny. | [PDF](https://tavisrudd.github.io/sym9-35a3-sha/sym9_35a3_sha.pdf) · [repo](https://github.com/tavisrudd/sym9-35a3-sha) · [DOI](https://doi.org/10.5281/zenodo.25881124) · [first release 2027-01-01](https://doi.org/10.5281/zenodo.25881125) · [abstract](ABSTRACTS.md#ninth-symmetric-powers-in-the-conductor-35-isogeny-class) |
| **Fano Surfaces of Cubic Threefolds and a Rank-Two Selmer Group for the Symmetric Fifth Power of an Elliptic Curve** | Two Fano cycles form a `Z_7`-basis of the integral Selmer lattice of `Sym⁵T_7(E)(−2)` and a `Z_5`-basis of the divided-power Selmer lattice at five. The analytic order at `s = 3` is also two. We count prime conductors for which both bases persist in their respective cyclic extensions and all new character twists have zero discrete Selmer group. The cycles span a saturated rank-two summand at 29. The residual dimension at 29 is at most 179 directly and 174 using the Dedekind zero theorem. The fifth and third powers share a local subspace of codimension two for descent to an elliptic Selmer group over a degree-210 field. Their residual dimensions sum to at most 69 under two additional integral inequalities for a relative logarithmic derivative. Two residual images distinguish ranks two and three if the strict group stops growing at the second level. A separate criterion gives Selmer vanishing over imaginary quadratic fields at varying primes. | 176c2 over Q. The five-primary and seven-primary Bloch–Kato Shafarevich–Tate groups vanish and the real factor equals one. The normalized leading coefficient is conjecturally a 7-unit. | [PDF](https://tavisrudd.github.io/sym5-fano-selmer/sym5_fano_selmer.pdf) · [repo](https://github.com/tavisrudd/sym5-fano-selmer) · [DOI](https://doi.org/10.5281/zenodo.24802771) · [first release 2026-12-04](https://doi.org/10.5281/zenodo.24802772) · [abstract](ABSTRACTS.md#fano-surfaces-of-cubic-threefolds-and-a-rank-two-selmer-group-for-the-symmetric-fifth-power-of-an-elliptic-curve) |
| **Finite Height Contributions of Two Fano Cycles on the Fifth Power of an Elliptic Curve** | Draft. Computer-assisted: `L''(Sym⁵E,3)/(2ΩR)` agrees with `1/(2¹³·11³)` to relative error below `3.208·10⁻⁴⁹` using the proved double zero. Any different rational value has denominator above `3.117·10⁴⁸`. The dual Selmer index at five is five if the Selmer rank is two. At the separate CM fibre `z = 27`, two graph intersections recover `216P` modulo torsion on 4356c2 and give the elliptic part of the self-height. Each of the three CM factors has a simple central zero, giving exact order three. | The two Fano cycles of 176c2 on `E⁵`. | [PDF](https://tavisrudd.github.io/sym5-fano-heights/sym5_fano_heights.pdf) · [Visual guide](https://tavisrudd.github.io/sym5-fano-heights/visual_proof/guide.pdf) · [repo](https://github.com/tavisrudd/sym5-fano-heights) · [DOI](https://doi.org/10.5281/zenodo.24852205) · [first release 2026-12-05](https://doi.org/10.5281/zenodo.24852206) · [abstract](ABSTRACTS.md#finite-height-contributions-of-two-fano-cycles-on-the-fifth-power-of-an-elliptic-curve) |
| **Selmer Rank in a Symmetric Fifth-Power Family** | For each fixed ℓ ≥ 7 the Selmer rank is at least two for all but finitely many rational parameters. After normalization an enlargement of index s has minimum extension degree s⁶. The seed computation comes from a companion paper. | The same two Fano cycles across a one-parameter family. On X₀(3) a positive lower proportion of parameters by height have sign +1 and central order at least two. This also holds within each fixed negative square class of δ(z). | [PDF](https://tavisrudd.github.io/sym5-fano-family/sym5_fano_family.pdf) · [repo](https://github.com/tavisrudd/sym5-fano-family) · [DOI](https://doi.org/10.5281/zenodo.24882643) · [first release 2026-12-06](https://doi.org/10.5281/zenodo.24882644) · [abstract](ABSTRACTS.md#selmer-rank-in-a-symmetric-fifth-power-family) |
| **Split Cubics and the Zeros of Symmetric Powers** | A triangular sum of splitting counts detects the rightmost extent of the zeros. | One cubic pencil and every positive odd symmetric power. On the critical line the limiting coefficient is the central order minus 7/2. | [PDF](https://tavisrudd.github.io/split-witness-traces/main.pdf) · [repo](https://github.com/tavisrudd/split-witness-traces) · [DOI](https://doi.org/10.5281/zenodo.25436129) · [first release 2026-12-20](https://doi.org/10.5281/zenodo.25436130) · [abstract](ABSTRACTS.md#split-cubics-and-the-zeros-of-symmetric-powers) |
| **Universal Continuation of Nonvanishing for Odd Symmetric Power L-Functions** | One sequence of cyclic fields preserves central nonvanishing for all odd symmetric powers after discarding an initial segment that may depend on the twist. | Any fixed finite family of non-CM elliptic curves over ℚ. Each sufficiently large prime occurs with every positive exponent infinitely often among the field degrees. | [PDF](https://tavisrudd.github.io/odd-symmetric-nonvanishing/odd_symmetric_nonvanishing.pdf) · [Visual guide](https://tavisrudd.github.io/odd-symmetric-nonvanishing/visual_proof/odd_guide.pdf) · [repo](https://github.com/tavisrudd/odd-symmetric-nonvanishing) · [DOI](https://doi.org/10.5281/zenodo.25253629) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25253630) · [abstract](ABSTRACTS.md#universal-continuation-of-nonvanishing-for-odd-symmetric-power-l-functions) |
| **Two Fano Classes Generate the Generic Symmetric Fifth-Power Cohomology** | Two normalized Fano classes generate the entire first Galois cohomology over L(u). The direct primitive norm ideal is (19). | Every number field L and every prime ℓ ≥ 7. Joint specialization for growing sets of primes. | [PDF](https://tavisrudd.github.io/sym5-fano-rigidity/sym5_fano_rigidity.pdf) · [repo](https://github.com/tavisrudd/sym5-fano-rigidity) · [DOI](https://doi.org/10.5281/zenodo.25248139) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25248140) · [abstract](ABSTRACTS.md#two-fano-classes-generate-the-generic-symmetric-fifth-power-cohomology) |
| **Induced Galois Representations in the Symmetric-Fifth Griffiths Group of an Elliptic Curve** | The conjugates of Fano cycles on powers of 176c2 give absolutely irreducible representations of dimension 3ⁿ in the symmetric-fifth Griffiths group. Over the common tower splitting field their Abel–Jacobi classes and two rational classes span an integral 7-adic Selmer summand. There are 29 independent directions at depth three. | Tower depths `n` divisible by three on `X₀(3)`. | [PDF](https://tavisrudd.github.io/sym5-griffiths-tower/sym5_griffiths_tower.pdf) · [repo](https://github.com/tavisrudd/sym5-griffiths-tower) · [DOI](https://doi.org/10.5281/zenodo.24886193) · [first release 2026-12-06](https://doi.org/10.5281/zenodo.24886194) · [abstract](ABSTRACTS.md#induced-galois-representations-in-the-symmetric-fifth-griffiths-group-of-an-elliptic-curve) |
| **All-Depth Griffiths Classes and Selmer Growth in a Symmetric Fifth Power** | Conditional on the Fano-cycle construction, trace identity, and 3-adic transport model of the companion papers, upgrades `176c2` from depths `3 \| n` to every depth `n ≥ 1`: embeds `ℚ ⊕ ⊕_{n≥1} Uₙ` (`dim Uₙ = 3ⁿ`, Galois group `C₂^{3ⁿ} ⋊ Hₙ`) into `Griff³(E⁵)^{Sym⁵}` and 17-adic Bloch–Kato Selmer groups, plus opposite-parity, depths `(3,6,9,12)` (`551,880` classes), and two-sided odd-depth squareclass independence. | All-depth finite-state Kummer certificates at `17, 43, 107`, Néron specialization + `a(8)b(8) ≡ 12² (mod 43)`, and doubly verified C/Rust `p = 43` (`𝔽_{43²}`) fixed-line detector (`4 mod 17`). | [PDF](https://tavisrudd.github.io/sym5-griffiths-all-depth/sym5_griffiths_all_depth.pdf) · [repo](https://github.com/tavisrudd/sym5-griffiths-all-depth) · [DOI](https://doi.org/10.5281/zenodo.24990695) · [first release 2026-12-08](https://doi.org/10.5281/zenodo.24990696) · [abstract](ABSTRACTS.md#all-depth-griffiths-classes-and-selmer-growth-in-a-symmetric-fifth-power) |
| **Infinite-Dimensional Symmetric-Fifth Griffiths Groups for Almost All Elliptic Curves over Q** | Draft. For a density-one set of `E/ℚ`, for every `E` with good reduction at 23 and `a₂₃ = ±3`, and for density-one parameters in thin families `j = f(v)` (e.g. `j = 1728 − dv²` when `−d ∈ ℚ₂₃^{×2}` or `d ∈ ℚ₄₇^{×2}`), the `Sym⁵` summand of the rational Griffiths group of `E⁵` is infinite-dimensional over `ℚ̄` and `ℂ`; the certificates at 23 and 47 are proved in the paper with computer assistance. | Local certificates, 3-isogeny towers of Fano-surface cycles, Chebotarev propagation from rational lifts, and a sieve. | [PDF](https://tavisrudd.github.io/sym5-griffiths-density/sym5_griffiths_density.pdf) · [repo](https://github.com/tavisrudd/sym5-griffiths-density) · [DOI](https://doi.org/10.5281/zenodo.24909205) · [first release 2026-12-07](https://doi.org/10.5281/zenodo.24909206) · [abstract](ABSTRACTS.md#infinite-dimensional-symmetric-fifth-griffiths-groups-for-almost-all-elliptic-curves-over-q) |
| **Infinite-Dimensional Symmetric-Fifth Griffiths Groups for All but Finitely Many Rational j-Invariants** | Draft. For all but finitely many rational `j` (not effective) and every `E` with that `j`, the `Sym⁵` summand of the rational Griffiths group of `E⁵` is infinite-dimensional over `ℚ̄` and `ℂ`. | Mod-ℓ Abel–Jacobi torsor with full affine monodromy, Galois-image criterion, affine monodromy gonality bound, change of coefficient prime. | [PDF](https://tavisrudd.github.io/sym5-griffiths-exceptional/sym5_griffiths_exceptional.pdf) · [Visual guide](https://tavisrudd.github.io/sym5-griffiths-exceptional/visual_proof/guide.pdf) · [repo](https://github.com/tavisrudd/sym5-griffiths-exceptional) · [DOI](https://doi.org/10.5281/zenodo.24942644) · [first release 2026-12-07](https://doi.org/10.5281/zenodo.24942645) · [abstract](ABSTRACTS.md#infinite-dimensional-symmetric-fifth-griffiths-groups-for-all-but-finitely-many-rational-j-invariants) |
| **Symmetric-Fifth Griffiths Groups for Algebraic j-Invariants** | Working notes. The `Sym⁵` summand of the rational Griffiths group of codimension-three cycles on `E⁵` is infinite-dimensional over `ℚ̄` and `ℂ`. The field criterion is exact for obtaining certificates at a positive lower density of primes. | For each number field `F` with a real place or a place above 3 of odd local degree, all but finitely many `j ∈ F` and every `E` with that invariant. | [PDF](https://tavisrudd.github.io/sym5-griffiths-certificates/main.pdf) · [Repository](https://github.com/tavisrudd/sym5-griffiths-certificates) · [DOI](https://doi.org/10.5281/zenodo.25144270) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25144271) · [Abstract](ABSTRACTS.md#symmetric-fifth-griffiths-groups-for-algebraic-j-invariants) |
| **Three-Adic Images and the Level-Three Exceptional Curves of the Symmetric-Fifth Griffiths Problem** | Reduces the level-three exceptional locus over `ℚ` from eight modular-sheet curves to three via 3-adic Galois images (RSZB) and Elkies; splits `Jac(Y) ~ E₀ × Jac(C₂)` with `E₀(ℚ) ≅ ℤ`, globally excludes `d = 31, 93`, constructs cubic-field elliptic covers (rank bounds `≤ 2, ≤ 3`), and proves global `H₁` denominator/parity obstructions plus a height `≤ 5×10⁶` exclusion. | Level-nine modular images, 2-descent in `ℚ(∛2)`, cyclic-reduction Mordell–Weil sieve, and local/bounded `H₁` filters (GAP, PARI/GP, Python/SymPy, C++17). | [PDF](https://tavisrudd.github.io/sym5-griffiths-level3/sym5_griffiths_level3.pdf) · [repo](https://github.com/tavisrudd/sym5-griffiths-level3) · [DOI](https://doi.org/10.5281/zenodo.24955034) · [first release 2026-12-07](https://doi.org/10.5281/zenodo.24955035) · [abstract](ABSTRACTS.md#three-adic-images-and-the-level-three-exceptional-curves-of-the-symmetric-fifth-griffiths-problem) |
| **Intersections of Division Towers for Hyperelliptic Jacobians with Paired Branch Points** | The simultaneous image is determined exactly by level $2^{n+1}$. At level $2^m$ at most $m+1$ pairs at a time suffice. Both cutoffs are sharp. | All subfamilies of at least two among $n≥3$ independently scaled pairs over ℂ. Fixed ratios outside 0 and ±1. | [PDF](https://tavisrudd.github.io/paired-division-fields/main.pdf) · [repo](https://github.com/tavisrudd/paired-division-fields) · [visual guide](https://tavisrudd.github.io/paired-division-fields/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25219847) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25219848) · [abstract](ABSTRACTS.md#intersections-of-division-towers-for-hyperelliptic-jacobians-with-paired-branch-points) |
| **When Do Square Roots over Projective 9-Division Fields Retain Full Degree?** | The relative degree is `2⁸ʳ` for all but finitely many rational `j` exactly when no product combination reduces to one quadratic and every combination that reduces to two has mark ratio `−1`, `−3` or `−1/3`. The minimum genus of a quotient detecting degree loss is `δ − 1` when the minimum code weight is `δ ≥ 2`. | Square classes over `X₀(9)`, binary codes, and quotient curves. | [PDF](https://tavisrudd.github.io/projective-nine-signs/main.pdf) · [repo](https://github.com/tavisrudd/projective-nine-signs) · [abstract](ABSTRACTS.md#when-do-square-roots-over-projective-9-division-fields-retain-full-degree) · [DOI](https://doi.org/10.5281/zenodo.25144046) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25144047) |
| **Optimal Fields for Signed-Permutation Selmer Representations** | For a full signed-permutation representation, the minimum degree for `a` fixed dimensions and `b` independent quadratic characters is `2ᵃ c_H(a+b)`, where `c_H` is the least pointwise stabilizer index. The 3-isogeny tower gives symmetric-fifth Selmer rank at least `r + 2` over extensions with solvable normal closure in degree at most `(27/4) 2ʳ r³` for `r ≥ 2`. | Full monomial groups, character ratios and pointwise stabilizers in the mod-3 Borel preimage. | [PDF](https://tavisrudd.github.io/optimal-selmer-fields/optimal_selmer_fields.pdf) · [repo](https://github.com/tavisrudd/optimal-selmer-fields) · [DOI](https://doi.org/10.5281/zenodo.24989954) · [first release 2026-12-08](https://doi.org/10.5281/zenodo.24989955) · [abstract](ABSTRACTS.md#optimal-fields-for-signed-permutation-selmer-representations) |
| **A Second Leading-Term Comparison for a Symmetric Fifth Power** | At `u = 3/2`, a Fano cycle detected at 257 and a quadratic twist give a computer-assisted proof of central order two. Specialization and validated integration determine the height matrix independently of the L-value. With the stated graph measurements and truncated sums, the normalized leading coefficient agrees with `405/29³` to relative error below `9·10⁻¹⁰`. | One 89-adic Selmer direction forces a zero of the product. The twist identifies the vanishing factor. | [PDF](https://tavisrudd.github.io/sym5-fano-second-fibre/sym5_fano_second_fibre.pdf) · [repo](https://github.com/tavisrudd/sym5-fano-second-fibre) · [DOI](https://doi.org/10.5281/zenodo.24886283) · [first release 2026-12-06](https://doi.org/10.5281/zenodo.24886284) · [abstract](ABSTRACTS.md#a-second-leading-term-comparison-for-a-symmetric-fifth-power) |
| **A Symmetric Cube Leading-Term Comparison for the Buhler–Schoen–Top Cycles** | Draft. For `Sym³` of 39a4 at `t = 5/2`, under stated hypotheses on the heights and the `L`-value evaluation, `L″(2)/(2ΩR)` agrees with `1/638976` to about thirteen digits, and every other rational in the certified interval has denominator above `1.5×10¹³`. | Buhler–Schoen–Top's projected Ceresa cycles. | [PDF](https://tavisrudd.github.io/sym3-bst-comparison/sym3-bst-comparison.pdf) · [repo](https://github.com/tavisrudd/sym3-bst-comparison) · [DOI](https://doi.org/10.5281/zenodo.24886219) · [first release 2026-12-06](https://doi.org/10.5281/zenodo.24886220) · [abstract](ABSTRACTS.md#a-symmetric-cube-leading-term-comparison-for-the-buhlerschoentop-cycles) |
| **Uniform Line-Field Descent and Rank-Two Selmer Bases for Symmetric Cubes of Elliptic Curves** | Proves a uniform odd-`ℓ` line-field descent bound for `Sym^(ℓ-2) T_ℓ(E)(-(ℓ-3)/2)` in degree `ℓ²-1` under local hypotheses, and at `ℓ = 5` certifies unconditional mod-5 independence of the two Buhler–Schoen–Top cycles plus exact integral `ℤ₅`-Selmer bases of rank 2 and `III[5^∞] = 0` on `39a4` (`t=5/2`), `N=312` (`t=4/3`), and `N=2793` (`t=2`) under ERH for the Hilbert class fields and RH for `ζ(s)` (Grenié–Molteni bound `4(log|D_M|)²` plus PARI's analytic check, discharged modulo externally kernel-checked Lean 4 proofs of Dedekind-zeta ERH). | Line-field Kummer descent in degree 24; univariate degree-`(2p+2)` Frobenius-graph detector. | [PDF](https://tavisrudd.github.io/sym3-bst-selmer/sym3_bst_selmer.pdf) · [repo](https://github.com/tavisrudd/sym3-bst-selmer) · [DOI](https://doi.org/10.5281/zenodo.25368541) · [first release 2026-12-18](https://doi.org/10.5281/zenodo.25368542) · [abstract](ABSTRACTS.md#uniform-line-field-descent-and-rank-two-selmer-bases-for-symmetric-cubes-of-elliptic-curves) |
| **Forced Frobenius Ratios in Conjugate-Orthogonal Weil Representations** | A divisor test decides which Frobenius ratios can be excluded while avoiding any finite list of eigenvalues. One actual cycle gives the obstruction. | Irreducible conjugate-orthogonal Weil representations in even dimension over an unramified quadratic extension of a local field of odd residue characteristic. | [PDF](https://tavisrudd.github.io/frobenius-avoidance/frobenius_avoidance.pdf) · [repo](https://github.com/tavisrudd/frobenius-avoidance) · [DOI](https://doi.org/10.5281/zenodo.25196853) · [first release 2026-12-14](https://doi.org/10.5281/zenodo.25196854) · [abstract](ABSTRACTS.md#forced-frobenius-ratios-in-conjugate-orthogonal-weil-representations) |

---

## Feynman Integrals and Monodromy

How many derivatives does a sunset integral require? The first paper answers this for fixed positive masses. The next two ask what happens to the closed periods when the momentum travels around a loop, down to a test modulo 48 for five edges with distinct subset sums.

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **The Picard–Fuchs Order of the Two-Dimensional Sunset Pencil** | We prove the conjectured closed order d for distinct positive masses and determine it for all multiplicities. The uncut integral has homogeneous order d + 1 and order d with polynomial forcing. Nonlinear polynomial equations over the closed period field still require order d. | **Working notes.** Closed periods and the uncut integral in two dimensions, n ≥ 2 edges with unit propagator powers. | [PDF](https://tavisrudd.github.io/sunset-order/sunset-order.pdf) · [repo](https://github.com/tavisrudd/sunset-order) · [visual companion](https://tavisrudd.github.io/sunset-order/visual_proof/sunset-guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25128649) · [first release 2026-12-12](https://doi.org/10.5281/zenodo.25128650) · [abstract](ABSTRACTS.md#the-picardfuchs-order-of-the-two-dimensional-sunset-pencil) |
| **Integral Monodromy of the Two-Dimensional Sunset Pencil** | Momentum loops generate a group of finite index under explicit separation conditions. The complex Zariski closure is the full symplectic or orthogonal group for every positive mass list. | **Working notes.** Closed periods, n ≥ 3. The finite-index hypotheses allow some repeated masses and threshold collisions. | [PDF](https://tavisrudd.github.io/sunset-monodromy/sunset-monodromy.pdf) · [repo](https://github.com/tavisrudd/sunset-monodromy) · [visual companion](https://tavisrudd.github.io/sunset-monodromy/visual_proof/integral-guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25133022) · [first release 2026-12-12](https://doi.org/10.5281/zenodo.25133023) · [abstract](ABSTRACTS.md#integral-monodromy-of-the-two-dimensional-sunset-pencil) |
| **Congruence Images of the Fixed-Mass Sunset Group** | A finite test decides which integral symplectic transformations arise from momentum loops. For five edges the least modulus is 48. | **Working notes.** Companion. Odd n ≥ 3 and positive masses with distinct subset sums. | [PDF](https://tavisrudd.github.io/sunset-monodromy/sunset-congruence.pdf) · [repo](https://github.com/tavisrudd/sunset-monodromy) · [visual companion](https://tavisrudd.github.io/sunset-monodromy/visual_proof/level-guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25133022) · [first release 2026-12-12](https://doi.org/10.5281/zenodo.25133023) · [abstract](ABSTRACTS.md#congruence-images-of-the-fixed-mass-sunset-group) |

---

## Group Theory: Braids and Matrix Groups

Can a single braid realize a given matrix and come undone whichever designated strand we remove? On five strands, adding the last deletion test keeps the same congruence level but leaves only one coset in 32.

For groups generated by powers of symplectic transvections, knowing the level still leaves a membership question. The second paper gives an exact test by shortest paths in the graph of pairings.

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **Symplectic Images of Strand-Deletion Subgroups of Braid Groups** | Membership uses at most three bits per entry. Selecting the labels is NP-complete, and every circuit image in the reduction needs quadratic word length. | Integral Burau representation at −1 on at least five strands. Separate classification on four strands. | [PDF](https://tavisrudd.github.io/strand-deletion-images/strand_deletion_images.pdf) · [repo](https://github.com/tavisrudd/strand-deletion-images) · [visual guide](https://tavisrudd.github.io/strand-deletion-images/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25222179) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25222180) · [abstract](ABSTRACTS.md#symplectic-images-of-strand-deletion-subgroups-of-braid-groups) |
| **Closed Groups Generated by Powers of Symplectic Transvections** | Shortest paths decide membership for a basis. A binary test counts dependent lists at two, where even identical additive lattices can give different orders. | Unimodular symplectic lattice over the p-adic integers. Every exponent is divisible by p. | [PDF](https://tavisrudd.github.io/transvection-paths/main.pdf) · [repo](https://github.com/tavisrudd/transvection-paths) · [visual guide](https://tavisrudd.github.io/transvection-paths/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25219893) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25219894) · [abstract](ABSTRACTS.md#closed-groups-generated-by-powers-of-symplectic-transvections) |

<!-- guests:start -->

**Also in this field**

- [Optimal Fields for Signed-Permutation Selmer Representations](ABSTRACTS.md#optimal-fields-for-signed-permutation-selmer-representations) · Home field: [Arithmetic Geometry: Cycles, Selmer Groups, and L-Functions](#arithmetic-geometry-cycles-selmer-groups-and-l-functions)
- [Integral Monodromy of the Two-Dimensional Sunset Pencil](ABSTRACTS.md#integral-monodromy-of-the-two-dimensional-sunset-pencil) · Home field: [Feynman Integrals and Monodromy](#feynman-integrals-and-monodromy)
- [Congruence Images of the Fixed-Mass Sunset Group](ABSTRACTS.md#congruence-images-of-the-fixed-mass-sunset-group) · Home field: [Feynman Integrals and Monodromy](#feynman-integrals-and-monodromy)

<!-- guests:end -->

---

## Random Walks and Exact Moments

Take steps of prescribed positive lengths in independent uniform directions. How far from the origin will you land? Scale the lengths to sum to one. The moments of the squared distance then measure how often two batches of draws agree on every count. One paper computes the moments directly. The other asks how short a recurrence for them can be. Signed sums of lengths play the role of signed sums of masses in the [sunset integral](#feynman-integrals-and-monodromy).

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **Fast Exact Moments and Gradients for Random Phasors** | The first M agreement probabilities for two batches of draws and the conditional mean counts at size M take $\widetilde{O}((n+M)M\log(2B))$ bit operations. The first n probabilities and B recover the squared lengths with multiplicity. | Independent draws from n categories with probabilities proportional to positive integer lengths of sum B. The inverse assumes exact data. | [PDF](https://tavisrudd.github.io/phasor-moments/main.pdf) · [repo](https://github.com/tavisrudd/phasor-moments) · [visual guide](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf) · [DOI](https://doi.org/10.5281/zenodo.25156719) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25156720) · [abstract](ABSTRACTS.md#fast-exact-moments-and-gradients-for-random-phasors) |
| **Minimum Recurrence Width for the Moments of a Planar Walk with Prescribed Step Lengths** | Group steps of equal length and count the choices of how many to reverse in each group that leave a positive signed sum. This count gives the minimum width. The minimum number of terms is one more. | Moments of squared displacement for any positive step lengths and independent uniform directions. Coefficients are polynomials in the moment index. | [PDF](https://tavisrudd.github.io/phasor-recurrences/main.pdf) · [repo](https://github.com/tavisrudd/phasor-recurrences) · [visual guide](https://tavisrudd.github.io/phasor-recurrences/visual_proof/phasor-width.pdf) · [DOI](https://doi.org/10.5281/zenodo.25156682) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25156683) · [abstract](ABSTRACTS.md#minimum-recurrence-width-for-the-moments-of-a-planar-walk-with-prescribed-step-lengths) |
| **Sharp Radial Moment Counts for Planar Random Walks with Unknown Gaussian Noise** | The first n + 3 squared-distance moments identify the squared lengths and noise eigenvalues for two through seven steps. One fewer leaves two regular fits on an open set. | Independent uniform directions and independent centered Gaussian noise of unknown covariance. Zeros and repetitions allowed. | [PDF](https://tavisrudd.github.io/radial-moment-inversion/main.pdf) · [repo](https://github.com/tavisrudd/radial-moment-inversion) · [visual guide](https://tavisrudd.github.io/radial-moment-inversion/visual_proof/radial.pdf) · [DOI](https://doi.org/10.5281/zenodo.25167016) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25167017) · [abstract](ABSTRACTS.md#sharp-radial-moment-counts-for-planar-random-walks-with-unknown-gaussian-noise) |
| **Single-Observation Algebraic Reconstruction of Random Walks and Its Finite-Precision Limits** | One exact radial characteristic-function evaluation at any nonzero real algebraic frequency identifies algebraic step lengths and isotropic noise in every dimension d ≥ 2, and arbitrary finite planar mixtures outside iR. | Positive algebraic step lengths; anisotropic planar Gaussian noise for t outside iR; sharp collisions at t = i, in d = 3 mixtures, and across even dimensions. | [PDF](https://tavisrudd.github.io/algebraic-walk-reconstruction/main.pdf) · [repo](https://github.com/tavisrudd/algebraic-walk-reconstruction) · [DOI](https://doi.org/10.5281/zenodo.25545952) · [first release 2026-12-22](https://doi.org/10.5281/zenodo.25545953) · [abstract](ABSTRACTS.md#single-observation-algebraic-reconstruction-of-random-walks-and-its-finite-precision-limits) |
| **One Arc Count Probability Determines a Classical Weyl Law** | One exact count probability identifies the joint law of the unordered folded angles. Sampling both extremes can require more draws than any polynomial in n. | Independent classical blocks with n angles. Any count at radius pπ/q for integers 0 < p < q and prime q > 2n(n+1)+1. | [PDF](https://tavisrudd.github.io/weyl-arc-probability/main.pdf) · [repo](https://github.com/tavisrudd/weyl-arc-probability) · [DOI](https://doi.org/10.5281/zenodo.25768143) · [first release 2026-12-29](https://doi.org/10.5281/zenodo.25768144) · [abstract](ABSTRACTS.md#one-arc-count-probability-determines-a-classical-weyl-law) |
| **Recovering a Classical Weyl Law from One Bit per Sample** | One bit per sample recovers the folded law in order n⁶ samples, matching full counts. Independent uniform thresholds cost a further factor √n. | Independent classical Weyl blocks with n angles, fixed error probability 1/4. Thresholds may depend on the radius and earlier answers. | [PDF](https://tavisrudd.github.io/weyl-threshold-sampling/main.pdf) · [repo](https://github.com/tavisrudd/weyl-threshold-sampling) · [DOI](https://doi.org/10.5281/zenodo.25770433) · [first release 2026-12-29](https://doi.org/10.5281/zenodo.25770434) · [abstract](ABSTRACTS.md#recovering-a-classical-weyl-law-from-one-bit-per-sample) |

---

## Combinatorics: Graphs, Matrices, and Enumeration

Which points can we forget if a query must still give the right answer after $k$ edits? Counting the possible sets of points that can affect an answer tells us how many bits a summary needs. A second question asks how many lists of competing jobs reveal a hidden grid of feasible budgets. For a graph on the circle, how many points recover its Lovász number to a given accuracy?

### Highlights

- **Order six is the unique nontrivial cut-rigid symmetric conference order.** For symmetric conference matrices, balanced cross-block Gram spectra `spec(RRᵀ/q)` are cut-independent only at `n = 2, 6`; in the Hermitian order-six setting, triangle holonomy parametrizes the degree-three Pareto frontier with quantitative stability. ([Cut Spectra](https://tavisrudd.github.io/conference-cut-spectra/conference_cut_spectra.pdf))

### Catalogue

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **Polynomial Tests for Albanese Solutions of Regular Matroids** | Testing through degree $p$ recovers exactly the attainable color totals. The cycle matroid of $K_{3,2p-1}$ is an excluded minor even though its diagram class vanishes. | Matrices over prime fields for the degree bound. Regular matroids and odd primes for the excluded minors. | [PDF](https://tavisrudd.github.io/matroid-albanese-lifting/matroid_albanese_lifting.pdf) · [repo](https://github.com/tavisrudd/matroid-albanese-lifting) · [DOI](https://doi.org/10.5281/zenodo.25503349) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25503350) · [abstract](ABSTRACTS.md#polynomial-tests-for-albanese-solutions-of-regular-matroids) |
| **Exact Profiles of Greedy Bases under Shared Failures** | Independent sets characterize the attainable counts by type across failures. On a three-color graph with one failure, three scans evaluate an order, but choosing the best order is NP-hard. | Rational vector types with shared labels and one common order. The profile formula requires each capacity to cover the palette size minus the failure budget. | [PDF](https://tavisrudd.github.io/shared-failure-bases/main.pdf) · [repo](https://github.com/tavisrudd/shared-failure-bases) · [DOI](https://doi.org/10.5281/zenodo.25474850) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25474851) · [abstract](ABSTRACTS.md#exact-profiles-of-greedy-bases-under-shared-failures) |
| **Counting Grid Sets with Few Predecessors** | The natural logarithm of the number of grid sets in which each point lies above at most $k$ others is asymptotic to $\pi\sqrt{mnk/3}$. | Componentwise order on an $m\times n$ grid as $k\to\infty$ with $k=o(mn)$ and the ratio of the sides $o(k)$. | [PDF](https://tavisrudd.github.io/edit-robust-summaries/main.pdf) · [repo](https://github.com/tavisrudd/edit-robust-summaries) · [DOI](https://doi.org/10.5281/zenodo.25258225) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25258226) · [visual guide](https://tavisrudd.github.io/edit-robust-summaries/visual_proof/grid-guide.pdf) · [abstract](ABSTRACTS.md#counting-grid-sets-with-few-predecessors) |
| **When Adaptation Saves Lists in Two-Resource Allocation** | Four adaptive lists suffice where fixed designs need at least $n/4$. | Two capacities of $n^2$ each, integer $n\ge 2$, rewards $1+j/n$ for integers $j\ge 0$, and exact optimal values after each append. | [PDF](https://tavisrudd.github.io/ordered-allocation-tests/main.pdf) · [repo](https://github.com/tavisrudd/ordered-allocation-tests) · [DOI](https://doi.org/10.5281/zenodo.25262602) · [first release 2026-12-16](https://doi.org/10.5281/zenodo.25262603) · [visual guide](https://tavisrudd.github.io/ordered-allocation-tests/visual_proof/walk.pdf) · [abstract](ABSTRACTS.md#when-adaptation-saves-lists-in-two-resource-allocation) |
| **Rational Cusps of Lovász Theta for Powers of Cycles** | At each reduced ratio $a/c>2$, the left and right powers are $1-2/a$ and $1+2/a$. The optimal closed-circle sample improves every $a$ points eventually. | Strict cyclic distance below $b$ on a cycle of length $p$ at ratio $p/b$. | [PDF](https://tavisrudd.github.io/cycle-power-cusps/main.pdf) · [repo](https://github.com/tavisrudd/cycle-power-cusps) · [visual guide](https://tavisrudd.github.io/cycle-power-cusps/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25221680) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25221681) · [abstract](ABSTRACTS.md#rational-cusps-of-lovász-theta-for-powers-of-cycles) |
| **Arithmetic Renormalization of Lovász Theta: Sudler Products, Multiplicative Wilton Theory, and Modular Reciprocity** | Uniform $O(a/p^2)$ Farey transfer and single-Sudler reciprocity; multiplicative Wilton and complex Brjuno decomposition with globally continuous residual $C$; continuous $\mathrm{PGL}_2(\mathbb{Z})$ defects for $Q_*$; complete differentiability classification, bi-absolute continuity with sharp Sobolev thresholds $m_\pm(I)/2$, atomic Sudler staircase $h_{\log R}=3/\mu$, and Turing degrees $\le\mathbf{0}'$. | Continuous extension $T:[2,\infty)\to[2,\infty)$ of $\vartheta(C_a^{c-1})$ across all rationals and irrationals $>2$. | [PDF](https://tavisrudd.github.io/lovasz-theta-renormalization/main.pdf) · [repo](https://github.com/tavisrudd/lovasz-theta-renormalization) · [DOI](https://doi.org/10.5281/zenodo.25539194) · [first release 2026-12-22](https://doi.org/10.5281/zenodo.25539195) · [abstract](ABSTRACTS.md#arithmetic-renormalization-of-lovász-theta-sudler-products-multiplicative-wilton-theory-and-modular-reciprocity) |
| **Combinatorial Rigidity of Forgetful-Map Graphs on M₀,ₙ(F)** | Every isomorphism `Gₙ(F) → Gₙ(F′)` forces `F ≅ F′` and is uniquely induced by `Sₙ × Iso(F,F′)`, so `Aut(Gₙ(F)) ≅ Sₙ × Aut(F)`; sharp clique bound `\|C\| ≤ 10` at `n = 5`; deterministic `O(\|V\| + \|E\|·n²)` finite-field recognizer for `n ≥ 7` with `q ≥ n + 1` and for `n = 6` with `q ≥ 10`. | `n ≥ 7` with `\|F\| ≥ n`, `n = 6` with `\|F\| ≥ 10`, `n = 5` with `\|F\| ≥ 14`, plus computed small fields. | [PDF](https://tavisrudd.github.io/m0n-forgetful-rigidity/m0n_forgetful_rigidity.pdf) · [repo](https://github.com/tavisrudd/m0n-forgetful-rigidity) · [DOI](https://doi.org/10.5281/zenodo.24607948) · [first release 2026-11-27](https://doi.org/10.5281/zenodo.24607949) · [abstract](ABSTRACTS.md#combinatorial-rigidity-of-forgetful-map-graphs-on-m₀ₙf) |
| **Balanced Cuts of Conference Matrices: Squared-Spectrum Rigidity and Hermitian Holonomy** | Order 6 is the unique nontrivial cut-constant symmetric conference order (`{1/5, 4/5, 4/5}`); Hermitian triangle holonomy gives exact Pareto frontier and Frobenius stability. | Every symmetric conference matrix and balanced half; Hermitian order 6. | [PDF](https://tavisrudd.github.io/conference-cut-spectra/conference_cut_spectra.pdf) · [repo](https://github.com/tavisrudd/conference-cut-spectra) · [DOI](https://doi.org/10.5281/zenodo.21766747) · [first release 2026-08-03](https://doi.org/10.5281/zenodo.21766748) · [abstract](ABSTRACTS.md#balanced-cuts-of-conference-matrices-squared-spectrum-rigidity-and-hermitian-holonomy) |
| **Robust Recovery of Sign Matrices from Balanced Fourth Traces** | Seven perfect matchings yield a quadratic list of distinct half-size queries tolerating a fixed fraction of arbitrary errors. The exact clean cost is $n(n-3)/2$ bits. | $n=2d$ with $d\ge 5$ and $d\equiv 1\pmod{4}$. One bit per rounded trace. Recovery up to switching and global reversal. | [PDF](https://tavisrudd.github.io/balanced-trace-decoding/main.pdf) · [repo](https://github.com/tavisrudd/balanced-trace-decoding) · [visual guide](https://tavisrudd.github.io/balanced-trace-decoding/visual_proof/matchings.pdf) · [DOI](https://doi.org/10.5281/zenodo.25167389) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25167390) · [abstract](ABSTRACTS.md#robust-recovery-of-sign-matrices-from-balanced-fourth-traces) |

<!-- guests:start -->

**Also in this field**

- [The Clebsch Cubic: Hitchin's Icosahedral Double Cover and Conference-Matrix Rigidity](ABSTRACTS.md#the-clebsch-cubic-hitchins-icosahedral-double-cover-and-conference-matrix-rigidity) · Home field: [Algebraic Geometry and Hodge Theory](#algebraic-geometry-and-hodge-theory)
- [Recognizing Symplectic Graphs from Affine Designs](ABSTRACTS.md#recognizing-symplectic-graphs-from-affine-designs) · Home field: [Finite Geometry, Arcs, and Reed–Solomon Codes](#finite-geometry-arcs-and-reedsolomon-codes)
- [Reconstructing Projective Frames from Their Continuation Graphs](ABSTRACTS.md#reconstructing-projective-frames-from-their-continuation-graphs) · Home field: [Finite Geometry, Arcs, and Reed–Solomon Codes](#finite-geometry-arcs-and-reedsolomon-codes)

<!-- guests:end -->

---

## Approximation and Simulation

How much information must survive to reproduce a distribution or an answer? One problem restricts the records a cache can keep. Another loses the parameter. A third limits what the output may reveal about the input.

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **Sharp Support Bounds for Offline and Streaming Softmax Attention** | Keeping original key–value pairs eligible through an unknown ending costs one more block of moments than fitting a completed input. Tying values to keys removes the leading gap. | Uniform error on a query ball, fixed dimensions, positive masses and irreversible deletion. | [PDF](https://tavisrudd.github.io/attention-subset-cost/main.pdf) · [repo](https://github.com/tavisrudd/attention-subset-cost) · [visual guide](https://tavisrudd.github.io/attention-subset-cost/visual_proof/support.pdf) · [DOI](https://doi.org/10.5281/zenodo.25166984) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25166985) · [abstract](ABSTRACTS.md#sharp-support-bounds-for-offline-and-streaming-softmax-attention) |
| **Sharp State Complexity of Editable Softmax Attention** | Above the capacity threshold, the leading bit costs of counts and precision add. For scalar keys the leading cost is determined at every capacity. | Deterministic streaming with bounded inputs, fixed dimensions, uniform additive error and the original pair supplied at deletion. | [PDF](https://tavisrudd.github.io/editable-softmax-attention/main.pdf) · [repo](https://github.com/tavisrudd/editable-softmax-attention) · [visual guide](https://tavisrudd.github.io/editable-softmax-attention/visual_proof/editable-guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25467633) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25467634) · [abstract](ABSTRACTS.md#sharp-state-complexity-of-editable-softmax-attention) |
| **The Information Revealed by Future Attention Queries** | Old values cancel from a paired probe but still affect how accurately it can recover the total weight. | Deterministic recovery from bounded appends to fresh copies under adversarial errors measured by a product of conjugate norms. | [PDF](https://tavisrudd.github.io/attention-observability/main.pdf) · [repo](https://github.com/tavisrudd/attention-observability) · [DOI](https://doi.org/10.5281/zenodo.25503335) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25503336) · [abstract](ABSTRACTS.md#the-information-revealed-by-future-attention-queries) |
| **Detecting Rare Overlap with Paired Maximum Registers** | Weighting ties by their values detects rare overlap with the optimal worst-case number of bucket pairs. | Paired maximum registers with a common mark law chosen before the load is known. Poisson counts or equal fixed set sizes. | [PDF](https://tavisrudd.github.io/rare-overlap-sketches/main.pdf) · [repo](https://github.com/tavisrudd/rare-overlap-sketches) · [DOI](https://doi.org/10.5281/zenodo.25499222) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25499223) · [abstract](ABSTRACTS.md#detecting-rare-overlap-with-paired-maximum-registers) |
| **How Many Labels Keep EM Fast When Follow-Up Fails?** | A finite test identifies a worst failure and gives the optimal exponent of expected labeling cost for a target local EM rate. | Population EM in finite exponential families with power-law record weights and whole-channel failures. | [PDF](https://tavisrudd.github.io/tropical-missing-information/main.pdf) · [repo](https://github.com/tavisrudd/tropical-missing-information) · [DOI](https://doi.org/10.5281/zenodo.25473335) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25473336) · [abstract](ABSTRACTS.md#how-many-labels-keep-em-fast-when-follow-up-fails) |
| **Sharp Thresholds for Positive Quadrature on the Circle After Random Sampling and Adversarial Erasures** | The spacing threshold also suffices for exact integration with comparable weights on every survivor. | Independent uniform nodes, trigonometric polynomials and adversarial erasures at fixed fractional slack. | [PDF](https://tavisrudd.github.io/random-circle-quadrature/main.pdf) · [repo](https://github.com/tavisrudd/random-circle-quadrature) · [DOI](https://doi.org/10.5281/zenodo.25503343) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25503344) · [abstract](ABSTRACTS.md#sharp-thresholds-for-positive-quadrature-on-the-circle-after-random-sampling-and-adversarial-erasures) |
| **Minimax Reconstruction of Ordered Families in Total Variation** | A path of settings certifies the smallest worst-case error of a common distribution. For binomial laws a count partition yields an attaining reconstruction. | Finite outcome space with each probability rising then falling along the parameter. | [PDF](https://tavisrudd.github.io/ordered-reconstruction/main.pdf) · [repo](https://github.com/tavisrudd/ordered-reconstruction) · [visual guide](https://tavisrudd.github.io/ordered-reconstruction/visual_proof/ordered.pdf) · [DOI](https://doi.org/10.5281/zenodo.25166997) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25166998) · [abstract](ABSTRACTS.md#minimax-reconstruction-of-ordered-families-in-total-variation) |
| **Private Simulation of Product Laws from a Known Law or an Observed Sample** | The additive privacy cost of learning a law from a sample decreases with the sample-to-release ratio. The optimal local density fills a ball at ratio one and infinitely many shells above one. | Whole-input privacy and fixed joint error on a fixed alphabet, in the proportional limit. | [PDF](https://tavisrudd.github.io/private-multisampling/main.pdf) · [repo](https://github.com/tavisrudd/private-multisampling) · [visual guide](https://tavisrudd.github.io/private-multisampling/visual_proof/simulation.pdf) · [DOI](https://doi.org/10.5281/zenodo.25167005) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25167006) · [abstract](ABSTRACTS.md#private-simulation-of-product-laws-from-a-known-law-or-an-observed-sample) |
| **The Price of Adaptivity in Recovering Multivariate Laplace Transforms** | In the plane, two batches reduce the query cost from order (log R)² to $(\log R)^{2/3}$. Fully adaptive recovery costs order log log R. | Finite laws on [0,R]ᵈ with transform at least 2/5 on the unit simplex. Fixed dimension and sufficiently small fixed relative error. | [PDF](https://tavisrudd.github.io/adaptive-laplace-recovery/main.pdf) · [repo](https://github.com/tavisrudd/adaptive-laplace-recovery) · [DOI](https://doi.org/10.5281/zenodo.25817609) · [first release 2026-12-31](https://doi.org/10.5281/zenodo.25817610) · [abstract](ABSTRACTS.md#the-price-of-adaptivity-in-recovering-multivariate-laplace-transforms) |

---

## Exact Sampling Distributions

For independent draws from one normal distribution, a system of differential equations recovers the full skewness density. At five and six observations its value at zero can also be read from a K3 surface. Give more weight to samples with large skewness and a second peak appears. Graph counts detect it even while it is exponentially rare. A different question arises when the measurements have unequal precisions. The even moments of weighted skewness recover those relative precisions. The [sunset papers](#feynman-integrals-and-monodromy) use related methods to study differential order and monodromy.

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **Reconstructing the Distribution of Sample Skewness at Fixed Sample Size** | A system of n − 2 equations reconstructs the density. The least linear and polynomial differential orders agree for even n and differ by one for odd n. The integral monodromy groups at six and seven are thin. At six, K3 periods explain the congruence defects at 2 and 5. At seven, the congruence closure has index 480 and exact level 30. In determinant-one monodromy, matrix residues and odd-order quotients are independent. The congruence closure contains an involution invisible in every odd-order quotient. | **Working notes.** Signed sample skewness for n ≥ 3 independent draws from one nondegenerate normal distribution. Both central moments use divisor n. | [PDF](https://tavisrudd.github.io/skewness-distribution/main.pdf) · [repo](https://github.com/tavisrudd/skewness-distribution) · [DOI](https://doi.org/10.5281/zenodo.25112671) · [first release 2026-12-12](https://doi.org/10.5281/zenodo.25112672) · [abstract](ABSTRACTS.md#reconstructing-the-distribution-of-sample-skewness-at-fixed-sample-size) |
| **A K3 Period for Sample Skewness with Five Observations** | A quotient of Gamma products gives the density of unadjusted sample skewness at zero. A denominator bound and a rational enclosure fix the scale of the K3 period. | Five independent observations from the same nondegenerate normal law. | [PDF](https://tavisrudd.github.io/skewness-k3-five/main.pdf) · [repo](https://github.com/tavisrudd/skewness-k3-five) · [visual guide](https://tavisrudd.github.io/skewness-k3-five/visual_proof/five.pdf) · [DOI](https://doi.org/10.5281/zenodo.25156731) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25156732) · [abstract](ABSTRACTS.md#a-k3-period-for-sample-skewness-with-five-observations) |
| **A K3 Period for the Density of Sample Skewness at Zero** | The central density of unadjusted sample skewness is a fourth root of a Gamma product divided by √640. Five linking numbers enter the normalization of a K3 period. | Six independent draws from one nondegenerate normal distribution. The density has one-sided slopes ±5/12 at zero. | [PDF](https://tavisrudd.github.io/skewness-k3/main.pdf) · [repo](https://github.com/tavisrudd/skewness-k3) · [DOI](https://doi.org/10.5281/zenodo.25111166) · [first release 2026-12-12](https://doi.org/10.5281/zenodo.25111167) · [abstract](ABSTRACTS.md#a-k3-period-for-the-density-of-sample-skewness-at-zero) |
| **Recovering Rare Peaks of Sample Skewness from Graph Moments** | Two graph probabilities recover the masses of both peaks of moment-biased sample skewness with exponentially small relative error, even when one peak is exponentially rare. | Independent normal observations near the transition in $m/\sqrt n$. The explicit saddle formula has relative error $O(m^{-1/2})$ on each side. | [Repository](https://github.com/tavisrudd/skewness-peaks) · [PDF](https://tavisrudd.github.io/skewness-peaks/main.pdf) · [Visual guide](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25141297) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25141298) · [abstract](ABSTRACTS.md#recovering-rare-peaks-of-sample-skewness-from-graph-moments) |
| **Survival of Singularities in Weighted Sample Skewness** | Every critical value gives a density singularity, even when the first several contributions cancel. The first n − 1 nonconstant even moments recover all n normalized weights with multiplicity. | Weighted skewness for n ≥ 3 independent Gaussian measurements with a common mean and known positive relative precisions. | [PDF](https://tavisrudd.github.io/weighted-sphere-moments/main.pdf) · [repo](https://github.com/tavisrudd/weighted-sphere-moments) · [visual guide](https://tavisrudd.github.io/weighted-sphere-moments/visual_proof/survival.pdf) · [DOI](https://doi.org/10.5281/zenodo.25156703) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25156704) · [abstract](ABSTRACTS.md#survival-of-singularities-in-weighted-sample-skewness) |
| **Samples with Three Values and the Joint Law of Skewness and Kurtosis** | The joint density fails to be smooth exactly on the curves of samples with three distinct values and their endpoints. The rank of its differential system is explicit, and is n − 2 choose 2 for readings that repel with a generic exponent. | n ≥ 5 independent normal readings. The Jarque–Bera equation of order four is for n = 4. The arithmetic monodromy group is for n = 6, with computer assistance. | [PDF](https://tavisrudd.github.io/skewness-kurtosis-law/main.pdf) · [repo](https://github.com/tavisrudd/skewness-kurtosis-law) · [DOI](https://doi.org/10.5281/zenodo.25554937) · [first release 2026-12-23](https://doi.org/10.5281/zenodo.25554938) · [abstract](ABSTRACTS.md#samples-with-three-values-and-the-joint-law-of-skewness-and-kurtosis) |
| **Sample Kurtosis, a Calabi–Yau Family, and Thin Monodromy** | For six readings the monodromy group of the exact density is thin, and the density is a period of Calabi–Yau threefolds. For seven readings, and for every even number from eight on that is not a multiple of three, the group has finite index. | Independent normal readings. For seven readings the result is on the quotient by the invariant solutions, with computer assistance. | [PDF](https://tavisrudd.github.io/kurtosis-monodromy/main.pdf) · [repo](https://github.com/tavisrudd/kurtosis-monodromy) · [DOI](https://doi.org/10.5281/zenodo.25821550) · [first release 2026-12-31](https://doi.org/10.5281/zenodo.25821551) · [abstract](ABSTRACTS.md#sample-kurtosis-a-calabiyau-family-and-thin-monodromy) |
| **Period Defects, Minimal Integration Dimension, and Moment Non-Vanishing for Exact Sampling Distributions** | For seven observations, neither the central skewness density f₇(0) nor πf₇(0) is a period, while π³f₇(0) is a period that needs at least three variables. For independent Gamma variables whose shapes have weight zero, the moments of a nonzero polynomial cannot all vanish. | The non-period statements use a theorem on degrees of periods proved in Lean and imported here. The Gamma result covers rational shapes with an explicit weight equal to zero, for example fractional parts of sum less than one. | [PDF](https://tavisrudd.github.io/sampling-period-defects/main.pdf) · [repo](https://github.com/tavisrudd/sampling-period-defects) · [DOI](https://doi.org/10.5281/zenodo.25557630) · [first release 2026-12-23](https://doi.org/10.5281/zenodo.25557631) · [abstract](ABSTRACTS.md#period-defects-minimal-integration-dimension-and-moment-non-vanishing-for-exact-sampling-distributions) |
| **Working Notes in Mathematics and Statistics** | **Working notes.** Self-contained chapters in statistics and information theory. | Each theorem states its own hypotheses. Conditional and imported statements are marked. | [PDF](https://tavisrudd.github.io/init-working-notes/statistics-and-information.pdf) (Part A) · [Part B](https://tavisrudd.github.io/init-working-notes/probability-geometry-and-computation.pdf) · [Part C](https://tavisrudd.github.io/init-working-notes/voting-ranking-and-games.pdf) · [Part D](https://tavisrudd.github.io/init-working-notes/positivity-and-hidden-structure.pdf) · [Part E](https://tavisrudd.github.io/init-working-notes/categories-and-discrete-structures.pdf) · [Part F](https://tavisrudd.github.io/init-working-notes/harmonic-analysis-and-interpolation.pdf) · [Part G](https://tavisrudd.github.io/init-working-notes/arithmetic-geometry-and-representation-theory.pdf) · [Part H](https://tavisrudd.github.io/init-working-notes/observation-inference-and-dynamics.pdf) · [Part I](https://tavisrudd.github.io/init-working-notes/periods-and-algebraic-geometry.pdf) · [Part Z1](https://tavisrudd.github.io/init-working-notes/preprints/price-of-global-positivity.pdf) · [Part Z2](https://tavisrudd.github.io/init-working-notes/preprints/distinguishable-temperatures.pdf) · [Part Z3](https://tavisrudd.github.io/init-working-notes/preprints/zeros-and-decay.pdf) · [Part Z4](https://tavisrudd.github.io/init-working-notes/preprints/statistical-price-of-independence.pdf) · [Part Z5](https://tavisrudd.github.io/init-working-notes/preprints/observers-arrow-of-time.pdf) · [Part Z6](https://tavisrudd.github.io/init-working-notes/preprints/non-adaptive-gradient-descent-synthesis.pdf) · [repo](https://github.com/tavisrudd/init-working-notes) · [DOI](https://doi.org/10.5281/zenodo.25574602) · [first release 2026-12-23](https://doi.org/10.5281/zenodo.25574603) · [abstract](ABSTRACTS.md#working-notes-in-mathematics-and-statistics) |

---

## Dynamical Systems and Networks

### Highlights

- **Why does noise pick out six states when all thirty connecting arcs have the same energy?** At each junction the energy grows only quartically in four directions. The extra room near a junction draws the stationary mass there as the noise weakens. Start in equilibrium or in equilibrium conditioned on one valley. On the timescale `ε^{−3/2}`, the finite-dimensional distributions converge to those of a six-state Markov chain with arc conductance `√30·π⁴/96`. Switching takes polynomial time even though there is no energy barrier. ([PDF](https://tavisrudd.github.io/conference-noise-metastability/main.pdf) · [repo](https://github.com/tavisrudd/conference-noise-metastability) · [DOI](https://doi.org/10.5281/zenodo.24986561) · [first release 2026-12-08](https://doi.org/10.5281/zenodo.24986562))

### Catalogue

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **Noise Chooses Six States: Barrierless Switching of Ten Kuramoto Oscillators** | Weak noise selects six binary states. On the timescale `ε^{−3/2}`, finite-dimensional distributions converge to those of a six-state Markov chain with arc conductance `√30·π⁴/96`. | Ten identical conference-coupled oscillators (`C² = 9I`), with any fixed smooth perturbation `εV`. Start from the stationary law or that law conditioned on one valley. Six oscillators relax at Arrhenius rates. | [PDF](https://tavisrudd.github.io/conference-noise-metastability/main.pdf) · [repo](https://github.com/tavisrudd/conference-noise-metastability) · [DOI](https://doi.org/10.5281/zenodo.24986561) · [first release 2026-12-08](https://doi.org/10.5281/zenodo.24986562) · [abstract](ABSTRACTS.md#noise-chooses-six-states-barrierless-switching-of-ten-kuramoto-oscillators) |
| **The Energy Barrier to Synchrony in a Split Square of Kuramoto Oscillators** | The least energy rise for reaching synchrony agrees to leading order with the cost of escape to lower energy. | O’Keeffe’s weighted seven-cluster branch with its path correction. The barrier has order s⁶(s + t)² as s > 0 and t ≥ 0 tend to zero. | [PDF](https://tavisrudd.github.io/kuramoto-split-square-barrier/main.pdf) · [repo](https://github.com/tavisrudd/kuramoto-split-square-barrier) · [DOI](https://doi.org/10.5281/zenodo.25317096) · [first release 2026-12-17](https://doi.org/10.5281/zenodo.25317097) · [abstract](ABSTRACTS.md#the-energy-barrier-to-synchrony-in-a-split-square-of-kuramoto-oscillators) |
| **Almost Every Symmetric Start Reaches Structural Balance** | In the pure-influence model, almost every symmetric group ends in at most two camps with all ties of equal size in the limit. This is the symmetric case of a conjecture of Cisneros-Velarde, Friedkin, Proskurnikov and Bullo. | Symmetric appraisals among `n ≥ 3` individuals, each pair connected and no self-appraisal. Every unbalanced equilibrium has an unstable direction. The asymmetric case is open. | [PDF](https://tavisrudd.github.io/structural-balance-almost-every-start/main.pdf) · [repo](https://github.com/tavisrudd/structural-balance-almost-every-start) · [DOI](https://doi.org/10.5281/zenodo.25402666) · [first release 2026-12-19](https://doi.org/10.5281/zenodo.25402667) · [abstract](ABSTRACTS.md#almost-every-symmetric-start-reaches-structural-balance) |
| **Reversible Obstructions and Transverse Stability in Asymmetric Pure-Influence Balance** | Balanced manifolds are locally exponentially attracting for all `n ≥ 3`, yet split-signature reversibility creates positive-measure non-balancing regimes at `n = 3` (integrable single-edge trapping) and `n = 4` (reversible KAM 3-tori, for all even powers `off(X²ᵏ)`), plus order-2/3 transverse normal-form vanishing around block-skew equilibria for all even `n = 2m ≥ 4`. | Asymmetric appraisals on zero-diagonal real `n × n` matrices (`Ẋ = off(X²)`). Refutes Conjecture 1(i) of Cisneros-Velarde et al. at `n = 3, 4`; generic convergence for `n ≥ 5` remains open. | [PDF](https://tavisrudd.github.io/asymmetric-pure-influence-balance/main.pdf) · [repo](https://github.com/tavisrudd/asymmetric-pure-influence-balance) · [DOI](https://doi.org/10.5281/zenodo.25510250) · [first release 2026-12-22](https://doi.org/10.5281/zenodo.25510251) · [abstract](ABSTRACTS.md#reversible-obstructions-and-transverse-stability-in-asymmetric-pure-influence-balance) |
| **Symmetry-Protected Selection and Instability of Irreducible-Representation Kernels in Convex Balance Flows** | Every real `G`-irrep projection `Z_W` is an equilibrium; unrestricted `k ≥ 2` irreps always have `≥ k(k−1)/2` unstable directions (exact connected and disconnected index), whereas inside `S^G` every start with a single-irrep top eigenspace converges exponentially to `Z_{W*}` (for arbitrary multiplicities `m ≥ 1`, landing on `P^{m−1}(D)`). Exact closed-form cosine-ring thresholds for all `n ≥ 5`. | Normalized hollow strictly convex gradient flows `Z' = off(φ(Z)) − λZ` on `Sym₀(n)` with transitive finite group `G`. Covers one-step Hebbian, leaky linear, and Gaussian entropy ascent. | [PDF](https://tavisrudd.github.io/irrep-selection-convex-balance/main.pdf) · [repo](https://github.com/tavisrudd/irrep-selection-convex-balance) · [DOI](https://doi.org/10.5281/zenodo.25511806) · [first release 2026-12-22](https://doi.org/10.5281/zenodo.25511807) · [abstract](ABSTRACTS.md#symmetry-protected-selection-and-instability-of-irreducible-representation-kernels-in-convex-balance-flows) |
| **Stochastic Collapse into Social Isolates in Structural Balance Dynamics** | Independent multiplicative triad noise with Itô spherical projection turns single-triangle isolate states `Z_△ = E Z_{1₃} E ⊕ 0_{n−3}` into strict local stochastic attractors (`Λ_N ≤ C₀ − (7/384)σ² → −∞`), reversing deterministic stability; discrete Bernoulli-masked tangent Euler collapses 100% of random starts whereas projective normalization yields 0% collapse. | Unit Frobenius sphere `S_n ⊂ Sym₀(n)` (`n ≥ 4`), Itô vs. Stratonovich triad noise, Bernoulli-masked Euler, and incomplete graphs. | [PDF](https://tavisrudd.github.io/stochastic-collapse-social-balance/main.pdf) · [repo](https://github.com/tavisrudd/stochastic-collapse-social-balance) · [DOI](https://doi.org/10.5281/zenodo.25539202) · [first release 2026-12-22](https://doi.org/10.5281/zenodo.25539203) · [abstract](ABSTRACTS.md#stochastic-collapse-into-social-isolates-in-structural-balance-dynamics) |
| **Global Canonical Hamiltonian Foliation and Positive-Measure Quasi-Periodicity in Asymmetric Structural Balance** | Exact global parameterized family of `n`-DOF canonical Hamiltonian systems `H_A(θ,ρ) = −∑log ρ_i − 2 log|det(C(θ)A + S(θ))|` semi-conjugate to `Ẋ = off(X²)` for all `n ≥ 2`; combined with `4k`/`4k+6` block decoupling and 50-digit interval-arithmetic twist certificates, refutes CFPB Conjecture 1(i) with strictly positive `n(n−1)`-dimensional Lebesgue measure of embedded KAM `2m`-tori for every even `n = 2m ≥ 6` (and all even `n ≥ 4` with the `n = 4` companion). | Asymmetric zero-diagonal `n × n` matrices `V ≅ R^{n(n−1)}`; global semi-conjugacy for all `n ≥ 2`, positive-measure KAM refutation for every even `n = 2m ≥ 6` (odd `n ≥ 5` open). | [PDF](https://tavisrudd.github.io/hamiltonian-foliation-asymmetric-balance/main.pdf) · [repo](https://github.com/tavisrudd/hamiltonian-foliation-asymmetric-balance) · [DOI](https://doi.org/10.5281/zenodo.25545956) · [first release 2026-12-22](https://doi.org/10.5281/zenodo.25545957) · [abstract](ABSTRACTS.md#global-canonical-hamiltonian-foliation-and-positive-measure-quasi-periodicity-in-asymmetric-structural-balance) |
| **Cubic Poisson Geometry, Balanced-Cut Controllability Obstructions, and Stochastic Leaf Confinement in Asymmetric Network Dynamics** | Intrinsic anticommutator cubic Poisson bivector `Π = ½∑W_k ∧ V_k` on `V = {X_{ii} = 0}` with infinite-dimensional Lie-algebra closure (`n ≥ 3`), balanced-cut controllability obstructions (`c(S) ≤ 1` for accessibility, `c(S) = 0` for finite-time controllability) and `(2n+4)`-dimensional single-edge involutive closure (`n ≥ 4`), simultaneous Itô–Stratonovich diagonal-noise leaf confinement (`DV_k[V_k] = V_k, DW_k[W_k] ≡ 0`), and explicit separable Störmer–Verlet / Yoshida-4 symplectic integrators in `2n` variables. | Controlled and stochastic asymmetric pure-influence networks on `V ≅ R^{n(n−1)}` (`n ≥ 2`); exact rational witnesses at `n = 4, 6` and variational-pullback orbit bounds at `n = 4, 5, 6`. | [PDF](https://tavisrudd.github.io/poisson-balance-control/main.pdf) · [repo](https://github.com/tavisrudd/poisson-balance-control) · [DOI](https://doi.org/10.5281/zenodo.25548846) · [first release 2026-12-23](https://doi.org/10.5281/zenodo.25548847) · [abstract](ABSTRACTS.md#cubic-poisson-geometry-balanced-cut-controllability-obstructions-and-stochastic-leaf-confinement-in-asymmetric-network-dynamics) |
| **Rotation and Returns in an Aging Spring** | Turning the axes of a planar spring that weakens as `1/t²` prevents every return up to strength 27/64, at a 9:1 stiffness ratio, against 1/4 for fixed axes. No turning history does better. | A fixed ratio, and a spring that weakens in every direction. Above the threshold turning can produce more returns. For varying ratios there is only numerical evidence. | [PDF](https://tavisrudd.github.io/rotation-and-returns/main.pdf) · [repo](https://github.com/tavisrudd/rotation-and-returns) · [visual guide](https://tavisrudd.github.io/rotation-and-returns/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25677197) · [first release 2026-12-27](https://doi.org/10.5281/zenodo.25677198) · [abstract](ABSTRACTS.md#rotation-and-returns-in-an-aging-spring) |

---

## Finite Geometry, Arcs, and Reed–Solomon Codes

![High-weight coset shells of point-deleted GRS and EGRS codes](figures/grs-coset-shells.svg)

### Highlights

- **Complete arbitrary-redundancy GRS/EGRS deep-hole classification in every characteristic.** For every `r ≥ 6`, arbitrary nonzero multipliers, and any finite deletion `A ⊂ P¹(F_q)` (`|A| = s`), every coset of weight `≥ r − 1` is classified above `q ≥ 6(r+s) − 16 + ⌊2√(6(r+s)−18)⌋`—with an explicit binary Lucas carrier joining the weight-`(r−1)` shell at `r ∈ {6,7}` when `q` is an odd power of two—yielding all MDS/NMDS one-column extensions and geometric NMDS aggregate enumerators. ([PDF](https://tavisrudd.github.io/high-weight-grs-cosets/high-weight-grs-cosets.pdf) · [repo](https://github.com/tavisrudd/high-weight-grs-cosets))
- **Exact secant-moment defects and integer degree envelopes sharpen classical arc and cap bounds.** Exempting any `q + 1` points from coverage still forces `|A| ≥ √(2q) + 3/2 − 8/√(2q)` (with zero defect forcing a simple maximum-matching design and the cap version giving `√2·q + 1/2 + 3/√2 − o(1)` in `PG(3,q)`). For complete `(k,n)`-arcs, exact integer maximal-secant distributions and a ternary three-line obstruction prove `t_{2q/3+1}(2,q) ≥ q²/3 + 5q/3 − o(q)` for `q = 3^h`. ([Secant Defects](https://tavisrudd.github.io/arcs-complete-outside-conic/arcs_complete_outside_conic.pdf) · [Integral Secants](https://tavisrudd.github.io/integral-secant-arcs/integral_secant_arcs.pdf))
- **The second batch chooses where to look.** Near the correction limit, the first uncertain line locates the other lines that might need extra reads. For fixed field size, two randomized batches recover the whole message with linear access in the number of points. A fixed list needs quadratic access.
- **Uncoloured pairwise conflicts recover a projective frame.** For every field `F` with at least nine elements, finite or infinite, the continuation graph of a four-point frame in `PG(2,F)` determines `F` up to isomorphism and extends every graph isomorphism uniquely to a semilinear equivalence, with `O(n²)` recognition over a supplied finite field (optimal for deterministic adjacency queries), checkable coordinate certificates, and exact small-field exceptions at `q = 5, 8`. ([PDF](https://tavisrudd.github.io/continuation-graph-rigidity/continuation_graph_rigidity.pdf) · [repo](https://github.com/tavisrudd/continuation-graph-rigidity) · [DOI](https://doi.org/10.5281/zenodo.22651105) · [first release 2026-09-08](https://doi.org/10.5281/zenodo.22651106))
- **Deep-hole syndromes and quadratic trades isolate `q = 11` and `{B₃/F₇, H₃/F₁₁}`.** A six-arc in `PG(2,11)` whose uncovered locus lies on a conic must be the Clebsch hexagon, recovering its polarity, `A₅` symmetry, and conference matrix `B² = 5I` (`q = 11` is the unique field order admitting a conic-filling six-arc). On conic matching quotients over odd finite fields, a one-dimensional two-valued strength-two trade occurs only for `B₃/F₇` and `H₃/F₁₁`, with `q − 2` nonmatching orbits proving the matching carrier sharp. ([Clebsch Rigidity](https://tavisrudd.github.io/clebsch-rigidity/clebsch_rigidity.pdf) · [Quadratic Trades](https://tavisrudd.github.io/clebsch-factorization/clebsch_factorization.pdf))

### Catalogue

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **High-Weight Cosets of Generalized and Extended Reed–Solomon Codes** | Complete classification of weight `≥ r−1` cosets (plus odd-binary `r ∈ {6,7}` Lucas carrier), all MDS/NMDS extensions, and geometric NMDS enumerators. | Every characteristic, `r ≥ 6`, arbitrary multipliers & deletion `A`, above explicit `q`-bound. | [PDF](https://tavisrudd.github.io/high-weight-grs-cosets/high-weight-grs-cosets.pdf) · [repo](https://github.com/tavisrudd/high-weight-grs-cosets) · [DOI](https://doi.org/10.5281/zenodo.21682069) · [first release 2026-07-29](https://doi.org/10.5281/zenodo.21682070) · [abstract](ABSTRACTS.md#high-weight-cosets-of-generalized-and-extended-reedsolomon-codes) |
| **Secant Defects with Prescribed Holes: Arcs, Caps, and Matching Designs** | Pointwise-nonnegative secant-defect identity; zero defect ⇒ `MATCH(k,⌊k/2⌋,1)` design; `\|A\| ≥ √(2q) + 3/2 − 8/√(2q)` outside `q+1` holes; `PG(3,q)` cap bound. | Every `k`-arc (`k ≥ 3`) in every finite projective plane and any disjoint hole set. | [PDF](https://tavisrudd.github.io/arcs-complete-outside-conic/arcs_complete_outside_conic.pdf) · [repo](https://github.com/tavisrudd/arcs-complete-outside-conic) · [DOI](https://doi.org/10.5281/zenodo.21682567) · [first release 2026-07-29](https://doi.org/10.5281/zenodo.21682568) · [abstract](ABSTRACTS.md#secant-defects-with-prescribed-holes-arcs-caps-and-matching-designs) |
| **Secant–Hyperplane Defects of Complete Caps** | Every hyperplane carries a prescribed quadratic share of a complete cap's overlap loss, so section sizes lie in a finite admissible set; excludes complete caps of sizes 31, 37, 97 in `PG(4,7)`, `PG(4,8)`, `PG(4,16)` and 293, 387 in `PG(6,8)`, `PG(6,9)`, each at the counting bound. | Complete caps in `PG(d,q)`; also caps complete outside a prescribed hole set. | [PDF](https://tavisrudd.github.io/secant-hyperplane-defects/secant_hyperplane_defects.pdf) · [repo](https://github.com/tavisrudd/secant-hyperplane-defects) · [DOI](https://doi.org/10.5281/zenodo.22556906) · [first release 2026-09-07](https://doi.org/10.5281/zenodo.22556907) · [abstract](ABSTRACTS.md#secanthyperplane-defects-of-complete-caps) |
| **Integral Secant Distributions and Line-Code Obstructions for Complete (k,n)-Arcs** | Integer degree envelopes sharpen classical incidence bounds on rational equality families; ternary three-line obstruction gives `t_{2q/3+1}(2,q) ≥ q²/3 + 5q/3 − o(q)`. | Rational equality families `λ = uv` with external coverage; `q = 3^h` asymptotically. | [PDF](https://tavisrudd.github.io/integral-secant-arcs/integral_secant_arcs.pdf) · [repo](https://github.com/tavisrudd/integral-secant-arcs) · [DOI](https://doi.org/10.5281/zenodo.22087679) · [first release 2026-08-25](https://doi.org/10.5281/zenodo.22087680) · [abstract](ABSTRACTS.md#integral-secant-distributions-and-line-code-obstructions-for-complete-kn-arcs) |
| **Reconstructing the Clebsch Code from Its Deep-Hole Syndrome Locus** | Uncovered conic recognizes `[6,3,4]₁₁` Clebsch code and recovers polarity, `A₅`, and `B² = 5I`; conic-filling `k`-arcs satisfy `2k−3 ≤ q ≤ (k(k−1)+3)/3`. | Every `k`-arc (`k ≥ 4`), every finite field; companion proves `q = 11` unique for `k = 6`. | [PDF](https://tavisrudd.github.io/clebsch-rigidity/clebsch_rigidity.pdf) · [companion](https://tavisrudd.github.io/clebsch-rigidity/clebsch_rigidity_computational_companion.pdf) · [repo](https://github.com/tavisrudd/clebsch-rigidity) · [DOI](https://doi.org/10.5281/zenodo.21652792) · [first release 2026-07-28](https://doi.org/10.5281/zenodo.21652793) · [abstract](ABSTRACTS.md#reconstructing-the-clebsch-code-from-its-deep-hole-syndrome-locus) |
| **Quadratic Trade Rigidity and Cubic Orientation in Conic Matching Quotients** | Two-valued strength-two trade classifies `B₃/F₇` and `H₃/F₁₁` on the matching carrier; signed cubic orients sheets; `q − 2` off-carrier orbits share the trade. | Full `PGL₂(q)`-orbits of perfect matchings, every odd prime power `q`. | [PDF](https://tavisrudd.github.io/clebsch-factorization/clebsch_factorization.pdf) · [repo](https://github.com/tavisrudd/clebsch-factorization) · [DOI](https://doi.org/10.5281/zenodo.21682217) · [first release 2026-07-29](https://doi.org/10.5281/zenodo.21682218) · [abstract](ABSTRACTS.md#quadratic-trade-rigidity-and-cubic-orientation-in-conic-matching-quotients) |
| **Reconstructing PG(2,13), Its Conic, and Polarity from the Minimum Words of a Binary Conic Code** | Weighted pair concurrences of the 364 minimum words of the `[78,36,12]₂` passant-line code recover the code, `PG(2,13)`, its conic, and polarity. | Binary passant-line conic code over `F₁₃`. | [PDF](https://tavisrudd.github.io/q13-passant-code/passant_code_q13.pdf) · [repo](https://github.com/tavisrudd/q13-passant-code) · [DOI](https://doi.org/10.5281/zenodo.21783970) · [first release 2026-08-04](https://doi.org/10.5281/zenodo.21783971) · [abstract](ABSTRACTS.md#reconstructing-pg213-its-conic-and-polarity-from-the-minimum-words-of-a-binary-conic-code) |
| **Recognizing Symplectic Graphs from Affine Designs** | A double-perpendicular count detects compatible coordinates. Each adjacency rule gives two types in odd characteristic and four over the binary field. | **Working notes.** Ordinary affine fibres over a symplectic design of rank at least three. Ring separation begins in rank two. | [PDF](https://tavisrudd.github.io/symplectic-graph-reconstruction/main.pdf) · [Repository](https://github.com/tavisrudd/symplectic-graph-reconstruction) · [Recognition guide](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/recognition-guide.pdf) · [Fano proof](https://tavisrudd.github.io/symplectic-graph-reconstruction/visual_proof/fano-proof.pdf) · [DOI](https://doi.org/10.5281/zenodo.25136068) · [first release 2026-12-12](https://doi.org/10.5281/zenodo.25136069) · [abstract](ABSTRACTS.md#recognizing-symplectic-graphs-from-affine-designs) |
| **Reconstructing Projective Frames from Their Continuation Graphs** | Uncoloured continuation graph determines the field and extends every isomorphism uniquely to a semilinear equivalence; optimal `O(n²)` recognition with coordinate certificate. | Four-point frames in `PG(2,F)` for every field with `\|F\| ≥ 9`, finite or infinite; finite census closes `5 ≤ q < 9`. | [PDF](https://tavisrudd.github.io/continuation-graph-rigidity/continuation_graph_rigidity.pdf) · [repo](https://github.com/tavisrudd/continuation-graph-rigidity) · [DOI](https://doi.org/10.5281/zenodo.22651105) · [first release 2026-09-08](https://doi.org/10.5281/zenodo.22651106) · [abstract](ABSTRACTS.md#reconstructing-projective-frames-from-their-continuation-graphs) |
| **Frobenius-Equivariant Pair Extension and Robust Repair of Eight-Arcs** | Carrierwise conjugate-pair counts with exact collision corrections: every invariant 8-arc extends (`≥ 4` pairs over `F₂₅`, min `32` for 2-fixed-point profile; `≥ 319` for `s ≥ 7`). | Quadratic Frobenius-invariant 8-arcs in `PG(2,s²)` for every prime power `s ≥ 5`. | [PDF](https://tavisrudd.github.io/equivariant-robust-completion/equivariant-robust-completion.pdf) · [repo](https://github.com/tavisrudd/equivariant-robust-completion) · [DOI](https://doi.org/10.5281/zenodo.22051735) · [first release 2026-08-22](https://doi.org/10.5281/zenodo.22051736) · [abstract](ABSTRACTS.md#frobenius-equivariant-pair-extension-and-robust-repair-of-eight-arcs) |
| **Reconstructing a Conic from Two Punctured Cubes** | For $q=2^d\ge 8$, just $2d+1$ chord concurrences force a labelled arc of $q-1$ points onto a conic and recover a copy of the label field. | **Working notes.** Any ambient field. After erasures leaving at least $7q/8$ labels, a linear number of tests suffices if chosen after the erasures. | [Repository](https://github.com/tavisrudd/punctured-conic-reconstruction) · [PDF](https://tavisrudd.github.io/punctured-conic-reconstruction/main.pdf) · [DOI](https://doi.org/10.5281/zenodo.25141307) · [first release 2026-12-13](https://doi.org/10.5281/zenodo.25141308) · [abstract](ABSTRACTS.md#reconstructing-a-conic-from-two-punctured-cubes) |
| **Two-Batch Recovery of Projective Line Records at the Unique Decoding Radius** | Two randomized batches recover the entire message in order U probes. A fixed random list and deterministic adaptation need order U². | Fixed field, U points, complete records, twice the errors plus erasures below distance, success at least 2/3 | [Abstract](ABSTRACTS.md#two-batch-recovery-of-projective-line-records-at-the-unique-decoding-radius) · [PDF](https://tavisrudd.github.io/projective-block-recovery/main.pdf) · [repo](https://github.com/tavisrudd/projective-block-recovery) · [visual guide](https://tavisrudd.github.io/projective-block-recovery/visual_proof/access.pdf) · [DOI](https://doi.org/10.5281/zenodo.25171184) · [first release 2026-12-14](https://doi.org/10.5281/zenodo.25171185) |

<!-- guests:start -->

**Also in this field**

- [Combinatorial Rigidity of Forgetful-Map Graphs on M₀,ₙ(F)](ABSTRACTS.md#combinatorial-rigidity-of-forgetful-map-graphs-on-m₀ₙf) · Home field: [Combinatorics: Graphs, Matrices, and Enumeration](#combinatorics-graphs-matrices-and-enumeration)

<!-- guests:end -->

---

## Quantum Information and Linear Recovery

![Exact transversal logical groups of quantum MDS–CSS codes](figures/mds-css-trichotomy.svg)

### Highlights

- **Can two CSS codes be the same in different local bases?** Compare their canonical forms. When they agree, the same cubic algorithm supplies single-site Clifford gates that convert one code to the other.
- **What does a stronger generator buy?** For a logical Z rotation, doubling the available spectral width asymptotically halves the best achievable mean leakage. The code can be chosen to suit the budget.
- **How much probability must leave the endpoint spaces?** Even with interference, a gate can increase the target probability by at most the probability outside both spaces just before that gate. Four qubits suffice to attain equality throughout.
- **Why does distance five matter?** Four-wise independence force a quadratic error in product expectations. In pure codes of distance five or more, a product path between distinct exact physical gates up to phase must then incur leakage on every input at once. At distance four a logical Pauli can have arbitrarily little leakage throughout.
- **Can a transversal gate keep some input protected throughout?** For stabilizer LDPC codes, every continuous transversal path changing the exact logical action has a time when all inputs have exponentially small survival in the code distance. Between observations, a whole column of edges on a square torus can carry a logical Pauli in one update. A diagonal of the same size still leaves an exponential barrier.
- **Uniform local-unitary rigidity for stabilizer AME states.** A product conversion with vector error at most 1/4 rounds to an exact Clifford conversion at every length 2m ≥ 4 and prime-power dimension. For arbitrary AME encoders, a continuous product path between projectively distinct exact physical gates reaches at least 1/4 average leakage. ([PDF](https://tavisrudd.github.io/ame-lu/ame-lu.pdf) · [guide](https://tavisrudd.github.io/ame-lu/visual_proof/guide.pdf) · [repo](https://github.com/tavisrudd/ame-lu))
- **Exact transversal logical groups of quantum MDS–CSS codes.** Over odd prime fields, the zero-or-one-dimensional Schur-square conductor `Cond(C,C⊥) = (C⋆²)⊥` selects between `F_q² ⋊ T` and `F_q² ⋊ SL₂(q)`. Over prime-power fields `F_{p^e}`, additive conductors split into Galois sectors and classify the fixed-coordinate label group as `GL_d(K_C)`, `Sp_{2d}(K_C)`, or `GU_{2d}(K₀)` (for the code's cross-ratio subfield `K_C` and its index-2 involution fixed subfield `K₀`), with AME rigidity ruling out non-Clifford implementations. ([PDF](https://tavisrudd.github.io/mds-css-transversal-groups/mds-css-transversal-groups.pdf) · [repo](https://github.com/tavisrudd/mds-css-transversal-groups))
- **What if one purchase buys several rows and they all disappear together?** The cheapest resilient selection must replace every direction in the missing block. A small space of partial sums tests that condition as the algorithm processes the offers.
- **How can one purchase plan survive several simultaneous losses?** Relations replace any combination of lost columns. In rank $r$, powers of one field element specify all but at most $r$ vulnerable column coefficients, regardless of the failure budget.
- **When does a repair need outside help?** A linear functional can certify that the chosen local helpers miss a requested direction. This gives the exact first cost at which outside helpers change a repair option. For one nonzero recoverable target coordinate, two-block tests determine both costs in every compatible outer code. ([PDF](https://tavisrudd.github.io/compositional-recovery/compositional_recovery.pdf) · [repo](https://github.com/tavisrudd/compositional-recovery))
- **Strength-two trades yield certified magic resources.** Turning the `H₃/F₁₁` and `B₃/F₇` strength-two trades into error-detecting qudit codes produces a non-product ten-qudit cubic-phase state (`[[22,10,2]]₁₁`) and a direct-preparation advantage (`< 16.116` vs. `54` or `36` raw inputs) for `[[14,6,2]]₇` under a stated independent-distillation menu and noise model (independent uniform Z noise ≤ 1%, ideal Cliffords). ([Cubic-Phase Magic](https://tavisrudd.github.io/clebsch-cubic-phase/clebsch-cubic-phase.pdf))

### Catalogue

| Paper | Main Result | Scope / Quantifier | Links |
|---|---|---|---|
| **Local-Unitary Equivalence and Canonical Forms for CSS Codes in Prime Dimension** | Reciprocal coordinate scalings and blockwise exchanges classify local-unitary equivalence. A tie on the encoding block characterizes full logical Clifford control for one encoded qudit. | CSS codes on fixed labelled sites of prime dimension. No prescribed logical action. | [PDF](https://tavisrudd.github.io/css-local-equivalence/main.pdf) · [repo](https://github.com/tavisrudd/css-local-equivalence) · [DOI](https://doi.org/10.5281/zenodo.25218211) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25218212) · [abstract](ABSTRACTS.md#local-unitary-equivalence-and-canonical-forms-for-css-codes-in-prime-dimension) |
| **Sharp Mean Leakage Costs for Transversal Logical Gates** | A circle optimization gives the full limiting tradeoff. At optimal mean, peak leakage is asymptotically twice the mean. | One encoded qubit, exact logical Z and a fixed sum of one-site generators. Distance and width budget per unit distance both grow. | [PDF](https://tavisrudd.github.io/transversal-leakage-cost/main.pdf) · [repo](https://github.com/tavisrudd/transversal-leakage-cost) · [visual guide](https://tavisrudd.github.io/transversal-leakage-cost/visual_proof/leakage.pdf) · [DOI](https://doi.org/10.5281/zenodo.25219786) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25219787) · [abstract](ABSTRACTS.md#sharp-mean-leakage-costs-for-transversal-logical-gates) |
| **Sharp Traversal Bounds for Local Quantum Circuits** | Two-qubit gates on three qubits attain peak outside probability $1/(m-1)$ in $m$ gates. The commuting construction has three different peak energy regimes. | Exact transfer with a zero source-to-target block per gate. Energy bounds for the Gosset–Mehta–Vidick construction. | [PDF](https://tavisrudd.github.io/local-circuit-traversal/main.pdf) · [repo](https://github.com/tavisrudd/local-circuit-traversal) · [visual guide](https://tavisrudd.github.io/local-circuit-traversal/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25222050) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25222051) · [abstract](ABSTRACTS.md#sharp-traversal-bounds-for-local-quantum-circuits) |
| **Sharp Product Bounds under Limited Independence and a Distance-Five Threshold for Quantum Codes** | Each extra power of total variance costs two independent coordinates. A simultaneous leakage barrier starts at distance five. | Complex unit-disk variables and pure quantum codes. Continuous product paths between projectively distinct exact physical gates. | [PDF](https://tavisrudd.github.io/limited-independence-leakage/main.pdf) · [Visual guide](https://tavisrudd.github.io/limited-independence-leakage/visual_proof/guide.pdf) · [repo](https://github.com/tavisrudd/limited-independence-leakage) · [DOI](https://doi.org/10.5281/zenodo.25213743) · [first release 2026-12-14](https://doi.org/10.5281/zenodo.25213744) · [abstract](ABSTRACTS.md#sharp-product-bounds-under-limited-independence-and-a-distance-five-threshold-for-quantum-codes) |
| **Exponential Survival Bounds for Transversal Paths in Stabilizer LDPC Codes** | A continuous change of logical action forces exponentially small survival in distance. Prescribing a logical Pauli separates the costs for the whole code and for a protected qubit. | Qubit stabilizer codes with bounded check weight and incidence, fixed bounded-size sites and distinct projective logical endpoints. | [PDF](https://tavisrudd.github.io/transversal-survival/transversal_survival.pdf) · [repo](https://github.com/tavisrudd/transversal-survival) · [visual guide](https://tavisrudd.github.io/transversal-survival/visual_proof/guide.pdf) · [DOI](https://doi.org/10.5281/zenodo.25213164) · [first release 2026-12-14](https://doi.org/10.5281/zenodo.25213165) · [abstract](ABSTRACTS.md#exponential-survival-bounds-for-transversal-paths-in-stabilizer-ldpc-codes) |
| **Robust Local-Unitary Rigidity of Stabilizer AME States** | Exact Clifford conversion at defect ≤1/4, worst-case gate bounds from leakage and O(m³ + log q) prime-field recognition. | Additive stabilizer AME(2m,q), m ≥ 2 and q a prime power. The path bound holds for all AME encoders with m ≥ 2. | [PDF](https://tavisrudd.github.io/ame-lu/ame-lu.pdf) · [guide](https://tavisrudd.github.io/ame-lu/visual_proof/guide.pdf) · [repo](https://github.com/tavisrudd/ame-lu) · [DOI](https://doi.org/10.5281/zenodo.21681856) · [first release 2026-07-29](https://doi.org/10.5281/zenodo.21681857) · [abstract](ABSTRACTS.md#robust-local-unitary-rigidity-of-stabilizer-ame-states) |
| **Exact Transversal Logical Groups of Quantum MDS–CSS Codes** | Conductor dimension fixes `F_q² ⋊ T` vs. `F_q² ⋊ SL₂(q)` over odd primes; over `F_{p^e}`, additive conductors give `GL_d(K_C)`, `Sp_{2d}(K_C)`, or `GU_{2d}(K₀)` (with `[K_C:K₀] = 2`) and full Clifford preimage. | Linear `[2m,m,m+1]_q` MDS codes (`m ≥ 2`): odd primes (`F_q`-linear case) and all prime powers `q = pᵉ` (additive-label trichotomy). | [PDF](https://tavisrudd.github.io/mds-css-transversal-groups/mds-css-transversal-groups.pdf) · [repo](https://github.com/tavisrudd/mds-css-transversal-groups) · [DOI](https://doi.org/10.5281/zenodo.21766797) · [first release 2026-08-03](https://doi.org/10.5281/zenodo.21766798) · [abstract](ABSTRACTS.md#exact-transversal-logical-groups-of-quantum-mdscss-codes) |
| **Strength-Two Trades and Transversal Cubic Gates: The Clebsch Cubic-Phase Codes and Their Magic** | Strength-two trades yield `[[2p,p−1,2]]_p` cubic-phase codes; `[[22,10,2]]₁₁` is non-product across every bipartition; `[[14,6,2]]₇` beats independent distillation menu. | Translation family for all primes `p ≥ 5`; conic examples at `p = 7, 11` under stated noise model. | [PDF](https://tavisrudd.github.io/clebsch-cubic-phase/clebsch-cubic-phase.pdf) · [repo](https://github.com/tavisrudd/clebsch-cubic-phase) · [DOI](https://doi.org/10.5281/zenodo.22666172) · [first release 2026-09-08](https://doi.org/10.5281/zenodo.22666173) · [abstract](ABSTRACTS.md#strength-two-trades-and-transversal-cubic-gates-the-clebsch-cubic-phase-codes-and-their-magic) |
| **Minimum-Cost Spanning Families Resilient to One Subspace Loss** | Minimum-cost selection surviving any single block loss in $m\,2^{O(r\log(r+1))}$ operations after input reduction. | Rank $r$, $m$ blocks of bounded dimension, fixed finite field, nonnegative prices | [PDF](https://tavisrudd.github.io/surviving-block-loss/main.pdf) · [repo](https://github.com/tavisrudd/surviving-block-loss) · [visual guide](https://tavisrudd.github.io/surviving-block-loss/visual_proof/width.pdf) · [Abstract](ABSTRACTS.md#minimum-cost-spanning-families-resilient-to-one-subspace-loss) · [DOI](https://doi.org/10.5281/zenodo.25171262) · [first release 2026-12-14](https://doi.org/10.5281/zenodo.25171263) |
| **Minimum-Cost Spanning Families under Multiple Subspace Failures** | Minimum price to survive up to $k$ simultaneous failures in $m\,2^{O(kr\log(r+1))}$ operations after input reduction. | Fixed finite field, rank $r$, $m$ purchases, bounded vulnerable dimension, unrestricted safe dimension | [PDF](https://tavisrudd.github.io/surviving-multiple-losses/main.pdf) · [repo](https://github.com/tavisrudd/surviving-multiple-losses) · [Abstract](ABSTRACTS.md#minimum-cost-spanning-families-under-multiple-subspace-failures) · [DOI](https://doi.org/10.5281/zenodo.25171746) · [first release 2026-12-14](https://doi.org/10.5281/zenodo.25171747) |
| **Exact Compositional Transfer of Bounded Linear Recovery** | Labelled costs compose with witnesses. Exact thresholds distinguish using outside helpers from needing them. Finite comparisons suffice at every recoverable rank. | Represented inner encoders, compatible outer codes, and any fixed nonzero helper-recoverable target space. | [PDF](https://tavisrudd.github.io/compositional-recovery/compositional_recovery.pdf) · [repo](https://github.com/tavisrudd/compositional-recovery) · [ergodis](https://github.com/tavisrudd/ergodis) · [DOI](https://doi.org/10.5281/zenodo.22051903) · [first release 2026-08-22](https://doi.org/10.5281/zenodo.22051904) · [abstract](ABSTRACTS.md#exact-compositional-transfer-of-bounded-linear-recovery) |
| **Repair Prices and Subspace Containment in Linear Codes** | Which combinations of nine repair observations determine the others, with sharp bounds for the repair radius, price ambiguity and adaptive containment. | Finite fields, fixed labels and radius, varying dimension. Visible labels and small fields give extra implications. | [PDF](https://tavisrudd.github.io/repair-prices/repair_prices.pdf) · [repo](https://github.com/tavisrudd/repair-prices) · [DOI](https://doi.org/10.5281/zenodo.25245966) · [first release 2026-12-15](https://doi.org/10.5281/zenodo.25245967) · [abstract](ABSTRACTS.md#repair-prices-and-subspace-containment-in-linear-codes) |
| **Which Information Profiles Can Finite Channels Realize?** | The less noisy order determines the closure. Two ordered channels that tie at one interior fraction can tie at every interior fraction. | Finite memoryless observations. A four-letter example needs exponentially long blocks in the table description length. | [PDF](https://tavisrudd.github.io/channel-information-profiles/main.pdf) · [repo](https://github.com/tavisrudd/channel-information-profiles) · [DOI](https://doi.org/10.5281/zenodo.25303120) · [first release 2026-12-16](https://doi.org/10.5281/zenodo.25303121) · [abstract](ABSTRACTS.md#which-information-profiles-can-finite-channels-realize) |
| **Two Allocations Suffice for Verifying Absolutely Maximally Entangled States Under a Total Site Budget** | Two allocations of the site budget suffice to match the best joint measurement. Sometimes no single allocation suffices. | Pure even-site AME target, correlated registers, compact convex constraint on the error-count law. | [PDF](https://tavisrudd.github.io/ame-verification/main.pdf) · [repo](https://github.com/tavisrudd/ame-verification) · [DOI](https://doi.org/10.5281/zenodo.25306415) · [first release 2026-12-16](https://doi.org/10.5281/zenodo.25306416) · [abstract](ABSTRACTS.md#two-allocations-suffice-for-verifying-absolutely-maximally-entangled-states-under-a-total-site-budget) |
| **Linear Broadcasts from Quantum Circuits with Odd Prime-Power Phases** | One list of parities preserves every answer recoverable without error, at most one bit per transmitted qubit. | Fixed Clifford circuit with extra diagonal gates whose orders divide a common odd prime power. | [PDF](https://tavisrudd.github.io/phase-deletion/main.pdf) · [repo](https://github.com/tavisrudd/phase-deletion) · [DOI](https://doi.org/10.5281/zenodo.25503347) · [first release 2026-12-21](https://doi.org/10.5281/zenodo.25503348) · [abstract](ABSTRACTS.md#linear-broadcasts-from-quantum-circuits-with-odd-prime-power-phases) |
| **Quantum Exponential Families for Petz Monotone Metrics: Universal Classification, Power Leaves, and Single-Qutrit Obstructions** | Every-state classification for $n\ge 3$, decided by one commuting qutrit plane at one state; determinant retraction to global fibers; matching criterion for diagonal scores for every metric up to dimension four, and in every dimension when $\int_0^1 f(t)\,dt/t$ diverges and for the harmonic and geometric means and all their mixtures; Lie triple criterion for all score spaces when $f(0^+)>0$; all pairs of state and score space for the power metrics and the harmonic and geometric means. | Finite-dimensional faithful density matrices and normalized symmetric Petz monotone metrics; diagonal scores open for $n\ge 5$ when that integral converges and a monotonicity condition fails, noncommuting scores not settled for all metrics. | [PDF](https://tavisrudd.github.io/monotone-quantum-exponential-families/main.pdf) · [repo](https://github.com/tavisrudd/monotone-quantum-exponential-families) · [DOI](https://doi.org/10.5281/zenodo.25508271) · [first release 2026-12-22](https://doi.org/10.5281/zenodo.25508272) · [abstract](ABSTRACTS.md#quantum-exponential-families-for-petz-monotone-metrics-universal-classification-power-leaves-and-single-qutrit-obstructions) |
| **Sub-Riemannian Control Geometry of Quantum Monotone Metrics: Curvature-Scale Cost Spectra and Holonomy Tomography** | Least steering cost of order $q^{-(1-1/r_*)}$ for a target of bracket depth $r_*$, with four depths realized by one qutrit pair. In a bounded region, at least order $q^{-2}$ off the leaf and at least order $q^{-4}$ along the commutator of two observables. | Power family of Petz monotone metrics as $q\downarrow 0$, up to constants that depend on the target. Loop counts for telling metrics apart concern a real qutrit slice. | [PDF](https://tavisrudd.github.io/quantum-control-geometry/main.pdf) · [repo](https://github.com/tavisrudd/quantum-control-geometry) · [DOI](https://doi.org/10.5281/zenodo.25556017) · [first release 2026-12-23](https://doi.org/10.5281/zenodo.25556018) · [abstract](ABSTRACTS.md#sub-riemannian-control-geometry-of-quantum-monotone-metrics-curvature-scale-cost-spectra-and-holonomy-tomography) |

---

## Series

Each paper below is also listed under its field.

![One marked six-axis carrier recovered from five sparse shadows](figures/clebsch-rigidity-hub.svg)

<!-- series:start -->

### Clebsch: Rigidity from Sparse Shadows

| Part | Paper                                                                                                                                                                                                    | Links                                                                                                      |
|------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------|
| I    | [Reconstructing the Clebsch Code from Its Deep-Hole Syndrome Locus](ABSTRACTS.md#reconstructing-the-clebsch-code-from-its-deep-hole-syndrome-locus)                                                      | [PDF](https://tavisrudd.github.io/clebsch-rigidity/clebsch_rigidity.pdf)                                   |
| II   | [Quadratic Trade Rigidity and Cubic Orientation in Conic Matching Quotients](ABSTRACTS.md#quadratic-trade-rigidity-and-cubic-orientation-in-conic-matching-quotients)                                    | [PDF](https://tavisrudd.github.io/clebsch-factorization/clebsch_factorization.pdf)                         |
| III  | [The Clebsch Cubic: Hitchin's Icosahedral Double Cover and Conference-Matrix Rigidity](ABSTRACTS.md#the-clebsch-cubic-hitchins-icosahedral-double-cover-and-conference-matrix-rigidity)                  | [PDF](https://tavisrudd.github.io/clebsch-passages/clebsch_passages.pdf)                                   |
| IV   | [Reconstructing PG(2,13), Its Conic, and Polarity from the Minimum Words of a Binary Conic Code](ABSTRACTS.md#reconstructing-pg213-its-conic-and-polarity-from-the-minimum-words-of-a-binary-conic-code) | [PDF](https://tavisrudd.github.io/q13-passant-code/passant_code_q13.pdf)                                   |
| V    | [Chordal and Conference Cubics: Golden Frame Determinants of the Icosahedral Pencil](ABSTRACTS.md#chordal-and-conference-cubics-golden-frame-determinants-of-the-icosahedral-pencil)                     | [PDF](https://tavisrudd.github.io/chordal-conference-reconstruction/chordal_conference_reconstruction.pdf) |
| VI   | [Equivariant Pfaffian Presentations of the Icosahedral Cubic Pencil](ABSTRACTS.md#equivariant-pfaffian-presentations-of-the-icosahedral-cubic-pencil)                                                    | [PDF](https://tavisrudd.github.io/icosahedral-cubic-pencil/icosahedral_cubic_pencil.pdf)                   |

<!-- series:end -->

---

## Examples of Cheap Witnesses

Much of this work looks for a mathematical reason why a whole class of answers can be obtained cheaply, rather than for a single answer. The leverage comes in mathematically distinct forms:

| Mechanism                 | What becomes cheaper                                     |
|---------------------------|----------------------------------------------------------|
| Decision invariants       | Determining whether a proposition holds.                 |
| Reconstruction invariants | Recovering an object from partial observations.          |
| Obstruction certificates  | Proving nonexistence or impossibility.                   |
| Structural reductions     | Reducing the dimension or complexity of a problem.       |
| Compositional summaries   | Combining solutions without repeating a global search.   |
| Witness amplification     | Extending a finite calculation to an infinite family.    |
| Canonical forms           | Eliminating redundant exploration of equivalent objects. |
| Verification certificates | Checking a result independently of its discovery.        |

Witness amplification deserves particular mention. It is not an algorithmic speedup in the usual sense: a finite, tractable calculation has consequences far beyond the instance it settles, and much of the arithmetic-geometry work is of this kind. It belongs to the same programme of extracting disproportionately large consequences from limited information and computation.

Examples from the portfolio:

| Mechanism                | Paper                                                                                                                                                                                      | Leverage                                                                                                                                                                                                    |
|--------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Decision invariant       | [Transversal groups of MDS–CSS codes](ABSTRACTS.md#exact-transversal-logical-groups-of-quantum-mdscss-codes)                                                                               | Over odd prime fields, the codimension of one Schur square decides the exact transversal logical group, in place of a search over products of single-qudit unitaries.                                       |
| Decision invariant       | [Divisor products on abelian varieties](ABSTRACTS.md#ramification-and-integral-products-of-divisors-on-abelian-varieties)                                                                  | Whether a prime p divides the divisor-product index in codimension k is read off from k and the ramification indices of the real field above p.                                                             |
| Reconstruction invariant | [Continuation graphs](ABSTRACTS.md#reconstructing-projective-frames-from-their-continuation-graphs)                                                                                        | Uncoloured pairwise conflicts recover the field and its coordinates, with O(n²) recognition, optimal for deterministic adjacency queries, and checkable coordinate certificates.                            |
| Reconstruction invariant | [Passant-line code](ABSTRACTS.md#reconstructing-pg213-its-conic-and-polarity-from-the-minimum-words-of-a-binary-conic-code)                                                                | Pair data in the minimum supports reconstruct the whole plane, its conic and polarity; unary statistics are constant, so reconstruction has exact arity two.                                                |
| Obstruction certificate  | [Secant defects](ABSTRACTS.md#secant-defects-with-prescribed-holes-arcs-caps-and-matching-designs) and [secant–hyperplane defects](ABSTRACTS.md#secanthyperplane-defects-of-complete-caps) | The slack in the counting bound is a sum of nonnegative local terms; its prescribed share on each hyperplane restricts section sizes to a finite set and excludes five complete caps at the counting bound. |
| Obstruction certificate  | [Quadratic trades](ABSTRACTS.md#quadratic-trade-rigidity-and-cubic-orientation-in-conic-matching-quotients)                                                                                | Targeted modular detectors, made exhaustive by Faber's tame subgroup theorem, exclude every conic-matching orbit except B₃/F₇ and H₃/F₁₁ without a field census.                                            |
| Structural reduction     | [Local-unitary rigidity of AME states](ABSTRACTS.md#robust-local-unitary-rigidity-of-stabilizer-ame-states)                                                                                | Product-unitary equivalence collapses to Clifford equivalence, decided in prime dimension by a four-variable quadratic reduction in O(m³ + log q) field operations.                                         |
| Structural reduction     | [Reed–Solomon cosets](ABSTRACTS.md#high-weight-cosets-of-generalized-and-extended-reedsolomon-codes)                                                                                       | A simultaneous contraction reduces arbitrary redundancy to a cubic terminal problem.                                                                                                                        |
| Compositional summary    | [Compositional linear recovery](ABSTRACTS.md#exact-compositional-transfer-of-bounded-linear-recovery)                                                                                      | Labelled recovery costs compose associatively through concatenated codes and return coefficient witnesses, so a tower's repair costs follow from its blocks.                                                |
| Witness amplification    | [Sym⁵ Griffiths density](ABSTRACTS.md#infinite-dimensional-symmetric-fifth-griffiths-groups-for-almost-all-elliptic-curves-over-q)                                                         | One computer-assisted local nonvanishing at 23, amplified along towers of 3-isogenies and spread by Chebotarev's theorem and a sieve, gives infinite-dimensionality for density one of curves.              |

The table records mathematical results. Ergodis implements labelled cost composition and coefficient reconstruction. The table makes no implementation claim for the other results.

---

## Research Software: `ergodis`

[**Ergodis**](https://github.com/tavisrudd/ergodis) is an **exact solver and reasoning engine** written in Rust. Much of its speed comes from finding a smaller mathematical problem with the same answer.

Take [a schedule with 4,000 requests](https://github.com/tavisrudd/ergodis/blob/main/BENCHMARKS.md#negative-control-tier). An early run examined 172 million transitions in 1.29 seconds. Look closely at the requests, though, and there are only **six kinds**. Swap two of the same kind and nothing changes. So we taught Ergodis to decide how many of each kind to accept. A later run found the same optimum of 300 requests in **2.16 milliseconds**.

**The mathematics and the software improve each other.** Ergodis helps us find patterns and the exceptions that tell us where a conjecture needs work. The resulting theorems go straight back into its algorithms. Ergodis began with [*Exact Compositional Transfer of Bounded Linear Recovery*](https://tavisrudd.github.io/compositional-recovery/compositional_recovery.pdf). Its recovery algorithm uses the paper’s composition laws to combine tables of costs across layers of a code and reconstruct the cheapest repair.

[**Evolve**](https://github.com/tavisrudd/ergodis/blob/main/DESIGN.md) lets Ergodis look for shortcuts during a computation. An independent checker must establish that a shortcut preserves the answer before the solver can use it to rule out cases. A counterexample gives the search a new clue.

Applications range from recovering GPU checkpoints to computing the minimum distance of a quantum code. Ergodis handles discrete optimization, recursive queries (positive Datalog), structured SAT and SMT-LIB problems in `QF_UFLIA`. It can run alone or simplify a problem and pass the remainder to a general-purpose solver. The `ergodis-verify` crate checks certificates independently, without running the solver.

On [four application benchmarks](https://tavisrudd.github.io/ergodis/demos/benchmarks) for scheduling, cloud repair, sparse codes and checkpoint recovery, Ergodis ran **127 to 2,439 times faster** than the leading solver shown for each workload. Across the 580 [SMT-LIB 2025 problems](https://github.com/tavisrudd/ergodis/blob/main/BENCHMARKS.md#smt-lib-qf_uflia-against-z3) in `QF_UFLIA` that both solvers decided, Ergodis was **5.41 times faster** than Z3 with proofs enabled, by geometric mean.

[Try Ergodis in the browser](https://tavisrudd.github.io/ergodis/) ·
[Compare solver timings](https://tavisrudd.github.io/ergodis/demos/benchmarks) ·
[Benchmark methods and replay instructions](https://github.com/tavisrudd/ergodis/blob/main/BENCHMARKS.md) ·
[Source, installation and CLI guide](https://github.com/tavisrudd/ergodis)

**Which parts of mathematical discovery could a solver learn to do for itself?**

- Which structural properties predict the existence of cheap witnesses?
- Can the discovery of useful invariants itself be automated?
- How can independently discovered reductions be composed?
- When does the cost of discovering a reduction justify its reuse?
- Can failed reductions reveal precisely what information a solver must retain?

---

## Abstracts and Verification

- **[ABSTRACTS.md](ABSTRACTS.md)** — Verbatim abstracts, short orientations, DOI badges, and claim-level attribution/priority boundaries for every manuscript and companion.
- **[VERIFICATION.md](VERIFICATION.md)** — Portfolio verification guide explaining the five evidence modes (prose proof, cited input, Lean kernel check, certificate-checked computation, trusted execution) and where to find each repository's claim-to-evidence map.

---

## Contact and Disclosure

I am an independent researcher without institutional affiliation. Specialist review is welcome—especially for literature checks, classical-priority questions, technical corrections, and arXiv endorsements (informed support for public scrutiny, not a substitute for peer review). Contact is welcome via [my GitHub profile](https://github.com/tavisrudd).

These manuscripts were developed with extensive assistance from OpenAI Codex and Anthropic Claude. Under my direction, the systems assisted with proof exploration, literature research, symbolic and finite computation, code and formal-proof development, verification, and manuscript drafting and revision. I checked the resulting arguments, computations, code, and cited sources, reviewed and edited all AI-assisted material, and assume responsibility for all content.
