# From cult-ui

These components are ported from [cult-ui](https://github.com/nolly-studio/cult-ui) (commit `d71b142`, October 2026), a
library of [shadcn/ui](https://ui.shadcn.com) components by Jordan Gilliam, under the MIT License below.

| Here                    | In cult-ui             | What's different                                                                     |
| ----------------------- | ---------------------- | ------------------------------------------------------------------------------------ |
| `TextureButton.jsx`     | `texture-button`       | The site's sizes and two variants; a visible keyboard focus                          |
| `MinimalCard.jsx`       | `minimal-card`         | Images through `next/image`, at their own 16:9 shape                                 |
| `TextureCard.jsx`       | `texture-card`         | The dark look only, as the site is always dark                                       |
| `RollingNumber.jsx`     | `rolling-number`       | The same spring without Motion; starts when it's seen, and reads texts such as "10+" |
| `GradientAnimation.jsx` | `bg-animated-gradient` | Gradients that fade into each other in CSS, which browsers draw without repainting   |

cult-ui is written in TypeScript for Tailwind CSS 4, shadcn's color names and the Motion library. The site uses
JavaScript, Tailwind CSS 3 and its own colors (`alpha`, `beta`, `omega`: `styles/theme.*.js`), so its installer
(`npx shadcn add`) doesn't fit here. To add another component, copy it from
`apps/www/registry/default/ui` there and translate: `neutral-*` and `stone-*` to `omega-*`, keep the `dark:` classes
without `dark:`, `cn()` to `clsx`, and animations to CSS where possible. All of them stand still for visitors who asked
their device for less motion.

## License

MIT License

Copyright (c) 2023 Jordan-Gilliam

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
