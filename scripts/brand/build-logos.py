"""
Builds the NextGen logo concepts as SVGs with text converted to outlines (Geist).
Run:  python3 scripts/brand/build-logos.py   (needs fonttools + brotli)
"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = os.path.join(ROOT, "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2")
OUT = os.path.join(ROOT, "public/brand")

CHAR = "#202426"
EMER = "#10B981"
OFF = "#F7F8F6"
MUTED_L = "#59625F"
MUTED_D = "#A7B0AC"

_fonts = {}
def font(w):
    if w not in _fonts:
        _fonts[w] = instantiateVariableFont(TTFont(FONT), {"wght": w})
    return _fonts[w]

def text_path(s, size, weight, tracking=0.0, x=0.0, baseline=0.0):
    """Return (svg path d, advance width) for string s at font-size `size`."""
    f = font(weight)
    upm = f["head"].unitsPerEm
    scale = size / upm
    cmap = f.getBestCmap()
    gs = f.getGlyphSet()
    hmtx = f["hmtx"]
    pen = SVGPathPen(gs)
    cx = x
    for i, ch in enumerate(s):
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (scale, 0, 0, -scale, cx, baseline))
        gs[g].draw(tp)
        cx += hmtx[g][0] * scale
        if i < len(s) - 1:
            cx += tracking * size
    return pen.getCommands(), cx - x

def cap_height(size, weight=600):
    f = font(weight)
    return f["OS/2"].sCapHeight * size / f["head"].unitsPerEm

# ---------- Marks (32-unit grid) ----------
def mark_a(ink, accent=EMER):
    return (f'<rect x="5" y="9" width="5" height="18" rx="1" fill="{ink}"/>'
            f'<path d="M5 9h5l12 14v4h-5L5 13z" fill="{ink}"/>'
            f'<rect x="22" y="5" width="5" height="18" rx="1" fill="{accent}"/>')

def mark_b(ink, accent=EMER):
    # Open "G" aperture with an emerald spark where the circle opens
    return (f'<path d="M24.2 9.6A10.5 10.5 0 1 0 26.5 16H17" fill="none" stroke="{ink}" stroke-width="4.6" stroke-linecap="butt"/>'
            f'<rect x="23.5" y="3" width="5.5" height="5.5" rx="1" fill="{accent}"/>')

def mark_c(ink, accent=EMER):
    return (f'<rect x="4" y="16.5" width="11.5" height="11.5" rx="2.2" fill="{ink}"/>'
            f'<rect x="4" y="4" width="11.5" height="11.5" rx="2.2" fill="{ink}"/>'
            f'<rect x="17" y="16.5" width="11.5" height="11.5" rx="2.2" fill="{ink}"/>'
            f'<rect x="19" y="2" width="11.5" height="11.5" rx="2.2" fill="{accent}"/>')

MARKS = {"a": mark_a, "b": mark_b, "c": mark_c}

def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')

def g(mark_svg, x, y, s):
    return f'<g transform="translate({x:.2f} {y:.2f}) scale({s / 32:.4f})">{mark_svg}</g>'

def lockups(concept, tone):
    ink = CHAR if tone == "light" else OFF
    muted = MUTED_L if tone == "light" else MUTED_D
    m = MARKS[concept](ink)
    bg = "" if tone == "light" else ""
    out = {}
    if concept == "a":
        size = 30
        p1, w1 = text_path("NextGen", size, 620, -0.03, 0, 0)
        p2, w2 = text_path("Intelligence", size, 400, -0.02, 0, 0)
        ch = cap_height(size)
        icon = 40; gap = 14; space = 8
        H = 48; base = (H + ch) / 2
        x1 = icon + gap
        d1, _ = text_path("NextGen", size, 620, -0.03, x1, base)
        d2, _ = text_path("Intelligence", size, 400, -0.02, x1 + w1 + space, base)
        W = x1 + w1 + space + w2 + 2
        body = g(m, 0, (H - icon) / 2, icon) + f'<path d="{d1}" fill="{ink}"/><path d="{d2}" fill="{muted}"/>'
        out["horizontal"] = svg(W, H, body, "NextGen Intelligence")
        # stacked
        sz1, sz2 = 34, 15
        _, sw1 = text_path("NextGen", sz1, 620, -0.03)
        _, sw2 = text_path("INTELLIGENCE", sz2, 500, 0.18)
        W2 = max(sw1, sw2, 72) + 4
        ic = 64
        d1, _ = text_path("NextGen", sz1, 620, -0.03, (W2 - sw1) / 2, ic + 22 + cap_height(sz1))
        d2, _ = text_path("INTELLIGENCE", sz2, 500, 0.18, (W2 - sw2) / 2, ic + 22 + cap_height(sz1) + 12 + cap_height(sz2, 500))
        H2 = ic + 22 + cap_height(sz1) + 12 + cap_height(sz2, 500) + 2
        body = g(m, (W2 - ic) / 2, 0, ic) + f'<path d="{d1}" fill="{ink}"/><path d="{d2}" fill="{muted}"/>'
        out["stacked"] = svg(W2, H2, body, "NextGen Intelligence")
    elif concept == "b":
        size = 30
        _, w1 = text_path("nextgen", size, 640, -0.035)
        icon = 40; gap = 12; H = 48
        xh = font(640)["OS/2"].sxHeight * size / 1000
        base = H / 2 + xh / 2 + 1
        d1, _ = text_path("nextgen", size, 640, -0.035, icon + gap, base)
        _, w2 = text_path("intelligence", size, 380, -0.02)
        d2, _ = text_path("intelligence", size, 380, -0.02, icon + gap + w1 + 7, base)
        W = icon + gap + w1 + 7 + w2 + 2
        body = g(m, 0, (H - icon) / 2, icon) + f'<path d="{d1}" fill="{ink}"/><path d="{d2}" fill="{muted}"/>'
        out["horizontal"] = svg(W, H, body, "nextgen intelligence")
        sz = 32
        _, sw1 = text_path("nextgen", sz, 640, -0.035)
        _, sw2 = text_path("intelligence", sz * 0.55, 420, 0.02)
        W2 = max(sw1, sw2, 64) + 4; ic = 64
        d1, _ = text_path("nextgen", sz, 640, -0.035, (W2 - sw1) / 2, ic + 40)
        d2, _ = text_path("intelligence", sz * 0.55, 420, 0.02, (W2 - sw2) / 2, ic + 64)
        body = g(m, (W2 - ic) / 2, 0, ic) + f'<path d="{d1}" fill="{ink}"/><path d="{d2}" fill="{muted}"/>'
        out["stacked"] = svg(W2, ic + 70, body, "nextgen intelligence")
    else:
        s1, s2 = 24, 10.5
        _, w1 = text_path("NEXTGEN", s1, 640, 0.06)
        _, w2 = text_path("INTELLIGENCE", s2, 520, 0.36)
        icon = 44; gap = 14; H = 48
        c1, c2 = cap_height(s1), cap_height(s2, 520)
        top = (H - (c1 + 7 + c2)) / 2
        d1, _ = text_path("NEXTGEN", s1, 640, 0.06, icon + gap, top + c1)
        d2, _ = text_path("INTELLIGENCE", s2, 520, 0.36, icon + gap, top + c1 + 7 + c2)
        W = icon + gap + max(w1, w2) + 2
        body = g(m, 0, (H - icon) / 2, icon) + f'<path d="{d1}" fill="{ink}"/><path d="{d2}" fill="{muted}"/>'
        out["horizontal"] = svg(W, H, body, "NextGen Intelligence")
        W2 = max(w1, w2, 64) * 1.25 + 4; ic = 64
        d1, sw1 = text_path("NEXTGEN", s1 * 1.25, 640, 0.06)
        d1, _ = text_path("NEXTGEN", s1 * 1.25, 640, 0.06, (W2 - sw1) / 2, ic + 22 + cap_height(s1 * 1.25))
        _, sw2 = text_path("INTELLIGENCE", s2 * 1.25, 520, 0.36)
        d2, _ = text_path("INTELLIGENCE", s2 * 1.25, 520, 0.36, (W2 - sw2) / 2, ic + 22 + cap_height(s1 * 1.25) + 10 + cap_height(s2 * 1.25, 520))
        H2 = ic + 22 + cap_height(s1 * 1.25) + 10 + cap_height(s2 * 1.25, 520) + 2
        body = g(m, (W2 - ic) / 2, 0, ic) + f'<path d="{d1}" fill="{ink}"/><path d="{d2}" fill="{muted}"/>'
        out["stacked"] = svg(W2, H2, body, "NextGen Intelligence")
    out["icon"] = svg(32, 32, m, "NextGen")
    return out

def app_icon(concept, size=512, radius=0.22):
    m = MARKS[concept](OFF)
    pad = size * 0.2
    return svg(size, size,
               f'<rect width="{size}" height="{size}" rx="{size * radius:.1f}" fill="{CHAR}"/>' + g(m, pad, pad, size - 2 * pad),
               "NextGen")

def main():
    for c in "abc":
        d = os.path.join(OUT, "concepts", c)
        os.makedirs(d, exist_ok=True)
        for tone in ("light", "dark"):
            for kind, s in lockups(c, tone).items():
                open(os.path.join(d, f"{kind}-{tone}.svg"), "w").write(s)
        open(os.path.join(d, "app-icon.svg"), "w").write(app_icon(c))
    # Recommended identity (Concept A) — production-ready files
    for tone in ("light", "dark"):
        for kind, s in lockups("a", tone).items():
            open(os.path.join(OUT, f"nextgen-{kind}-{tone}.svg"), "w").write(s)
    open(os.path.join(OUT, "nextgen-app-icon.svg"), "w").write(app_icon("a"))
    open(os.path.join(ROOT, "public/favicon.svg"), "w").write(app_icon("a", 32, 0.22))
    print("written to", OUT)

if __name__ == "__main__":
    main()
