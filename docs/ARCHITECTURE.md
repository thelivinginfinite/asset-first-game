# Architecture

`index.html` provides the canvas host. `src/main.ts` initializes Phaser and registers `EnvironmentTestScene`. The test scene in `src/game/scenes/` renders the startup status. Browser shell styles live in `src/ui/`. Future game rules and state belong in `src/game/gameplay/`. Keep those modules independent of the rendering and UI layers where practical.

## Asset loading

Files under `public/assets/` are copied to `dist/assets/` and retain their names. Use `import.meta.env.BASE_URL` followed by a path relative to `public/` when passing URLs to Phaser loaders. For example, use `${import.meta.env.BASE_URL}assets/props/example.png` in a template literal. Keep filenames case-sensitive and use forward slashes in URLs. When metadata refers to related files, preserve the relative layout during export.

Future reusable asset processors belong in `tools/assets/`. Use `assets/source/` as read-only input and put approved outputs in `public/assets/`.

## Build and deployment

TypeScript checks code in strict mode. Vite serves the app in development and builds the static `dist/` site. Relative URLs support both root and repository-path hosting. The manually triggered GitHub Actions workflow runs the type check and build before uploading `dist/` to Pages.
