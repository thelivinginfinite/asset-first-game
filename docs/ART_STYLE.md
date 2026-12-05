# Art style and asset standards

| Decision | Status |
| --- | --- |
| Visual style, references, and palette | TBD |
| Camera perspective and composition | TBD |
| Target resolution, sprite scale, and tile size | TBD |
| Animation cadence and pivot conventions | TBD |
| UI typography, layout, and accessibility targets | TBD |
| Runtime formats and size budgets | TBD |

Keep editable files, layers, and visual references in `assets/source/`. Export approved derivatives separately to `public/assets/` and retain the information needed to reproduce them. Preserve originals during all processing.

Use descriptive lowercase kebab-case for new asset paths and filename stems. Keep variants distinguishable by name. Verify dimensions and transparency where applicable, inspect animation frame order and timing, and confirm relevant license or attribution requirements before shipping.
