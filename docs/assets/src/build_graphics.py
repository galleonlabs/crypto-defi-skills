#!/usr/bin/env python3
"""Build the README's SVG graphics from the repository's packs.

Writes docs/assets/skills-hero.svg, skills-hero-mobile.svg, pack-map.svg,
pack-map-mobile.svg, lifecycle.svg and lifecycle-mobile.svg. Pack and skill
counts are read from packages/*/skills, so the art cannot drift from the
corpus. Text is set in subsets of Inter and JetBrains Mono embedded as WOFF2,
so every viewer sees the same type. Needs fontTools and brotli at build time
only; see docs/assets/src/README.md.
"""
import argparse
import base64
import io
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "docs" / "assets"

C = {
    "bg": "#111214", "panel": "#17191c", "card": "#1b1e21", "line": "#2a2d31", "line_hi": "#3a3e43",
    "mint": "#a6efc4", "mint_dim": "#7fbf9c", "ink": "#0d1f15", "text": "#e9ebe6", "bright": "#f6f7f2",
    "muted": "#a4a8a3", "dim": "#7b7f7a",
}

FONT_FILES = {
    "Inter-500": "Inter-Medium.ttf", "Inter-600": "Inter-SemiBold.ttf",
    "Inter-700": "Inter-Bold.ttf", "Inter-800": "Inter-ExtraBold.ttf",
    "Mono-500": "JetBrainsMono-Medium.ttf", "Mono-600": "JetBrainsMono-SemiBold.ttf",
}

# One loop, in seconds, shared by every animated graphic.
LOOP = 12
RETIRED = {"lp": 2}  # retired install names kept as compatibility notices, not counted as skills

# Pack order and the protocols or jobs each tile names. Counts come from disk.
PACKS = [
    ("lending", "Lending", "Aave, Morpho, Compound, Euler, Spark, Kamino, Save"),
    ("lp", "LP", "Uniswap, Aerodrome, Curve, Balancer, Revert, VFAT"),
    ("routing", "Routing", "Uniswap, 0x, 1inch, CoW, Jupiter, LI.FI, Relay, Across, CCTP"),
    ("hyperliquid", "Hyperliquid", "Spot, perps, HIP-3, account modes, cost audits"),
    ("derivatives", "Derivatives", "GMX, Derive, Velocity, Jupiter Perps, Pendle Boros"),
    ("yield", "Yield", "Pendle, Yearn, Sky savings, EulerEarn, sUSDe, vault exits"),
    ("staking", "Staking", "Lido, Rocket Pool, EigenLayer, Symbiotic"),
    ("data", "Data", "CoinGecko, DefiLlama, Coinbase Exchange, AIXBT"),
    ("payments", "Payments", "Stablecoin receipts, x402, Sablier, Superfluid"),
    ("governance", "Governance", "Snapshot, Cactus, Governor, Safe"),
    ("security", "Security", "Token diligence, decoding, permissions, simulation"),
    ("tokenized-assets", "Tokenized Assets", "Ondo, OpenEden"),
    ("prediction", "Prediction", "Polymarket rules, depth and resolution"),
    ("portfolio", "Portfolio", "Positions, liabilities, exposure, performance"),
    ("strategy", "Strategy", "Frozen rules, held-out tests, benchmarks"),
    ("agent", "Agent", "Unsigned builders, playbooks, simulation"),
    ("infra", "Infra", "RPC, wallets, Alchemy, Coinbase, Hermes"),
]

# The lifecycle every skill keeps distinct.
STAGES = [
    ("01", "READ", "Live reads with sources, units and timestamps", ""),
    ("02", "DECIDE", "Calculations and decision branches, failures named", ""),
    ("03", "PLAN", "Official builders prepare an unsigned payload", ""),
    ("04", "YOU SIGN", "Only you or your wallet policy authorize", "you"),
    ("05", "VERIFY", "Receipt and state reread agree before done", "done"),
]

# The hero's illustrative agent run. Figures are examples, not a position.
RUN_PROMPT = "Use galleon-aave-position on 0x7a…3f9e"
RUN_PROMPT_SHORT = "Use galleon-aave-position"
# Each row: label, desktop value, mobile value.
RUN = [
    ("READ", "reserves, oracle prices, debt", "reserves, prices, debt"),
    ("DECIDE", "health factor 1.84 · 1.47 at -20%", "HF 1.84 · 1.47 at -20%"),
    ("PLAN", "unsigned repay, 1,200 USDC", "unsigned repay 1,200"),
    ("YOU SIGN", "your wallet, your call", "your wallet, your call"),
    ("VERIFY", "receipt and reread agree", "receipt + reread agree"),
]


