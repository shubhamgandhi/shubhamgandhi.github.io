# Wood textures

## shiplap.jpg

**ambientCG `WoodSiding009`, CC0.** https://ambientcg.com/view?id=WoodSiding009

Downscaled from the 1K JPG color map (1024×512, 745 KB) to **1536×768 at quality 82, 276 KB**. Only the color
map is used — the viewer's materials are lit by a simple three-point rig, so the normal, roughness and
displacement maps would cost bandwidth for no visible gain at hero scale.

ambientCG states all assets are CC0: "free to use without attribution — even in commercial circumstances."
Attribution here is courtesy, not obligation. ⚠️ **The API's `full_json` carries no per-asset license field** —
the license lives on the site, so do not try to read it programmatically.

### Why this one, of thirteen

`WoodSiding001`–`013` were all downloaded and their color maps averaged, against the front siding's
`Cladding, Horz.` at rgb(124,77,47), luma 85. The brief was "lighter than the front siding":

| asset | mean color | luma | vs. siding |
| --- | --- | --- | --- |
| **WoodSiding009** | rgb(202,193,157) | **192** | **2.27×** |
| WoodSiding011 | rgb(100,90,77) | 91 | 1.08× |
| WoodSiding013 | rgb(102,89,69) | 90 | 1.06× |
| WoodSiding008 | rgb(77,63,50) | 65 | 0.76× |
| WoodSiding005 | rgb(79,54,49) | 59 | 0.70× |
| WoodSiding004 | rgb(67,55,48) | 57 | 0.67× |
| WoodSiding002 | rgb(71,49,40) | 53 | 0.62× |
| WoodSiding001 | rgb(55,40,31) | 43 | 0.50× |

Only one candidate is meaningfully lighter, so the choice was measured rather than aesthetic. It was then
rendered and looked at to confirm it reads as shiplap — pale horizontal courses with shadow lines between them.

⚠️ **Nothing already in the GLB would have worked.** Every wood map in the file is either a plank floor
(`Oak-White2r(30)`, `Natural Herringb`) or dark siding, and a material's `color` MULTIPLIES its map in
three.js — so a dark map can only be darkened further, never lightened.

⚠️ **Downloads 302 to `acg-download.struffelproductions.com`**, their own CDN, which is a separate host from
`ambientcg.com`. Having the API host reachable does not get you the files.

## slats.webp

**Generated in this repository, not downloaded — no licence applies.** Vertical slat paneling for the two
interior walls on `Cladding, Vert. ` (`3DSMesh_1432` outside bedroom 1, and the curved wall behind the spiral
stair), drawn by `slatPixels()` in `src/model/slats.ts` and encoded with sharp at WebP quality 80: 512×1024,
about 19 KB, one tile = 16 slats (1.25 in face, 0.5 in reveal) = 28 × 56 in, tileable both ways.

The regeneration command is in that file's header, and `src/model/slats.place.test.ts` fails if this file stops
matching the generator. Mean linear luminance 0.34 against today's `Cladding, Vert. ` at 0.076 (its stacked
reclaimed-strip JPEG multiplied by a brown `baseColorFactor`), so about 4.5× lighter.
