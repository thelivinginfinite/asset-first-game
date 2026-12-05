# Asset-first 2D game

A browser game project built with Phaser, TypeScript, and Vite. The current scene displays “Phaser environment ready.” Game title, genre, visual direction, and mechanics are TBD.

## Local development

Use Node.js 24 and npm. On the initialized Windows workspace, you can put the project-local Node.js on PATH for the current PowerShell session with `$env:Path = "$PWD\.local-tools\node;$env:Path"`. If your PowerShell policy blocks `npm.ps1`, use `npm.cmd` in the commands below.

| Command | Result |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm run build` | Produce the static site in `dist/` |
| `npm run preview` | Serve the production build locally |

Open the URL printed by Vite to confirm the test scene appears.

## Artwork and assets

Save concept work in `assets/source/concept-art/`, visual references in `assets/source/references/`, and editable production masters in the matching folders under `assets/source/`. Export approved runtime files to `public/assets/`. See the [asset inventory](docs/ASSETS.md) and [art standards](docs/ART_STYLE.md) for naming and metadata.

## GitHub Pages

When ready to publish, set the Pages source to **GitHub Actions** under the GitHub repository’s **Settings → Pages**. Run **Deploy to GitHub Pages** manually from the Actions tab. The workflow checks types, builds the site, and uploads `dist/`. Vite emits relative URLs so the same build can run under the repository path or at a domain root.