def counts():
    by_pack = {}
    for pack in sorted((ROOT / "packages").iterdir()):
        skills = pack / "skills"
        if skills.is_dir():
            by_pack[pack.name] = sum(1 for p in skills.iterdir() if p.is_dir()) - RETIRED.get(pack.name, 0)
    missing = set(by_pack) ^ {p[0] for p in PACKS}
    if missing:
        raise SystemExit(f"PACKS does not match packages/: {sorted(missing)}")
    return by_pack


class Fonts:
    def __init__(self, directory):
        self.dir = Path(directory)
        self.cache = {}

    def font(self, key):
        if key not in self.cache:
            self.cache[key] = TTFont(self.dir / FONT_FILES[key])
        return self.cache[key]

    def width(self, text, key, size):
        font = self.font(key)
        cmap, hmtx = font.getBestCmap(), font["hmtx"]
        units = sum(hmtx[cmap.get(ord(ch), cmap[ord("?")])][0] for ch in text)
        return units * size / font["head"].unitsPerEm

    def face(self, key, text):
        options = Options()
        options.layout_features = ["kern", "liga", "calt"]
        options.name_IDs = []
        font = TTFont(self.dir / FONT_FILES[key])
        subsetter = Subsetter(options)
        subsetter.populate(text="".join(sorted(set(text + " "))))
        subsetter.subset(font)
        buf = io.BytesIO()
        font.flavor = "woff2"
        font.save(buf)
        family, weight = key.split("-")
        data = base64.b64encode(buf.getvalue()).decode()
        return (f"@font-face{{font-family:'GD {family}';font-weight:{weight};"
                f"src:url(data:font/woff2;base64,{data}) format('woff2')}}")


class Doc:
    def __init__(self, fonts):
        self.fonts = fonts
        self.used = {}

    def text(self, x, y, s, key, size, fill, anchor="start", spacing=0.0, cls=""):
        self.used[key] = self.used.get(key, "") + s
        family, weight = key.split("-")
        attrs = [f'x="{x:.1f}"', f'y="{y:.1f}"', f'font-family="GD {family}"',
                 f'font-weight="{weight}"', f'font-size="{size}"', f'fill="{fill}"']
        if anchor != "start":
            attrs.append(f'text-anchor="{anchor}"')
        if spacing:
            attrs.append(f'letter-spacing="{spacing}"')
        if cls:
            attrs.append(f'class="{cls}"')
        return f"<text {' '.join(attrs)}>{esc(s)}</text>"

    def wrap(self, s, key, size, width):
        lines, line = [], ""
        for word in s.split():
            trial = f"{line} {word}".strip()
            if line and self.fonts.width(trial, key, size) > width:
                lines.append(line)
                line = word
            else:
                line = trial
        return lines + [line]

    def style(self, css):
        faces = "".join(self.fonts.face(k, v) for k, v in sorted(self.used.items()))
        return f"<style>{faces}{css}</style>"


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def svg(width, height, title, desc, style, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
            f'width="{width}" height="{height}" role="img" aria-labelledby="t d">'
            f'<title id="t">{esc(title)}</title><desc id="d">{esc(desc)}</desc>'
            f"{style}{body}</svg>\n")


def pct(seconds):
    return f"{100 * seconds / LOOP:.2f}%"


def window(name, start, end, ramp=0.25, prop="opacity", on="1", off="0"):
    frames = [(0, off), (max(start - ramp, 0), off), (start, on), (end, on), (min(end + ramp, LOOP), off), (LOOP, off)]
    seen, body = set(), ""
    for at, value in frames:
        if pct(at) not in seen:
            seen.add(pct(at))
            body += f"{pct(at)}{{{prop}:{value}}}"
    return f"@keyframes {name}{{{body}}}"


REDUCED = "@media (prefers-reduced-motion:reduce){*{animation:none!important}.r{opacity:1!important}.lit{opacity:0!important}}"


