import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FACE Bram Kova, 57, man: long face 1:1.45, deep-set eyes 1-width apart, HIS left iris brown/right green, left brow +3mm, scar right brow tail, straight nose, left nostril wider, thin lips, 2mm tooth gap, weathered skin, silver M-hairline, beard, vitiligo HIS left jaw; never mirror.
STYLE+LIGHT medium-format, fine grain, rust #9A3B26/sage #7A8B6F/cream #E8DCC3 +/-5%, key cam-left 10 o'clock 4300K, rim cam-right 2 o'clock 6500K, ratio 4:1.
USE [FACE]+[STYLE+LIGHT]{scene=dock dawn}{pose=arms folded}{wardrobe=rust coat}{camera=85mm waist-up} Neg: mirror, beauty/plastic skin, extra fingers. Seed fixed; face ref .85/style .6.
SCENES 1 dawn harbour 3/4: heterochromia+scar read. 2 noon market laughing: gap+vitiligo hold. 3 dusk backlit door: rim on M-hairline, face 4300K.
CHECK fail->fix: eyes brown-L/green-R? ref up. Brow/scar sides? unmirror. Key10/rim2? restate. Palette +/-5%? desaturate. Fingers=5? crop/regen. Grain/skin? style down.
NEW FACE: swap landmarks, keep style/light/checks.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
