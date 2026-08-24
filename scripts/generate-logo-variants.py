#!/usr/bin/env python3
"""
Generate web-ready logo variants from the raw brand PNG.

INTERIM TOOL. The raw asset we were given is a flattened raster with the ivory
linen backdrop baked in and no vector source. This script recovers an alpha
channel from it so the logo can sit on the hero video and on solid sections.
It is a stopgap for the Phase 1 demo — replace all three outputs the moment the
client supplies a proper vector (SVG) logo, and delete this script with them.

How it works: the backdrop is a near-uniform linen (~#F8F6F2) and the wordmark
is navy + gold, so background and glyph separate cleanly by colour distance
(measured on the real file: >99% of background pixels sit under distance 30,
glyph pixels sit at 180+). Alpha is a smoothstep ramp across that gap, which
keeps the original anti-aliasing instead of producing a hard-edged cutout.

Usage (needs Pillow + numpy, which are NOT project dependencies -- install them
ad hoc, this is not part of the build):

    python scripts/generate-logo-variants.py
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
SOURCE = REPO_ROOT / "brand logo.png"
OUT_DIR = REPO_ROOT / "frontend" / "src" / "assets"

# Colour-distance ramp separating linen backdrop from glyph, measured from the
# source file's own histogram. The linen is *textured*, so its pixels spread out
# to distance ~60 rather than clustering at 0 — LO has to clear that noise floor
# or the weave itself survives as faint speckle in the alpha channel. Real glyph
# pixels sit at 180+, and the 60..140 band holds only genuine anti-aliased
# edges (~0.1% of the image), which is what the ramp is for.
ALPHA_LO = 60.0
ALPHA_HI = 140.0

# Transparent padding kept around the trimmed wordmark, in source pixels.
TRIM_PADDING = 6

# Output width. The navbar renders the mark ~115px wide; 900px covers a ~300px
# display at 3x DPR, which is the largest use we expect before the vector lands.
OUTPUT_WIDTH = 900

INK = (0x2B, 0x2B, 0x2B)  # --kf-ink
CREAM = (0xF8, 0xF5, 0xF0)  # --kf-cream-on-dark


def estimate_background(rgb: np.ndarray) -> np.ndarray:
    """Median of the four corner patches — the backdrop, free of any glyph."""
    h, w, _ = rgb.shape
    k = max(8, min(h, w) // 32)
    corners = np.concatenate(
        [
            rgb[:k, :k].reshape(-1, 3),
            rgb[:k, w - k :].reshape(-1, 3),
            rgb[h - k :, :k].reshape(-1, 3),
            rgb[h - k :, w - k :].reshape(-1, 3),
        ]
    )
    return np.median(corners, axis=0)


def build_alpha(rgb: np.ndarray, bg: np.ndarray) -> np.ndarray:
    """Smoothstep alpha from colour distance to the backdrop. Range 0..1."""
    distance = np.sqrt(((rgb - bg) ** 2).sum(axis=-1))
    t = np.clip((distance - ALPHA_LO) / (ALPHA_HI - ALPHA_LO), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def trim_box(alpha: np.ndarray, padding: int) -> tuple[int, int, int, int]:
    """Bounding box of everything meaningfully opaque, plus padding."""
    ys, xs = np.where(alpha > 0.15)
    if len(xs) == 0:
        raise SystemExit("No glyph pixels found — check the alpha thresholds.")
    h, w = alpha.shape
    return (
        max(0, int(xs.min()) - padding),
        max(0, int(ys.min()) - padding),
        min(w, int(xs.max()) + 1 + padding),
        min(h, int(ys.max()) + 1 + padding),
    )


def resize_rgba(rgba: Image.Image, width: int) -> Image.Image:
    """
    Resize through premultiplied alpha, so transparent pixels can't bleed their
    colour into the edges of the glyph.
    """
    arr = np.array(rgba).astype(np.float32)
    a = arr[..., 3:4] / 255.0
    premultiplied = np.concatenate([arr[..., :3] * a, arr[..., 3:4]], axis=-1)

    height = round(rgba.height * width / rgba.width)
    small = np.array(
        Image.fromarray(premultiplied.round().clip(0, 255).astype(np.uint8), "RGBA").resize(
            (width, height), Image.LANCZOS
        )
    ).astype(np.float32)

    a_small = small[..., 3:4] / 255.0
    rgb = np.divide(small[..., :3], a_small, out=np.zeros_like(small[..., :3]), where=a_small > 0)
    out = np.concatenate([rgb, small[..., 3:4]], axis=-1)
    return Image.fromarray(out.round().clip(0, 255).astype(np.uint8), "RGBA")


def save(img: Image.Image, name: str) -> None:
    """
    Palette-quantise before writing. Almost all the weight in these files is the
    alpha channel, so posterising RGB barely helps (measured: 121-158 KB) while
    an octree palette that folds RGB and alpha together lands at ~41 KB. Cost is
    a mean alpha error of 0.7/255 on anti-aliased edges, invisible at any size
    we render this.
    """
    path = OUT_DIR / name
    quantised = img.quantize(colors=256, method=Image.Quantize.FASTOCTREE)
    quantised.save(path, "PNG", optimize=True)
    print(f"  {name:<24} {img.width}x{img.height}  {path.stat().st_size / 1024:7.1f} KB")


def main() -> int:
    if not SOURCE.exists():
        raise SystemExit(f"Source not found: {SOURCE}")
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    source = Image.open(SOURCE).convert("RGB")
    rgb = np.array(source).astype(np.float32)
    bg = estimate_background(rgb)
    alpha = build_alpha(rgb, bg)
    print(f"source {source.width}x{source.height}, backdrop rgb{tuple(bg.astype(int))}")

    # Sanity check: if the backdrop survived anywhere, the ramp is set too low.
    corner_max = max(
        alpha[:20, :20].max(), alpha[:20, -20:].max(), alpha[-20:, :20].max(), alpha[-20:, -20:].max()
    )
    print(f"backdrop residue: corner alpha max {corner_max:.4f}, opaque pixels {(alpha > 0.5).mean():.2%}")
    if corner_max > 0.001:
        raise SystemExit("Backdrop is not fully transparent — raise ALPHA_LO.")

    left, top, right, bottom = trim_box(alpha, TRIM_PADDING)
    print(f"trimmed to {right - left}x{bottom - top} (from {source.width}x{source.height})")
    rgb = rgb[top:bottom, left:right]
    alpha = alpha[top:bottom, left:right]
    a3 = alpha[..., None]

    # Full-colour transparent variant. Each edge pixel is a blend of glyph over
    # backdrop, so un-blend it (P = aC + (1-a)B  ->  C = (P - (1-a)B) / a) to
    # recover the true glyph colour and avoid an ivory fringe.
    recovered = np.divide(rgb - (1.0 - a3) * bg, a3, out=rgb.copy(), where=a3 > 0.004)
    colour = np.concatenate([recovered.clip(0, 255), a3 * 255.0], axis=-1)
    colour_img = Image.fromarray(colour.round().astype(np.uint8), "RGBA")

    print("writing:")
    save(resize_rgba(colour_img, OUTPUT_WIDTH), "logo-color.png")

    # Monochrome variants: constant RGB, so only the alpha needs resampling and
    # there is no colour to bleed.
    alpha_img = Image.fromarray((alpha * 255.0).round().astype(np.uint8), "L")
    height = round(alpha_img.height * OUTPUT_WIDTH / alpha_img.width)
    alpha_small = alpha_img.resize((OUTPUT_WIDTH, height), Image.LANCZOS)

    for name, tint in (("logo-ink.png", INK), ("logo-cream.png", CREAM)):
        flat = Image.new("RGBA", alpha_small.size, (*tint, 0))
        flat.putalpha(alpha_small)
        save(flat, name)

    # ---- Wordmark-only crop -------------------------------------------------
    # The navbar renders the logo ~48px tall, where the "TRADITION IN STYLE"
    # tagline is far too small to read and just muddies the mark. Split the
    # lockup into its text bands by finding the empty rows between them, then
    # keep everything above the last band.
    row_weight = alpha.sum(axis=1)
    filled = row_weight > row_weight.max() * 0.01
    bands, start = [], None
    for y, on in enumerate(filled):
        if on and start is None:
            start = y
        elif not on and start is not None:
            bands.append((start, y))
            start = None
    if start is not None:
        bands.append((start, len(filled)))
    print(f"text bands (y ranges): {bands}")
    if len(bands) < 2:
        raise SystemExit("Could not separate wordmark from tagline.")

    cut = bands[-1][0] - TRIM_PADDING
    wm_alpha = alpha[:cut]
    xs = np.where(wm_alpha.max(axis=0) > 0.15)[0]
    wm_alpha = wm_alpha[:, max(0, xs.min() - TRIM_PADDING) : xs.max() + 1 + TRIM_PADDING]
    print(f"wordmark {wm_alpha.shape[1]}x{wm_alpha.shape[0]} (tagline dropped)")

    wm_img = Image.fromarray((wm_alpha * 255.0).round().astype(np.uint8), "L")
    wm_h = round(wm_img.height * OUTPUT_WIDTH / wm_img.width)
    wm_small = wm_img.resize((OUTPUT_WIDTH, wm_h), Image.LANCZOS)
    for name, tint in (("logo-wordmark-ink.png", INK), ("logo-wordmark-cream.png", CREAM)):
        flat = Image.new("RGBA", wm_small.size, (*tint, 0))
        flat.putalpha(wm_small)
        save(flat, name)

    return 0


if __name__ == "__main__":
    sys.exit(main())
