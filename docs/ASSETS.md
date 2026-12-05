# Asset inventory

Originals and editable masters live under `assets/source/`. The directory under `public/assets/` holds approved game-ready exports. Vite copies the public directory into the build. Keep any private references, editable artwork, and working files in the source directory tree and review rights before sharing the repository.

| Category | Source folder | Runtime folder |
| --- | --- | --- |
| Concept art and visual references | `concept-art/`, `references/` | — |
| Characters, enemies, and NPCs | `characters/`, `enemies/`, `npcs/` | Same |
| Sprite sheets and animations | `spritesheets/`, `animations/` | Same |
| Terrain tilesets | `tilesets/` | Same |
| Environmental props and backgrounds | `props/`, `backgrounds/` | Same |
| Items, weapons, and equipment | `items/`, `weapons/`, `equipment/` | Same |
| Visual effects | `effects/` | Same |
| UI assets and fonts | `ui/`, `fonts/` | Same |
| Music and sound effects | `audio/music/`, `audio/sfx/` | Same |

## Approved exports

The inventory is empty. Add one entry per logical asset when approved. Record the asset ID, category, source path, runtime file paths, creator, license or attribution, and approval status. Include relevant technical metadata such as dimensions, frame size and count, timing, pivot, tile size, duration, or loop points. Record export settings when they are needed to regenerate the asset.
