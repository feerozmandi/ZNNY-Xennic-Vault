#!/usr/bin/env python3
"""چیدمان متن روی کمان دایره با شکل‌دهی صحیح حروف فارسی (HarfBuzz).

خروجی: یک <g> SVG شامل مسیر گلیف‌ها. هیچ متنی به‌صورت <text> رها نمی‌شود تا
شکل‌دهی (اتصال حروف) و جهت راست‌به‌چپ دقیقاً مطابق فونت رسمی باقی بماند.
"""
import argparse
import math
import os
import tempfile

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--font", required=True)
    ap.add_argument("--text", required=True)
    ap.add_argument("--size", type=float, required=True, help="اندازهٔ فونت (واحد کاربر)")
    ap.add_argument("--radius", type=float, required=True, help="شعاع خط مبنا")
    ap.add_argument("--cx", type=float, default=0)
    ap.add_argument("--cy", type=float, default=0)
    ap.add_argument("--center", type=float, default=0, help="زاویهٔ مرکز متن، درجه ساعت‌گرد از ۱۲")
    ap.add_argument("--side", choices=["top", "bottom"], default="top")
    ap.add_argument("--tracking", type=float, default=0)
    ap.add_argument("--anchor", choices=["start", "middle", "end"], default="middle")
    args = ap.parse_args()

    font = TTFont(args.font)
    glyph_set = font.getGlyphSet()
    upem = font["head"].unitsPerEm

    # HarfBuzz روی TTF خام مطمئن‌تر کار می‌کند؛ woff2 را به TTF موقت تبدیل می‌کنیم.
    with tempfile.TemporaryDirectory() as td:
        ttf = os.path.join(td, "font.ttf")
        font.flavor = None
        font.save(ttf)
        blob = hb.Blob.from_file_path(ttf)
        face = hb.Face(blob)
        hbfont = hb.Font(face)
        buf = hb.Buffer()
        buf.add_str(args.text)
        buf.guess_segment_properties()
        hb.shape(hbfont, buf, {"kern": True, "liga": True})
        infos = list(buf.glyph_infos)
        positions = list(buf.glyph_positions)

    scale = args.size / upem
    items = []
    x = 0.0
    for info, pos in zip(infos, positions):
        name = font.getGlyphName(info.codepoint)
        items.append((name, x + pos.x_offset * scale, -pos.y_offset * scale))
        x += pos.x_advance * scale + args.tracking
    total = (x - args.tracking) if items else 0.0

    if args.anchor == "start":
        start = 0.0
    elif args.anchor == "end":
        start = total
    else:
        start = total / 2.0

    r = args.radius
    out = [f'<g transform="translate({args.cx},{args.cy})" fill="currentColor" stroke="none">']
    for name, gx, gy in items:
        d = gx - start
        if args.side == "top":
            theta = math.radians(args.center) + d / r
            rot = math.degrees(theta)
        else:
            theta = math.radians(args.center) - d / r
            rot = math.degrees(theta) - 180.0
        px = r * math.sin(theta)
        py = -r * math.cos(theta)
        pen = SVGPathPen(glyph_set)
        glyph_set[name].draw(pen)
        out.append(
            f'<path transform="translate({px:.3f},{py:.3f}) rotate({rot:.3f}) '
            f'scale({scale:.5f},{-scale:.5f})" d="{pen.getCommands()}"/>'
        )
    out.append("</g>")
    print("".join(out))


if __name__ == "__main__":
    main()
