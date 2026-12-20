# Forgeplay

A free, browser-based creative playground for Forgeplay's original prompt-driven procedural 3D scene generator and Roblox starter-game scripts. It requires no account, API key, paid generation credits, or desktop install to try. Geometry is assembled locally with Three.js; GLB export is performed locally in the browser. Roblox game recipes produce editable Luau source to copy into Roblox Studio.

The prompt planner in `src/forgebrain.js` is original, deterministic code: it parses known subject families, colors, materials, and visual modifiers into a scene plan. It is not a trained neural network or a full natural-language AI model. Training a genuinely general text-to-3D foundation model from scratch requires large curated 3D datasets and substantial GPU compute that this static free project does not have.

## Run it

```sh
npm install
npm run dev
```

Open the local Vite address. Use **3D Studio** to describe a prop (or choose a prompt chip), change its style, orbit the live preview, and export a binary GLB. Use **Game builder** to select a starter recipe, customize the game name and world color, and copy its Luau script.

## What it does (and does not do)

- Produces original, procedural toy-scale meshes from a small set of prompt categories (houses, mushrooms, swords, robots, trees, creatures, rocks, and a fallback character). This is deterministic geometry, not a hosted text-to-3D neural model.
- Exports binary GLB files in-browser with Three.js' GLTF exporter. The export includes a simple looping transform animation and opens in Blender as well as common glTF tools. Preview controls provide idle motion, spin, and spark-like particle effects.
- Includes a more detailed procedural dragon/dinosaur/wyvern example with a segmented tail, horns, belly plates, wings, eyes, and an animated wing-flap preview. Other categories remain procedural stylized meshes, not sculpted or photogrammetric assets.
- The project does not embed or run Blender. Blender is a separate 3D application; the exported GLB is the interchange format for opening and further editing it there.
- Creates starter Luau scripts for a rainbow obby, coin collector, or island survival game. Scripts are starting points; open and test them in Roblox Studio before publishing.
- Makes no claim to automatically publish to Roblox. Roblox Studio and a Roblox account are needed for testing and publishing. The Roblox platform's current requirements and policies apply.
- Uses browser storage only for the current UI state; there is no account or cloud-save system yet. Reloading clears the current model.

## Research notes

Existing browser-first 3D products commonly combine a text/image prompt, an interactive 3D preview, iteration, and export (often GLB). More capable text-to-3D services generally rely on remote inference and may meter generation with credits; “free” does not necessarily mean unlimited. Roblox-oriented creator workflows commonly produce an asset or a code/script and require import/testing in Roblox Studio rather than publishing directly from a third-party webpage.

Forgeplay uses the same approachable browser workflow but keeps the prototype truly free by using procedural geometry and open-source Three.js instead of a paid inference API. This avoids accounts, API secrets, and per-generation costs, at the trade-off of much narrower prompt understanding and simpler models. Roblox game scripts are generated as templates, not complete AI-authored game projects.

Research consulted for the product approach:

- Rosebud AI, 3D model creation and engine workflow: https://rosebud.ai/3d-models
- Three.js documentation: https://threejs.org/docs/
- Roblox Creator Hub: https://create.roblox.com/docs

## Development

`npm run build` runs the production build. The app is a Vite + vanilla JavaScript project; Three.js is the only runtime dependency.
