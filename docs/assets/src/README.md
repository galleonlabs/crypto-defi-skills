# Graphic sources

`build_graphics.py` writes the README's SVG graphics:

| File | What it shows |
| --- | --- |
| `skills-hero.svg`, `skills-hero-mobile.svg` | the banner, with an illustrative agent run of `galleon-aave-position` |
| `pack-map.svg`, `pack-map-mobile.svg` | every pack with its skill count and coverage |
| `lifecycle.svg`, `lifecycle-mobile.svg` | read, decide, plan, you sign, verify |

The README serves the mobile versions to screens up to 600px wide. Animation is plain CSS inside each SVG and stops under `prefers-reduced-motion`. Pack and skill counts are read from `packages/*/skills` at build time, and the build fails if `PACKS` does not name every pack. Text is set in subsets of Inter and JetBrains Mono (SIL Open Font License) embedded as WOFF2, so it renders the same everywhere.

Rebuild after adding, removing or renaming a pack or skill. Download the static TTFs named in `FONT_FILES` into one directory, then run from the repository root:

```bash
python3 -m venv /tmp/cds-fonts && /tmp/cds-fonts/bin/pip install fonttools brotli
/tmp/cds-fonts/bin/python docs/assets/src/build_graphics.py --fonts <font-directory>
```

The hero's figures are illustrative, not a real position. Keep the stages in `STAGES` consistent with the README's description of research, unsigned planning, wallet execution and settlement.
