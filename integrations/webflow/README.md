# Juice for Webflow

1. **Site settings > Custom code > Footer code**, paste:

   ```html
   <script src="https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.min.js" defer></script>
   ```

2. Select any element, open **Element settings > Custom attributes**, and add:

   | Name | Value |
   |---|---|
   | `data-juice` | `hover:lift juice:splash` |

   Or add classes like `juice-hover-tilt` in the Selector field.

3. Publish. Juice runs on the live site (custom code does not run in the Designer canvas).

Optional attributes: `data-juice-tier="tame"`, `data-juice-kind="card"`, `data-juice-force`.
