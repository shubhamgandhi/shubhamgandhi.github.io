# Grass textures

Every candidate came from [ambientCG](https://ambientcg.com), released under
**[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)**. ambientCG's own statement:

> All assets are released under the Creative Commons CC0 license, making them free to use without
> attribution — even in commercial circumstances.

No attribution is required. This file exists so the provenance survives without a lookup.

**Only `meadow.jpg` ships.** It is the one the terrain loads and the only file in this directory.

| file | ambientCG asset | what it looks like |
| --- | --- | --- |
| `meadow.jpg` | [Grass004](https://ambientcg.com/a/Grass004) | mixed green and straw, dry — **the one shipped** |

Five candidates were evaluated and are not here. `deep` (Grass001, dark and dense), `dirt` (Ground103,
compacted tan-brown earth) and `leaves` (ScatteredLeaves009, dry litter over green) sat in this directory
at **1.67 MB that no browser ever requested** — nothing selected them once the picker went, so nothing
fetched them. The seam and blotchiness measurements in `src/ui/ground.ts` are what justify `meadow`, and
those are numbers rather than pixels, so the files earned nothing by staying.

`lawn` (Grass005) and `clover` (Grass007) were shipped and then removed on sight. Worth recording why:
**`lawn` measured the best of the four** — blotchiness 0.62, the flattest, so the fewest visible tile
blotches of any candidate — and it was still rejected for reading suburban. A seam metric cannot rank
taste, which is exactly why the picker exists instead of one choice made offline.

⚠️ **The directory is still named `grass/` and now holds exactly one grass.** Left alone deliberately:
renaming it means touching the option table, both ignore files' negations and the deployed URLs at once,
and the last two texture bugs were both ignore-file bugs. Worth doing, not worth doing in passing.

Each is the `Color` map from the 2K JPG pack, resampled to 1536×1536 and re-encoded at quality 80,
progressive. The roughness, normal and displacement maps in those packs are not used — the terrain's
material takes its shading from the GLB.

## Why these replaced what was in the GLB

`cabin.glb`'s `Ground Cover 2` material carries a 1024×768 photo with
**`Copyright © 2005 Mayang Adnin. See www.mayang.com/textures`** burned into the image itself, twice —
once up the left edge and once along the bottom. It is visible on the deployed site. It is also not
seamless, and the terrain tiles it about 6.7 × 7.5 times, so its own edges read as a grid.

⚠️ **The embedded texture is still in the GLB.** These override it at load time, which is what lets the
picker cycle them, but it means the watermarked image is still downloaded inside the 4.4 MB model. Baking
the chosen one into the GLB and dropping the rest is the follow-up once a favorite is settled.

## How they were chosen

Measured, not eyeballed — the ask was specifically that seams be less apparent when the texture tiles.
Each candidate's wrap-around edge pair was compared against a typical interior adjacent-pixel pair; a
genuinely seamless tile makes the join no more visible than ordinary grass detail. Large-scale
blotchiness (8×8 standard deviation) was measured too, because that is what makes a tiled texture read
as a grid even when its edges match perfectly.

| option | worst edge ÷ interior detail | blotchiness |
| --- | --- | --- |
| meadow | 1.15 | 1.02 |
| deep | 1.21 | 1.09 |
| dirt | 1.14 | 2.18 |
| leaves | 1.17 | 1.98 |
| ~~lawn~~ | 1.19 | **0.62** |
| ~~clover~~ | 1.20 | 1.45 |

`dirt` and `leaves` are about twice as blotchy as the grasses, because bare earth and leaf litter have real
large-scale structure, so both will show their tiling more than `meadow` does. `dirt` was chosen over three
other soils on sight: Ground048 is bark mulch, Ground104 is layered and gravelly, Ground109 is stony.

All four pass. `lawn` is flattest and will show the fewest tile blotches; `clover`'s clover patches do
repeat visibly. They were then tiled 3×3 and looked at, because a ratio is not a picture — no grid was
visible in any of them, which is what the numbers predicted.