def frame(W, H, glow=(0.85, 0.0)):
    return (f'<defs><radialGradient id="bg" cx="{glow[0]}" cy="{glow[1]}" r="0.95"><stop offset="0" stop-color="#1d2a23"/>'
            f'<stop offset="0.5" stop-color="{C["panel"]}"/><stop offset="1" stop-color="{C["bg"]}"/></radialGradient></defs>'
            f'<rect x=".5" y=".5" width="{W - 1}" height="{H - 1}" rx="18" fill="url(#bg)" stroke="{C["line"]}"/>')


# ---------------------------------------------------------------- hero

def run_card(doc, x, y, w, mobile):
    """An illustrative agent run, revealed line by line."""
    out, css = [], []
    pad = 20 if mobile else 24
    row_h = 34 if mobile else 38
    head = 44
    prompt_h = 48
    h = head + prompt_h + row_h * len(RUN) + 46
    out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{C["bg"]}" stroke="{C["line_hi"]}"/>')
    out.append(f'<path d="M{x} {y + head}H{x + w}" stroke="{C["line"]}"/>')
    for i, colour in enumerate(("#3a3e43", "#3a3e43", "#3a3e43")):
        out.append(f'<circle cx="{x + pad + 14 * i}" cy="{y + head / 2}" r="4.5" fill="{colour}"/>')
    out.append(doc.text(x + w - pad, y + head / 2 + 4.5, "your agent · any runtime", "Mono-500", 12, C["dim"], anchor="end"))
    py = y + head + 32
    size = 13 if mobile else 14
    out.append(doc.text(x + pad, py, "›", "Mono-600", size + 2, C["mint"]))
    prompt = RUN_PROMPT_SHORT if mobile else RUN_PROMPT
    out.append(doc.text(x + pad + 16, py, prompt, "Mono-500", size, C["bright"]))
    label_w = 84 if mobile else 100
    start = 0.6
    for i, (label, full, short) in enumerate(RUN):
        value = short if mobile else full
        ry = y + head + prompt_h + row_h * i
        cy = ry + row_h / 2
        at = start + 1.5 * i
        name = f"r{i}"
        css.append(window(name, at, at + 1.5, ramp=0.3))
        css.append(f".{name}{{opacity:0;animation:{name} {LOOP}s linear infinite}}")
        you = label == "YOU SIGN"
        pill_fill = "none" if you else C["card"]
        dash = ' stroke-dasharray="3 2.5"' if you else ""
        stroke = C["mint_dim"] if you else C["line_hi"]
        g = [f'<rect class="{name} lit" x="{x + 8}" y="{ry + 2}" width="{w - 16}" height="{row_h - 4}" rx="8" fill="{C["mint"]}" fill-opacity=".07"/>',
             '<g>',
             f'<rect x="{x + pad}" y="{cy - 11}" width="{label_w}" height="22" rx="6" fill="{pill_fill}" stroke="{stroke}"{dash}/>',
             doc.text(x + pad + label_w / 2, cy + 4, label, "Mono-600", 11, C["mint"], anchor="middle", spacing=1.1),
             doc.text(x + pad + label_w + 14, cy + 4.5, value, "Mono-500", size - 0.5, C["text"])]
        mark = "…" if you else "✓"
        g.append(doc.text(x + w - pad, cy + 5, mark, "Mono-600", size + 1, C["mint"] if not you else C["mint_dim"], anchor="end"))
        g.append("</g>")
        out.append("".join(g))
    foot = y + h - 18
    out.append(doc.text(x + pad, foot, "Illustrative run. Skills never hold keys or sign.", "Inter-500", 12, C["dim"]))
    css.append(f"@keyframes blink{{0%,49%{{opacity:1}}50%,100%{{opacity:0}}}}"
               f".cur{{animation:blink 1.1s steps(1) infinite}}")
    cx = x + pad + 16 + doc.fonts.width(prompt, "Mono-500", size) + 4
    out.append(f'<rect class="cur" x="{cx:.1f}" y="{py - size + 2}" width="{size * 0.55:.1f}" height="{size + 1}" fill="{C["mint"]}" opacity=".8"/>')
    return "".join(out), css, h


