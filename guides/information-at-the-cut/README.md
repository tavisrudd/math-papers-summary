<a id="we-extend-the-test-for-coordinate-projections-to-noisy-receivers"></a>

# The up-set test for noisy channels

[Open the PDF](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf) · [Our preprints](../../README.md) · [Common threads](../../THREADS.md)

Can making two blocks independent lower a weighted sum of output entropies? Our [channel preprint](https://github.com/tavisrudd/channel-information-profiles) extends the [up-set test for single-letter optimality](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/positive-results/proofs/13-universal-single-letter-test.md#L13-L83) to noisy receivers. Once we know the receiver order, one minimum cut tests every block length.

The original projection test is a separate positive result in the project Dimitris Papailiopoulos announced. Our extension does not address the [uncomputability of channel capacity](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/paper/paper.tex#L76-L89).

## Three parts

1. **[The direct connection · plates 1–4](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2)**. For a fixed list of receivers, the less noisy order determines the sharp bound per shared bit. [Follow the channel proof](https://tavisrudd.github.io/channel-information-profiles/visual_proof/guide.pdf).
2. **[Related preprints · plates 5–11, optional](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=6)**. Our earlier work on [repair](https://github.com/tavisrudd/repair-prices), [sample skewness](https://github.com/tavisrudd/skewness-distribution) and [quantum gates](https://github.com/tavisrudd/mds-css-transversal-groups) asks what partial information reveals. Our later [verification preprint](https://github.com/tavisrudd/ame-verification) asks how best to divide nine inspections among four registers.
3. **[Back to channels · plates 12–14](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=13)**. [Go straight to the algorithm](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=14) or see why [sending one private bit](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=15) can take exponentially many channel uses.

## Visual companion

The cover compares two receivers reading the same bit. The first reports it exactly. The second flips it with probability one quarter. [Open the full guide](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf).

[![Cover. A projection reads the middle bit exactly. A noisy receiver flips it with probability one quarter.](pages/page-1.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf)

<p>
<a id="information-thumbnails" name="information-thumbnails"></a><a name="user-content-information-thumbnails"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2"><img src="pages/page-2.png" width="55" alt="Go to Information plate 1"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=3"><img src="pages/page-3.png" width="55" alt="Go to Information plate 2"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=4"><img src="pages/page-4.png" width="55" alt="Go to Information plate 3"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=5"><img src="pages/page-5.png" width="55" alt="Go to Information plate 4"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=6"><img src="pages/page-6.png" width="55" alt="Go to Information plate 5"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=7"><img src="pages/page-7.png" width="55" alt="Go to Information plate 6"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=8"><img src="pages/page-8.png" width="55" alt="Go to Information plate 7"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=9"><img src="pages/page-9.png" width="55" alt="Go to Information plate 8"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=10"><img src="pages/page-10.png" width="55" alt="Go to Information plate 9"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=11"><img src="pages/page-11.png" width="55" alt="Go to Information plate 10"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=12"><img src="pages/page-12.png" width="55" alt="Go to Information plate 11"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=13"><img src="pages/page-13.png" width="55" alt="Go to Information plate 12"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=14"><img src="pages/page-14.png" width="55" alt="Go to Information plate 13"></a>
<a href="https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=15"><img src="pages/page-15.png" width="55" alt="Go to Information plate 14"></a>
</p>

<details>
<summary><strong>Show or hide all 14 plates</strong></summary>

<a id="information-plate-1" name="information-plate-1"></a><a name="user-content-information-plate-1"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 1. The direct connection. The projection test decides when splitting a block can lower the score. The extension allows noisy receivers.](pages/page-2.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=2)

<a id="information-plate-2" name="information-plate-2"></a><a name="user-content-information-plate-2"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 2. The capacity question ranges over tables of increasing size. The entropy test replaces a joint input law by the product of its block marginals.](pages/page-3.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=3)

<a id="information-plate-3" name="information-plate-3"></a><a name="user-content-information-plate-3"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 3. The increase in output entropy equals the mutual information across the split. Selecting a coordinate forces every projection that contains it.](pages/page-4.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=4)

<a id="information-plate-4" name="information-plate-4"></a><a name="user-content-information-plate-4"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 4. The triangle has corner gains 1, 2 and 0. Each intended receiver can decode a row of shares while each excluded receiver misses a column.](pages/page-5.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=5)

<a id="information-plate-5" name="information-plate-5"></a><a name="user-content-information-plate-5"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 5. Optional related preprints. Partial information in index coding, sign detection and quantum verification.](pages/page-6.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=6)

<a id="information-plate-6" name="information-plate-6"></a><a name="user-content-information-plate-6"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 6. The XOR of three bits serves three receivers. Losing one known bit raises the minimum broadcast length from one bit to two.](pages/page-7.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=7)

<a id="information-plate-7" name="information-plate-7"></a><a name="user-content-information-plate-7"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 7. Two local helpers recover the target for five units. Without either one, the outside helper costs six.](pages/page-8.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=8)

<a id="information-plate-8" name="information-plate-8"></a><a name="user-content-information-plate-8"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 8. Centering removes the shift shared by all the Gaussian projections when every guessed sign is reversed.](pages/page-9.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=9)

<a id="information-plate-9" name="information-plate-9"></a><a name="user-content-information-plate-9"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 9. Ten opposite pairs of stationary directions locate the critical value at zero for the skewness of six normal readings.](pages/page-10.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=10)

<a id="information-plate-10" name="information-plate-10"></a><a name="user-content-information-plate-10"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 10. The nullity of a linear system determines whether fixed-site transversal gates can exchange the logical Pauli axes.](pages/page-11.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=11)

<a id="information-plate-11" name="information-plate-11"></a><a name="user-content-information-plate-11"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 11. With nine available sites, mixing two full inspections and three partial inspections equalizes the two worst-case miss probabilities.](pages/page-12.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=12)

<a id="information-plate-12" name="information-plate-12"></a><a name="user-content-information-plate-12"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 12. Back to channels. Testing every split by a minimum cut and asking how many channel uses perfect privacy requires.](pages/page-13.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=13)

<a id="information-plate-13" name="information-plate-13"></a><a name="user-content-information-plate-13"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 13. The minimum cut selects an upper set. If no split loses score, splitting off one letter at a time proves that independent repetition is optimal.](pages/page-14.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=14)

<a id="information-plate-14" name="information-plate-14"></a><a name="user-content-information-plate-14"></a>[↑ Thumbnails](#user-content-information-thumbnails)

[![Plate 14. For flip probability one quarter the two required masses first fit at length three. Exact privacy can require exponentially many channel uses.](pages/page-15.png)](https://tavisrudd.github.io/math-papers-summary/guides/information-at-the-cut/guide.pdf#page=15)

</details>

The guide attributes the capacity claims to the [public project](https://github.com/anadim/information-theory). The examples on [index coding](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/multi-user-channels/index-coding/manuscript/paper.tex) and [Gaussian detection](https://github.com/anadim/information-theory/blob/afdd40a1ec3bff310383716546e023a02926839b/mimo-ml-detection/paper/paper.tex#L71-L99) can be read independently of those claims.
