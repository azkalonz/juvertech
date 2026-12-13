# JUVERTECH IT SOLUTIONS — Brand guide

Approved identity · 16 November 2026 · JT orbit and four-point sparkle

![Approved brand overview](kit/brand-overview.png)

The approved mark combines the leaning JT monogram, tapered orbital sweeps and a single curved four-point sparkle. The orbit represents connected systems; the sparkle suggests a clear result. The existing custom geometric **JuverTech** wordmark completes the signature. This monogram replaces Conch and the earlier orbital pixel cluster. It retains the approved Studio green, taken from the Studio phone color in src/motion/colorways.ts.

## Color

| Color | Value | Use |
| --- | --- | --- |
| Studio green | `#00DF82` | T, return sweep, sparkle and “Tech”; single-ink artwork on dark backgrounds |
| Black | `#000000` | J, outer sweeps and “Juver” on light backgrounds; print artwork |
| White | `#FFFFFF` | J, outer sweeps and “Juver” on dark backgrounds; reversed print artwork |

Use flat, solid fills. No gradients, bevels, glow or texture inside the logo. The website uses the compact black logo on cream and the full white logo on deep green. Use the all-black lockup on white for maximum small-text contrast. The two-tone light version is available for large display artwork; green is not suitable for small text on white.

RGB values specify screen artwork. Ask the printer to match Studio green to an approved physical ink or thread swatch; printed color may differ from the screen. Supply the SVG master for production and approve a physical proof.

## Logo system

All SVG lettering is outlined, so the logo requires no installed fonts. Do not recreate the wordmark with a substitute font. Keep the monogram, wordmark and descriptor in their supplied proportions. Do not stretch, rotate, outline or rearrange their components. Keep the sparkle; do not restore the pixel cluster.

| Layout | SVG canvas | Recommended use |
| --- | --- | --- |
| Website | 1340 × 240 | Full horizontal lockup with IT SOLUTIONS; use at 280 px wide or larger |
| Compact | 600 × 110 | Small/mobile headers without the descriptor; start at 200 px wide |
| Symbol | 480 × 300 | Monogram for icons and merchandise; inspect fine orbit tips at actual size |
| Landscape | 1920 × 1080 | Wide placements and presentations |
| Square | 1080 × 1080 | Square compositions and profile artwork |
| Portrait | 1080 × 1350 | Tall placements and portrait graphics |

Each format has green, black, white, two-tone-dark and two-tone-light masters: **30 editable SVGs and 30 transparent PNGs**. PNG logos have a 3,000 px long edge. SVGs remain sharp at any output size. The portrait logo PNGs are 2400 × 3000 px; social exports use the exact dimensions below.

Keep empty space around the artwork at least equal to the thickness of the T crossbar. The outer canvas margin is part of the placement: avoid placing text or graphics against the orbit or sparkle. Prefer the supplied square social avatar for a circular profile crop. The favicon features Cappy with Duck perched on his head. The mint background and both characters come directly from the supplied square avatar.

## Typography and website

The custom JuverTech wordmark is outlined. The website and social illustrations pair Barlow Condensed SemiBold headings with Manrope body copy. The kit includes both fonts and their SIL Open Font Licenses.

The header uses `logo-compact-light.svg` and the footer uses `logo-white.svg`. The page palette uses cream `#FCF7EA`, ink `#172D26`, leaf `#006745`, mint `#DCF1DC` and grass `#BBE6BE`. The home page pairs “Less copying. More shipping.” with Cappy and Duck at the conveyor. The original film retains its Studio lighting.

The website exports browser and home screen icons from `branding/sources/cappy-and-duck.png`. The browser SVG embeds a 96 px PNG. The 16, 32 and 48 px versions form the multi-resolution ICO. The Apple icon is 180 px. The web manifest uses 192 and 512 px icons.

## Social artwork

| Sample | Export dimensions |
| --- | --- |
| Profile / avatar | 1080 × 1080 |
| Landscape cover | 1640 × 624 |
| Square service post | 1080 × 1080 |
| Portrait service post | 1080 × 1350 |
| Vertical story | 1080 × 1920 |

Each sample includes a self-contained SVG and a PNG. The artwork uses the JT identity with Cappy and Duck from JuverTech Post Studio. Check the platform crop before posting. Website links use their own 1200 × 630 PNG previews for each page.

## Merchandise

![Merchandise placement concepts](kit/merch-studio.png)

Suggested starting placements: 85 mm chest symbol, 250 mm back artwork, 70 mm mug symbol and 55 mm cap symbol. Use one ink for simple screen prints and embroidery. Ask for a stitch proof on caps and check the sparkle and fine orbit tips; small embroidery may merge those details.

The generated merchandise photograph illustrates placement and materials. The SVG masters are the authoritative production artwork. The included image prompt records the mockup's provenance. No motion exports are included in this identity kit; earlier Conch animation studies belong to the superseded identity.

## Files, preview and rebuild

`branding/` is the canonical, version-controlled source. Edit the SVG masters in `branding/kit/`, then run:

```sh
python3 generate.py
python3 tests/check_site.py
```

The generator runs `branding/build.py`, refreshes the stable website aliases and favicon, rebuilds `juvertech-brand-kit.zip`, and copies the web assets to `dist/assets/branding/`. Do not edit the generated copies. `python3 branding/build.py` rebuilds only the kit, using Python's standard library. To refresh social cards and icons, run `node scripts/export-site-art.cjs` in the website repository with Playwright and Chromium available, then run `npm run build` to package the exports.

The ZIP includes all logo and social masters/exports, the brand overview, merchandise mockup, guides, font files and licenses, metadata and the packaging script. The repository also contains a self-contained browser gallery at `branding/gallery.html`, published by the local build at **`/assets/branding/gallery.html`**. It needs no third-party font service or image-generation API to display the approved assets. Keep both canonical `branding/` and generated website files in Git so the identity survives future checkouts.