def hero(fonts, active, packs, mobile):
    doc = Doc(fonts)
    css = []
    parts = []
    eyebrow = f"{packs} INDEPENDENT PACKS"
    sub = f"{active} active skills. Official tools. Open source."
    if mobile:
        W = 400
        parts.append(doc.text(24, 44, "galleon / crypto-defi-skills", "Inter-700", 15, C["bright"], spacing=-0.2))
        parts.append(doc.text(24, 88, eyebrow, "Inter-700", 11.5, C["mint"], spacing=2.2))
        parts.append(doc.text(22, 132, "Give your agent", "Inter-800", 36, C["bright"], spacing=-1.2))
        parts.append(doc.text(22, 174, "a concrete DeFi job.", "Inter-800", 36, C["mint"], spacing=-1.2))
        parts.append(doc.text(24, 206, sub, "Inter-500", 14, C["muted"]))
        card, c, h = run_card(doc, 18, 232, W - 36, True)
        parts.append(card)
        css += c
        H = round(232 + h + 22)
    else:
        W, H = 1200, 460
        parts.append(doc.text(64, 72, "galleon / crypto-defi-skills", "Inter-700", 22, C["bright"], spacing=-0.4))
        parts.append(doc.text(64, 150, eyebrow, "Inter-700", 15, C["mint"], spacing=3))
        parts.append(doc.text(60, 222, "Give your agent", "Inter-800", 60, C["bright"], spacing=-2.2))
        parts.append(doc.text(60, 292, "a concrete DeFi job.", "Inter-800", 60, C["mint"], spacing=-2.2))
        parts.append(doc.text(64, 340, sub, "Inter-500", 20, C["muted"]))
        chips = ["Claude Code", "Codex", "Cursor", "Gemini CLI", "Hermes", "OpenClaw"]
        cx = 64
        for chip in chips:
            cw = doc.fonts.width(chip, "Inter-600", 13) + 24
            parts.append(f'<rect x="{cx:.1f}" y="372" width="{cw:.1f}" height="28" rx="14" fill="none" stroke="{C["line_hi"]}"/>'
                         + doc.text(cx + cw / 2, 390.5, chip, "Inter-600", 13, C["text"], anchor="middle"))
            cx += cw + 8
        card, c, h = run_card(doc, 640, 0, 496, False)
        top = (H - h) / 2
        parts.append(f'<g transform="translate(0 {top:.1f})">{card}</g>')
        css += c
    css.append(REDUCED)
    title = "Crypto DeFi Skills: give your agent a concrete DeFi job"
    desc = (f"{packs} independent skill packs, {active} active skills. An illustrative agent run of "
            "galleon-aave-position: read reserves, oracle prices and debt; decide, with a health factor and a "
            "20% price-fall scenario; plan an unsigned repay; you sign; verify that the receipt and a state "
            "reread agree.")
    return svg(W, H, title, desc, doc.style("".join(css)), frame(W, H, (0.8, 0.1)) + "".join(parts))


# ---------------------------------------------------------------- pack map

