#!/usr/bin/env python3
"""Generate the four portfolio summary SVG diagrams under figures/."""

from pathlib import Path
from xml.sax.saxutils import escape

OUT_DIR = Path(__file__).resolve().parent

FONT_SANS = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"

# Refined, light-card palette readable on both GitHub light and dark themes
BG = "#fafbfc"
BORDER = "#d0d7de"
INK = "#1f2328"
MUTED = "#57606a"
LINE = "#8c959f"

BLUE_BG, BLUE_STROKE, BLUE_TXT = "#eef4fc", "#2b5b9e", "#1d3f72"
TEAL_BG, TEAL_STROKE, TEAL_TXT = "#eaf6f3", "#1d6f63", "#144d45"
AMBER_BG, AMBER_STROKE, AMBER_TXT = "#fdf4e7", "#a66314", "#73420a"
PLUM_BG, PLUM_STROKE, PLUM_TXT = "#f4effa", "#6b3fa0", "#492873"
ROSE_BG, ROSE_STROKE, ROSE_TXT = "#fceef1", "#a3324d", "#732035"
SLATE_BG, SLATE_STROKE, SLATE_TXT = "#f3f4f6", "#6e7781", "#32383f"


def svg_header(w: int, h: int, title: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{escape(title)}">
  <title>{escape(title)}</title>
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="{LINE}"/>
    </marker>
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="{BLUE_STROKE}"/>
    </marker>
    <marker id="arrow-teal" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="{TEAL_STROKE}"/>
    </marker>
    <marker id="arrow-amber" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="{AMBER_STROKE}"/>
    </marker>
    <marker id="arrow-plum" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="{PLUM_STROKE}"/>
    </marker>
  </defs>
  <rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" rx="12" fill="{BG}" stroke="{BORDER}" stroke-width="1"/>
'''


def text(x: float, y: float, s: str, size: int = 12, weight: str = "400",
         fill: str = INK, anchor: str = "start", family: str = FONT_SANS,
         style: str = "normal") -> str:
    return (
        f'  <text x="{x}" y="{y}" font-family="{family}" font-size="{size}" '
        f'font-weight="{weight}" font-style="{style}" fill="{fill}" '
        f'text-anchor="{anchor}">{escape(s)}</text>\n'
    )


def box(x: float, y: float, w: float, h: float, fill: str, stroke: str,
        rx: int = 9, sw: float = 1.5, dash: str = "") -> str:
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return (
        f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" '
        f'fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{da}/>\n'
    )


def pill(x: float, y: float, w: float, h: float, label: str, fill: str,
         stroke: str, txt_color: str, size: int = 11) -> str:
    return (
        box(x, y, w, h, fill, stroke, rx=int(h / 2), sw=1)
        + text(x + w / 2, y + h / 2 + 4, label, size=size, weight="600",
               fill=txt_color, anchor="middle")
    )


def build_cubic_ladder() -> str:
    w, h = 880, 290
    s = svg_header(w, h, "Stabilization Ladder for Smooth Complex Cubic Threefolds")
    s += text(28, 34, "Stabilization Ladder for Smooth Complex Cubic Threefolds", size=16, weight="700")
    s += text(28, 54, "One-stabilization irrationality vs. sharp two-variable rationalization", size=12, fill=MUTED)

    # Three stages
    # Stage 0: X
    s += box(28, 82, 235, 142, SLATE_BG, SLATE_STROKE)
    s += pill(44, 96, 118, 22, "LEVEL 0 · 3-FOLD", "#e5e7eb", SLATE_STROKE, SLATE_TXT, 10)
    s += text(44, 144, "X  (smooth cubic 3-fold)", size=14, weight="700")
    s += text(44, 168, "Irrational (Clemens–Griffiths)", size=12, fill=MUTED)
    s += text(44, 190, "A₅ cubic pencil: universally", size=12, fill=MUTED)
    s += text(44, 207, "CH₀-trivial (integral divisors)", size=12, fill=MUTED)

    # Arrow 0 -> 1
    s += f'  <line x1="263" y1="153" x2="312" y2="153" stroke="{BLUE_STROKE}" stroke-width="2" marker-end="url(#arrow-blue)"/>\n'
    s += text(288, 143, "× P¹", size=12, weight="700", fill=BLUE_TXT, anchor="middle")

    # Stage 1: X x P^1
    s += box(316, 82, 255, 142, BLUE_BG, BLUE_STROKE, sw=2)
    s += pill(332, 96, 162, 22, "LEVEL 1 · STILL IRRATIONAL", "#d8e6fa", BLUE_STROKE, BLUE_TXT, 10)
    s += text(332, 144, "X × P¹  (all smooth cubics)", size=14, weight="700", fill=BLUE_TXT)
    s += text(332, 168, "• Irrational ∀ smooth cubic X", size=12, fill=INK)
    s += text(332, 188, "• All 17 rank-1 Fano families settled", size=12, fill=INK)
    s += text(332, 208, "• Birational X×P¹ ≃ Y×P¹ ⇒ H³(X,Q)≅H³(Y,Q)", size=11, fill=INK)

    # Arrow 1 -> 2
    s += f'  <line x1="571" y1="153" x2="620" y2="153" stroke="{TEAL_STROKE}" stroke-width="2" marker-end="url(#arrow-teal)"/>\n'
    s += text(596, 143, "× P¹", size=12, weight="700", fill=TEAL_TXT, anchor="middle")

    # Stage 2: X x P^2
    s += box(624, 82, 228, 142, TEAL_BG, TEAL_STROKE, sw=2)
    s += pill(640, 96, 152, 22, "LEVEL 2 · SHARP RATIONAL", "#d0ece6", TEAL_STROKE, TEAL_TXT, 10)
    s += text(640, 144, "X × P²  (3-param family)", size=14, weight="700", fill=TEAL_TXT)
    s += text(640, 168, "• Exact stabilization level 2", size=12, fill=INK)
    s += text(640, 188, "• Stably rational dP₄: S × A² rational", size=11.5, fill=INK)
    s += text(640, 208, "• ∞ nonbirational Xₜ×P¹ → rational Xₜ×P²", size=10.5, fill=INK)

    # Footer note bar
    s += box(28, 240, 824, 34, "#f3f4f6", BORDER, rx=7, sw=1)
    s += text(440, 261, "Companions:  Hodge-Atom Ledger  ·  Discrepancy-One Flips (ν = 1)  ·  Theta Lattice (rank 130, mod-3 RHL failure)  ·  Framed Monodromy (cond.)", size=10.5, fill=MUTED, anchor="middle")

    s += "</svg>\n"
    return s


def build_clebsch_hub() -> str:
    w, h = 880, 340
    s = svg_header(w, h, "The Clebsch and Order-6 Conference Rigidity Hub")
    s += text(28, 34, "One Marked Six-Axis Carrier, Five Sparse Shadows", size=16, weight="700")
    s += text(28, 54, "Distinct lossy invariants recover the same icosahedral / conference structure (B² = 5I, A₅)", size=12, fill=MUTED)

    cx, cy = 440, 194
    # Center hub
    s += box(cx - 102, cy - 44, 204, 88, AMBER_BG, AMBER_STROKE, rx=14, sw=2.2)
    s += text(cx, cy - 16, "Marked 6-Axis Carrier", size=13, weight="700", fill=AMBER_TXT, anchor="middle")
    s += text(cx, cy + 4, "B² = 5I  ·  A₅ = PSL₂(5)", size=12, weight="600", fill=INK, anchor="middle", family=FONT_MONO)
    s += text(cx, cy + 25, "unique n = 6 conference class", size=11, fill=MUTED, anchor="middle")

    # Five radiating shadow cards
    # Top-left: Deep-hole conic
    s += box(28, 80, 248, 72, BLUE_BG, BLUE_STROKE)
    s += text(42, 102, "1. Deep-Hole Syndrome Locus", size=12, weight="700", fill=BLUE_TXT)
    s += text(42, 121, "Uncovered conic of [6,3,4]₁₁ code", size=11.5, fill=INK)
    s += text(42, 138, "Unique conic-filling 6-arc (q = 11 only)", size=11, fill=MUTED)

    # Bottom-left: Quadratic trades
    s += box(28, 174, 248, 72, BLUE_BG, BLUE_STROKE)
    s += text(42, 196, "2. Strength-2 Quadratic Trade", size=12, weight="700", fill=BLUE_TXT)
    s += text(42, 215, "On conic matchings: only B₃/F₇ & H₃/F₁₁", size=11.2, fill=INK)
    s += text(42, 232, "Signed chordal cubic orients sheets", size=11, fill=MUTED)

    # Bottom-center: Hitchin double cover
    s += box(308, 264, 264, 60, PLUM_BG, PLUM_STROKE)
    s += text(440, 286, "3. Hitchin Incidence Cover", size=12, weight="700", fill=PLUM_TXT, anchor="middle")
    s += text(440, 305, "Stein eq. z² = 5J₀ · 4 operator cubics · Gaunt", size=11, fill=INK, anchor="middle")

    # Top-right: Chordal vs Conference cubics
    s += box(604, 80, 248, 72, PLUM_BG, PLUM_STROKE)
    s += text(618, 102, "4. Chordal vs. Conference Cubics", size=12, weight="700", fill=PLUM_TXT)
    s += text(618, 121, "Non-isomorphic cubics, same carrier", size=11.5, fill=INK)
    s += text(618, 138, "Residual C₂-torsor ≠ global negation", size=11, fill=MUTED)

    # Bottom-right: Conference cuts & Magic codes
    s += box(604, 174, 248, 72, TEAL_BG, TEAL_STROKE)
    s += text(618, 196, "5. Cut Spectra & Cubic-Phase Magic", size=12, weight="700", fill=TEAL_TXT)
    s += text(618, 215, "Cut-constant spec {1/5, 4/5, 4/5} (n = 6)", size=11.5, fill=INK)
    s += text(618, 232, "[[22,10,2]]₁₁ & [[14,6,2]]₇ magic codes", size=11, fill=MUTED)

    # Connecting arrows (shadows <-> hub)
    s += f'  <line x1="276" y1="126" x2="338" y2="168" stroke="{BLUE_STROKE}" stroke-width="1.6" marker-end="url(#arrow-blue)"/>\n'
    s += f'  <line x1="276" y1="208" x2="338" y2="198" stroke="{BLUE_STROKE}" stroke-width="1.6" marker-end="url(#arrow-blue)"/>\n'
    s += f'  <line x1="440" y1="264" x2="440" y2="238" stroke="{PLUM_STROKE}" stroke-width="1.6" marker-end="url(#arrow-plum)"/>\n'
    s += f'  <line x1="604" y1="126" x2="542" y2="168" stroke="{PLUM_STROKE}" stroke-width="1.6" marker-end="url(#arrow-plum)"/>\n'
    s += f'  <line x1="542" y1="198" x2="604" y2="208" stroke="{TEAL_STROKE}" stroke-width="1.6" marker-end="url(#arrow-teal)"/>\n'

    # Twin note bottom-left
    s += box(28, 268, 248, 52, SLATE_BG, BORDER, rx=7, sw=1)
    s += text(42, 289, "q = 13 Twin: Passant-Line Code", size=11.5, weight="600", fill=INK)
    s += text(42, 307, "364 min-words recover PG(2,13) + conic", size=11, fill=MUTED)

    s += "</svg>\n"
    return s


def build_grs_shells() -> str:
    w, h = 880, 280
    s = svg_header(w, h, "High-Weight Coset Shells of Point-Deleted GRS/EGRS Codes")
    s += text(28, 34, "Complete High-Weight Coset Shells of Point-Deleted GRS / EGRS Codes", size=16, weight="700")
    s += text(28, 54, "Evaluation set S = P¹(Fq) \\ A (|A| = s), redundancy r ≥ 6, every characteristic, q ≥ 6(r+s) − 16 + ⌊2√(6(r+s)−18)⌋", size=11.5, fill=MUTED)

    # Nested horizontal shell bands (left: concentric visual, right: exact dictionary)
    # Outer shell
    s += box(28, 76, 360, 182, ROSE_BG, ROSE_STROKE, rx=14, sw=1.8)
    s += text(44, 99, "WEIGHT r SHELL  (s > 0 · covering radius)", size=11.5, weight="700", fill=ROSE_TXT)
    s += text(44, 117, "s omitted curve points  →  MDS extensions", size=11.5, fill=INK)

    # Middle shell
    s += box(44, 130, 328, 116, AMBER_BG, AMBER_STROKE, rx=11, sw=1.8)
    s += text(60, 152, "WEIGHT r − 1 SHELL  (NMDS extensions)", size=11.5, weight="700", fill=AMBER_TXT)
    s += text(60, 170, "Tangents · conjugate secants · interior A-secants", size=11, fill=INK)
    s += text(60, 186, "+ binary Lucas carrier (r ∈ {6,7}, q = 2ᵉ, e odd)", size=11, fill=AMBER_TXT)

    # Inner bulk
    s += box(60, 198, 296, 38, TEAL_BG, TEAL_STROKE, rx=8, sw=1.5)
    s += text(208, 221, "BULK: WEIGHT ≤ r − 2  (defect ≥ 2)", size=11.5, weight="700", fill=TEAL_TXT, anchor="middle")

    # Right side: Proof mechanism pipeline
    s += text(420, 96, "Proof Mechanism (Arbitrary Redundancy r ≥ 6)", size=13, weight="700", fill=INK)

    steps = [
        ("1. Hankel Kernel", "Weight ≤ r−2 witness (roots in S) ⇔ split form in 2-row Hankel kernel", BLUE_BG, BLUE_STROKE, BLUE_TXT),
        ("2. Simultaneous Contraction", "Polar contraction collapses r − 5 markers to a terminal cubic pencil", PLUM_BG, PLUM_STROKE, PLUM_TXT),
        ("3. Exact Genus-1 Count", "#Y = 6N + 3d₂ + d₃ constructs split witnesses off catalecticant rank-2", TEAL_BG, TEAL_STROKE, TEAL_TXT),
    ]
    y = 108
    for title, desc, bg, st, tc in steps:
        s += box(420, y, 432, 44, bg, st, rx=8, sw=1.4)
        s += text(434, y + 18, title, size=12, weight="700", fill=tc)
        s += text(434, y + 35, desc, size=11, fill=INK)
        y += 53

    # Connecting arrows between steps
    s += f'  <line x1="636" y1="152" x2="636" y2="161" stroke="{LINE}" stroke-width="1.5" marker-end="url(#arrow)"/>\n'
    s += f'  <line x1="636" y1="205" x2="636" y2="214" stroke="{LINE}" stroke-width="1.5" marker-end="url(#arrow)"/>\n'

    s += "</svg>\n"
    return s


def build_mds_css_trichotomy() -> str:
    w, h = 880, 290
    s = svg_header(w, h, "Exact Transversal Logical Groups of Quantum MDS–CSS Codes")
    s += text(28, 34, "Exact Transversal Logical Groups of Quantum MDS–CSS Codes", size=16, weight="700")
    s += text(28, 54, "Linear [2m, m, m+1]_q MDS code (q = pᵉ, m ≥ 2) → cross-ratio field K_C, d = [F_q : K_C]", size=12, fill=MUTED)

    # Left input node
    s += box(28, 108, 206, 108, SLATE_BG, SLATE_STROKE, rx=10, sw=1.6)
    s += text(131, 134, "MDS–CSS Code C", size=13.5, weight="700", anchor="middle")
    s += text(131, 156, "Additive conductor", size=11.5, fill=MUTED, anchor="middle")
    s += text(131, 174, "Galois-sector split over K_C", size=11.5, fill=INK, anchor="middle")
    s += text(131, 198, "Odd prime q: Cond(C,C⊥)=(C⋆²)⊥", size=9.6, fill=BLUE_TXT, anchor="middle", family=FONT_MONO)

    # Three branch cards
    branches = [
        (78, "Zero Type", "C⊥ not diag.-equiv. to any C^σ", "GL_d(K_C)   [odd prime q: split torus T]", BLUE_BG, BLUE_STROKE, BLUE_TXT, "arrow-blue"),
        (146, "Euclidean Type", "C⊥ diagonally equivalent to C", "Sp_2d(K_C)  [odd prime q: SL₂(q)]", TEAL_BG, TEAL_STROKE, TEAL_TXT, "arrow-teal"),
        (214, "Hermitian Type", "C⊥ diag.-equiv. to C^τ (fixed K₀ ⊂ K_C)", "GU_2d(K₀)   [min: hexacode / F₄]", PLUM_BG, PLUM_STROKE, PLUM_TXT, "arrow-plum"),
    ]
    for by, btitle, bcond, bgrp, bg, st, tc, arr in branches:
        s += box(284, by, 326, 56, bg, st, rx=9, sw=1.6)
        s += text(296, by + 20, btitle, size=12, weight="700", fill=tc)
        s += text(396, by + 20, bcond, size=10.5, fill=MUTED)
        s += text(296, by + 42, bgrp, size=11.5, weight="600", fill=INK, family=FONT_MONO)
        # Left -> branch
        s += f'  <path d="M 234 162 C 258 162, 260 {by + 28}, 282 {by + 28}" fill="none" stroke="{st}" stroke-width="1.6" marker-end="url(#{arr})"/>\n'
        # Branch -> right
        s += f'  <path d="M 610 {by + 28} C 630 {by + 28}, 632 162, 650 162" fill="none" stroke="{st}" stroke-width="1.6" marker-end="url(#{arr})"/>\n'

    # Right output node
    s += box(652, 104, 200, 116, AMBER_BG, AMBER_STROKE, rx=10, sw=2)
    s += text(752, 130, "Exact Logical Group", size=13.5, weight="700", fill=AMBER_TXT, anchor="middle")
    s += text(752, 152, "Full preimage in", size=11.5, fill=INK, anchor="middle")
    s += text(752, 169, "projective Clifford group", size=11.5, fill=INK, anchor="middle")
    s += box(666, 182, 172, 26, "#fff8eb", AMBER_STROKE, rx=6, sw=1)
    s += text(752, 199, "AME rigidity ⇒ no non-Clifford", size=10.5, weight="600", fill=AMBER_TXT, anchor="middle")

    s += "</svg>\n"
    return s


def main() -> None:
    outputs = {
        "cubic-stabilization-ladder.svg": build_cubic_ladder(),
        "clebsch-rigidity-hub.svg": build_clebsch_hub(),
        "grs-coset-shells.svg": build_grs_shells(),
        "mds-css-trichotomy.svg": build_mds_css_trichotomy(),
    }
    for name, content in outputs.items():
        path = OUT_DIR / name
        path.write_text(content, encoding="utf-8")
        print(f"wrote {path.name} ({len(content)} bytes)")


if __name__ == "__main__":
    main()
