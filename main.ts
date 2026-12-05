// One Pan, One Perfect Omelette — make.fun entry #166.
// Writes the recipe to /output/entry.txt (deterministic, same bytes every run).
// --verify prints the recipe and its character count, exiting 0 only if the
// gate holds (1-1000 chars, non-blank).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Golden Butter Omelette

Whisk 3 large eggs with 1 tablespoon cold water, 1/4 teaspoon salt and a pinch of black pepper, 20 seconds, until just combined — streaks OK.

Melt 1 tablespoon salted butter in a 20 cm non-stick pan over medium heat, 1 minute, until foaming. Swirl to coat, pour in the eggs, reduce to medium-low and stir gently for 30 seconds, pulling the edges in. Sprinkle 40 g grated Gruyere and 2 tablespoons chopped chives on top. Stop stirring; cook 45 seconds until the base sets and the top glistens. Fold in half, slide onto a plate, rest 30 seconds.

Variations: (1) Smoky mushroom — cook 60 g sliced mushrooms in the butter 2 minutes first, with a pinch of smoked paprika. (2) Tomato-basil — add 4 halved cherry tomatoes and 3 torn basil leaves with the cheese.

Tips: whisk just until combined — beaten-in air makes eggs rubbery; take the pan off the heat while the top is still glossy, it finishes on the plate; keep the heat medium-low so the butter browns, never burns.`;

const OUT = "/output/entry.txt";

function gateOk(text: string): boolean {
  return text.length >= 1 && text.length <= 1000 && text.trim().length > 0;
}

if (process.argv.includes("--verify")) {
  console.log(RECIPE);
  console.log(`\nchars: ${RECIPE.length}`);
  console.log(gateOk(RECIPE) ? "gate: PASS" : "gate: FAIL");
  process.exit(gateOk(RECIPE) ? 0 : 1);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");