def pack_map(fonts, by_pack, active, mobile):
    doc = Doc(fonts)
    css = []
    parts = []
    cols = 2 if mobile else 3
    W, pad, gap = (400, 18, 10) if mobile else (800, 28, 12)
    tile_w = (W - 2 * pad - gap * (cols - 1)) / cols
    name_size, body_size = (14.5, 12.5) if mobile else (16, 13)
    parts.append(doc.text(pad, 42, f"{len(PACKS)} PACKS, INSTALL ONLY WHAT YOU NEED", "Inter-700", 13 if mobile else 14,
                          C["mint"], spacing=2.2 if mobile else 2.6))
    sub = "Each has its own npm version, CLI and plugin manifest"
    parts.append(doc.text(pad, 64, sub, "Inter-500", 13 if mobile else 14, C["mint_dim"]))
    top = 84
    tiles = [(slug, label, blurb, by_pack[slug]) for slug, label, blurb in PACKS]
    heights = []
    for _, _, blurb, _ in tiles:
        lines = doc.wrap(blurb, "Inter-500", body_size, tile_w - 28)
        heights.append(len(lines))
    rows = (len(tiles) + 1 + cols - 1) // cols
    row_lines = [max(heights[r * cols:(r + 1) * cols] or [1]) for r in range(rows)]
    y = top
    slot = LOOP / len(tiles)
    for r in range(rows):
        h = (70 if mobile else 52) + 17 * row_lines[r]
        for cidx in range(cols):
            i = r * cols + cidx
            x = pad + cidx * (tile_w + gap)
            if i < len(tiles):
                slug, label, blurb, n = tiles[i]
                parts.append(f'<rect x="{x:.1f}" y="{y}" width="{tile_w:.1f}" height="{h}" rx="10" fill="{C["card"]}" stroke="{C["line"]}"/>')
                css.append(window(f"t{i}", i * slot, (i + 1) * slot + 0.4, ramp=0.3))
                css.append(f".t{i}{{opacity:0;animation:t{i} {LOOP}s linear infinite}}")
                parts.append(f'<rect class="t{i} lit" x="{x:.1f}" y="{y}" width="{tile_w:.1f}" height="{h}" rx="10" fill="{C["mint"]}" fill-opacity=".06" stroke="{C["mint_dim"]}"/>')
                parts.append(doc.text(x + 14, y + 28, label, "Inter-700", name_size, C["bright"]))
                badge = f"{n} skill" + ("s" if n != 1 else "")
                body_y = y + 52
                if mobile:
                    parts.append(doc.text(x + 14, y + 48, badge, "Mono-600", 11, C["mint"]))
                    body_y = y + 70
                else:
                    bw = doc.fonts.width(badge, "Mono-600", 11) + 16
                    parts.append(f'<rect x="{x + tile_w - 12 - bw:.1f}" y="{y + 13}" width="{bw:.1f}" height="21" rx="10.5" fill="none" stroke="{C["line_hi"]}"/>'
                                 + doc.text(x + tile_w - 12 - bw / 2, y + 27.5, badge, "Mono-600", 11, C["mint"], anchor="middle"))
                for k, line in enumerate(doc.wrap(blurb, "Inter-500", body_size, tile_w - 28)):
                    parts.append(doc.text(x + 14, body_y + 17 * k, line, "Inter-500", body_size, C["muted"]))
            elif i == len(tiles):
                parts.append(f'<rect x="{x:.1f}" y="{y}" width="{tile_w:.1f}" height="{h}" rx="10" fill="{C["mint"]}"/>')
                parts.append(doc.text(x + 14, y + 30, f"{active}", "Inter-800", 26, C["ink"], spacing=-0.8))
                parts.append(doc.text(x + 14 + doc.fonts.width(f"{active} ", "Inter-800", 26), y + 30, "active skills", "Inter-700", name_size, C["ink"]))
                tail = "Install one pack, or just one skill"
                for k, line in enumerate(doc.wrap(tail, "Inter-600", body_size, tile_w - 28)):
                    parts.append(doc.text(x + 14, y + 52 + 17 * k, line, "Inter-600", body_size, "#1f4a33"))
        y += h + gap
    H = round(y - gap + 26)
    css.append(REDUCED)
    desc = f"{len(PACKS)} independent packs and {active} active skills. " + " ".join(
        f"{label}, {by_pack[slug]} skill{'s' if by_pack[slug] != 1 else ''}: {blurb}." for slug, label, blurb in PACKS)
    return svg(W, H, f"{len(PACKS)} independent packs", desc, doc.style("".join(css)), frame(W, H) + "".join(parts))


# ---------------------------------------------------------------- lifecycle

def lifecycle(fonts, mobile):
    doc = Doc(fonts)
    css = []
    parts = []
    W, pad = (400, 18) if mobile else (800, 28)
    parts.append(doc.text(pad, 42, "EVERY SKILL, THE SAME DISCIPLINE", "Inter-700", 13 if mobile else 14, C["mint"],
                          spacing=2.2 if mobile else 2.6))
    sub = "Research, planning, signing and settlement stay distinct"
    if mobile:
        parts.append(doc.text(pad, 64, sub, "Inter-500", 13, C["mint_dim"]))
        top = 84
    else:
        parts.append(doc.text(W - pad, 42, sub, "Inter-500", 14, C["mint_dim"], anchor="end"))
        top = 66
    slot = LOOP / len(STAGES)
    if mobile:
        w = W - 2 * pad
        y = top
        for i, (n, name, who, kind) in enumerate(STAGES):
            lines = doc.wrap(who, "Inter-500", 13.5, w - 78)
            h = 40 + 19 * len(lines)
            parts.append(stage_card(doc, i, pad, y, w, h, n, name, lines, kind, True, slot, css))
            y += h
            if i < len(STAGES) - 1:
                parts.append(f'<path d="M{pad + 28} {y}v14" stroke="{C["mint_dim"]}" stroke-width="1.5"/>')
                y += 14
        y += 30
    else:
        gap, arrow = 8, 14
        w = (W - 2 * pad - (len(STAGES) - 1) * (arrow + 2 * gap)) / len(STAGES)
        lines_all = [doc.wrap(who, "Inter-500", 13, w - 26) for _, _, who, _ in STAGES]
        h = 74 + 18 * max(len(l) for l in lines_all)
        x = pad
        for i, (n, name, who, kind) in enumerate(STAGES):
            parts.append(stage_card(doc, i, x, top, w, h, n, name, lines_all[i], kind, False, slot, css))
            if i < len(STAGES) - 1:
                ax = x + w + gap
                parts.append(f'<path d="M{ax:.1f} {top + h / 2:.1f}h{arrow}m-5 -4.5l5 4.5l-5 4.5" fill="none" stroke="{C["mint_dim"]}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>')
            x += w + arrow + 2 * gap
        y = top + h + 34
    foot = "Package CLIs never sign or submit. A skill is a procedure, not permission."
    for k, line in enumerate(doc.wrap(foot, "Inter-500", 13.5, W - 2 * pad)):
        parts.append(doc.text(pad, y + 19 * k, line, "Inter-500", 13.5, C["muted"]))
    H = round(y + 19 * (len(doc.wrap(foot, "Inter-500", 13.5, W - 2 * pad)) - 1) + 24)
    css.append(REDUCED)
    desc = " ".join(f"{n} {name.lower()}: {who}." for n, name, who, _ in STAGES) + " " + foot
    return svg(W, H, "Every skill, the same discipline", desc, doc.style("".join(css)), frame(W, H, (0.1, 0.0)) + "".join(parts))


