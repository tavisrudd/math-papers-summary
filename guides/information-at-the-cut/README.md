# Infinitely many block lengths. Three sums.

[Open the PDF](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf) · [Our preprints](../../README.md) · [Common threads](../../THREADS.md)

Can cutting a message in two and making the halves independent ever lower its score? For the two noisy receivers on the cover, **1, 2 and 0 settle the question for every block length**. The gain per shared bit can approach zero but can never be negative.

Dimitris Papailiopoulos [announced limits on computing multi-user capacities](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/paper/paper.tex#L76-L89). The same project gives a [finite test for coordinate projections](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/positive-results/proofs/13-universal-single-letter-test.md#L13-L83). Our [channel paper](https://github.com/tavisrudd/channel-information-profiles) takes that second question to noisy receivers. The cut test compares entropy scores. It does not compute capacity.

## Five ways into the papers

1. **[Channels · plates 1–3](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2)**. [Which Information Profiles Can Finite Channels Realize?](https://github.com/tavisrudd/channel-information-profiles) turns the order of the receivers into a triangle. Its corners settle the inequality. Its boundary asks which ties are attainable. [Follow the proof in seven plates](https://tavisrudd.github.io/channel-information-profiles/visual_proof/guide.pdf).
2. **[Broadcast and repair · plates 4–5](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=5)**. Subtract two repairs to get a dependency. Use it to serve three receivers with one bit. [Repair prices](https://github.com/tavisrudd/repair-prices) recover dependencies, [compositional recovery](https://github.com/tavisrudd/compositional-recovery) preserves the cost of a repair, and [Ergodis](https://github.com/tavisrudd/ergodis) finds a cheapest witness.
3. **[Statistics · plates 6–7](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=7)**. Check a proposed sign vector on fresh Gaussian rows. A correct guess yields a normal sample. The [skewness distribution](https://github.com/tavisrudd/skewness-distribution) explains the corner at zero. A [K3 period](https://github.com/tavisrudd/skewness-k3) gives its height for six readings. Compare [five readings](https://github.com/tavisrudd/skewness-k3-five) and [unequal precisions](https://github.com/tavisrudd/weighted-sphere-moments).
4. **[Quantum codes · plate 8](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=9)**. [Rigidity of stabilizer AME states](https://github.com/tavisrudd/ame-lu) restricts the local gates. The [MDS–CSS theorem](https://github.com/tavisrudd/mds-css-transversal-groups) uses that restriction to prove a linear test is complete. Compare [local equivalence of CSS codes](https://github.com/tavisrudd/css-local-equivalence).
5. **[Exact privacy · plate 9](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=10)**. Return to [two receivers](https://github.com/tavisrudd/channel-information-profiles). One must read a bit perfectly and the other must see identical laws. A short channel description can require an exponentially long word.

## Visual companion

The first three plates give the direct connection. The next five follow related questions about what information survives a change of observation. The last plate returns to the channels on the cover.

[![Cover. The three allowed rows of filled dots have weights 1, 2 and 0. None is negative.](pages/page-1.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf)

<p>
<a id="information-thumbnails" name="information-thumbnails"></a><a name="user-content-information-thumbnails"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2"><img src="pages/page-2.png" width="80" alt="Go to information plate 1"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=3"><img src="pages/page-3.png" width="80" alt="Go to information plate 2"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=4"><img src="pages/page-4.png" width="80" alt="Go to information plate 3"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=5"><img src="pages/page-5.png" width="80" alt="Go to information plate 4"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=6"><img src="pages/page-6.png" width="80" alt="Go to information plate 5"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=7"><img src="pages/page-7.png" width="80" alt="Go to information plate 6"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=8"><img src="pages/page-8.png" width="80" alt="Go to information plate 7"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=9"><img src="pages/page-9.png" width="80" alt="Go to information plate 8"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=10"><img src="pages/page-10.png" width="80" alt="Go to information plate 9"></a>
</p>

<details>
<summary><strong>Show or hide all 9 plates</strong></summary>

<a id="information-plate-1" name="information-plate-1"></a><a name="user-content-information-plate-1"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 1. Growing channel tables and a cut between two blocks illustrate the two different guarantees.](pages/page-2.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2)

<a id="information-plate-2" name="information-plate-2"></a><a name="user-content-information-plate-2"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 2. The entropy gain equals the shared information removed. In the projection diagram, selecting one coordinate forces the pair.](pages/page-3.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=3)

<a id="information-plate-3" name="information-plate-3"></a><a name="user-content-information-plate-3"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 3. The three corners of the ordered triangle bound the gain. Two triangles with the same closure can disagree along the diagonal.](pages/page-4.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=4)

<a id="information-plate-4" name="information-plate-4"></a><a name="user-content-information-plate-4"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 4. Two ways to make one column give a parity check. Four mutually confusable words force a second bit after one receiver loses side information.](pages/page-5.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=5)

<a id="information-plate-5" name="information-plate-5"></a><a name="user-content-information-plate-5"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 5. Two local columns span the target. Removing one raises the minimum repair cost from five to six.](pages/page-6.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=6)

<a id="information-plate-6" name="information-plate-6"></a><a name="user-content-information-plate-6"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 6. The most probable sign pair differs from the coordinate majorities. Projecting fresh Gaussian columns onto the residual gives a normal sample under a correct guess.](pages/page-7.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=7)

<a id="information-plate-7" name="information-plate-7"></a><a name="user-content-information-plate-7"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 7. The ten ways to divide six readings into two equal groups give twenty stationary directions. The shaded area near zero depends on the density height.](pages/page-8.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=8)

<a id="information-plate-8" name="information-plate-8"></a><a name="user-content-information-plate-8"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 8. Overlapping reductions constrain local gates. A linear system decides whether a gate can exchange the two axes.](pages/page-9.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=9)

<a id="information-plate-9" name="information-plate-9"></a><a name="user-content-information-plate-9"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 9. Two masses of at least three quarters to the power n first fit at length three. Longer witnesses are needed as the noise decreases.](pages/page-10.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=10)

</details>

The guide attributes the capacity claims to the [public project](https://github.com/anadim/information-theory). The examples on [index coding](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/index-coding/manuscript/paper.tex) and [Gaussian detection](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/mimo-ml-detection/paper/paper.tex#L71-L99) can be read independently of those claims.
