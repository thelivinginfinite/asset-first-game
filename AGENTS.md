# Project instructions

- Use the order in [the roadmap](docs/ROADMAP.md). Treat creative decisions marked TBD as open until the user establishes them.
- Preserve existing files and approved artwork. Keep editable masters under `assets/source/` and write derived exports under `public/assets/`. Never overwrite a source artwork file during export, processing, or validation.
- Use lowercase kebab-case asset names and match path case exactly. Resolve Phaser loader paths through Vite’s base URL as described in [the architecture](docs/ARCHITECTURE.md).
- Keep game rules independent of Phaser scenes and DOM UI where practical. Put scene presentation in `src/game/scenes/` and HTML or CSS UI in `src/ui/`. Add modules and dependencies when a concrete need arises.
- Update [the inventory](docs/ASSETS.md) when introducing approved assets. Record decisions in the relevant document once established.
- Keep changes focused. Read the relevant files and docs for the current task and reuse existing exports and verification when appropriate.
- For runtime changes, run `npm run typecheck` and `npm run build`, then exercise the affected path in the browser. Run the Pages workflow only when the user requests publication.