def stage_card(doc, i, x, y, w, h, n, name, lines, kind, inline, slot, css):
    you, done = kind == "you", kind == "done"
    fill = C["mint"] if done else C["card"]
    stroke = C["mint_dim"] if you else (C["mint"] if done else C["line"])
    dash = ' stroke-dasharray="5 4"' if you else ""
    name_fill = C["ink"] if done else (C["mint"] if you else C["bright"])
    body_fill = "#1f4a33" if done else C["muted"]
    n_fill = "#1f4a33" if done else C["mint_dim"]
    css.append(window(f"s{i}", i * slot, (i + 1) * slot, ramp=0.3))
    css.append(f".s{i}{{opacity:0;animation:s{i} {LOOP}s linear infinite}}")
    out = [f'<rect x="{x:.1f}" y="{y}" width="{w:.1f}" height="{h}" rx="12" fill="{fill if not you else "none"}" stroke="{stroke}"{dash}/>',
           f'<rect class="s{i} lit" x="{x:.1f}" y="{y}" width="{w:.1f}" height="{h}" rx="12" fill="{"none" if done else C["mint"]}" '
           f'fill-opacity=".08" stroke="{C["bright"] if done else C["mint"]}" stroke-width="2"/>']
    if inline:
        out.append(doc.text(x + 14, y + 24, n, "Mono-600", 12, n_fill))
        out.append(doc.text(x + 46, y + 24, name, "Mono-600", 14, name_fill, spacing=1.2))
        for k, line in enumerate(lines):
            out.append(doc.text(x + 46, y + 45 + 19 * k, line, "Inter-500", 13.5, body_fill))
    else:
        out.append(doc.text(x + 13, y + 24, n, "Mono-600", 12, n_fill))
        out.append(doc.text(x + 13, y + 50, name, "Mono-600", 15, name_fill, spacing=1.2))
        for k, line in enumerate(lines):
            out.append(doc.text(x + 13, y + 74 + 18 * k, line, "Inter-500", 13, body_fill))
    return "".join(out)


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--fonts", required=True, help="directory holding the TTF files named in FONT_FILES")
    args = parser.parse_args()
    fonts = Fonts(args.fonts)
    by_pack = counts()
    active = sum(by_pack.values())
    outputs = {
        "skills-hero.svg": hero(fonts, active, len(by_pack), False),
        "skills-hero-mobile.svg": hero(fonts, active, len(by_pack), True),
        "pack-map.svg": pack_map(fonts, by_pack, active, False),
        "pack-map-mobile.svg": pack_map(fonts, by_pack, active, True),
        "lifecycle.svg": lifecycle(fonts, False),
        "lifecycle-mobile.svg": lifecycle(fonts, True),
    }
    for name, content in outputs.items():
        path = OUT / name
        path.write_text(content, encoding="utf-8")
        print(f"{path.relative_to(ROOT)}  {len(content.encode()) / 1024:.1f} KB")


if __name__ == "__main__":
    main()
