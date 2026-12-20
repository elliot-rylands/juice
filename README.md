![Juice film. A grey button gets a drop of juice and comes alive, then a grid of components follows.](juice-film.gif)

**Add life to your codebase.** Juice is an open-source toolkit for adding delightful interactions and behaviours to existing interfaces: 101 of them, for the components you **already have**, in React or on any website (WordPress, Webflow, Framer, Shopify, plain HTML). Wrap a component, say what it should do, and Juice works out the rest.

*Less boilerplate. More personality.*

**[juice-dev-kappa.vercel.app](https://juice-dev-kappa.vercel.app)** · [Playground](https://juice-dev-kappa.vercel.app/playground.html)

**Use it today.** Drop one script tag on any site:

```html
<script src="https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.min.js" defer></script>
```

Or, in a React project:

```bash
npx github:elliot-rylands/juice init
```

The shorter `npx juice-dev init` lands on npm in January 2027. [Get notified](https://juice-dev-kappa.vercel.app/#notify), or watch this repo's releases (Watch › Custom › Releases).

## From the playground

<table>
<tr>
<td><img src="docs/gifs/splash.gif" alt="Splash and boing on a button" width="240"></td>
<td><img src="docs/gifs/holo.gif" alt="Holo foil and sparkle on a collector card" width="240"></td>
<td><img src="docs/gifs/tilt.gif" alt="Tilt and spotlight on a feature card" width="240"></td>
</tr>
<tr>
<td align="center"><code>juice:splash press:boing</code></td>
<td align="center"><code>hover:holo hover:sparkle</code></td>
<td align="center"><code>hover:tilt hover:spotlight</code></td>
</tr>
<tr>
<td><img src="docs/gifs/fizz.gif" alt="Fizz and lift on a button" width="240"></td>
<td><img src="docs/gifs/draw.gif" alt="Path draw on a lightning bolt" width="240"></td>
<td><img src="docs/gifs/orbit.gif" alt="Orbiting dots around an icon button" width="240"></td>
</tr>
<tr>
<td align="center"><code>juice:fizz hover:lift</code></td>
<td align="center"><code>path:draw</code></td>
<td align="center"><code>path:orbit</code></td>
</tr>
</table>

That one line copies Juice into your app, finds your components, and adds a **Lookbook** where you click behaviours onto your own components and watch them come alive. No new design system, no lock-in: the code lands in your repo and it is yours.

## Why Juice

Most motion libraries hand you *their* animated components. At work you rarely want a new button. You want **your** button, the one in your design system, to lift on hover and sink when pressed. Juice adds behaviours, not components.

- **Smart.** Juice detects what it is wrapping (button, card, text, image, icon, form field or list) and skips what would look wrong. Holo foil on a headline? Skipped, with a reason.
- **Accessible and non-destructive.** Juice never rewrites your components, it wraps them. Hover effects switch off on touch screens, movement switches off for people who prefer reduced motion, and everything animates transform, opacity or filter only.
- **Tiered.** Every behaviour is 🟢 tame, 🟡 lively or 🟣 bold. Cap it with `maxTier="tame"` for product UI and let marketing pages go bold.
- **One feel.** Durations, easings and springs come from one `tokens.ts`, so every interaction in the product feels related.
- **A Lookbook that runs anywhere.** Locally, or on any environment you deploy, like staging. Click behaviours, see them live, copy the code.

## Use it

```tsx
import { Juice } from '@/juice'

<Juice on="hover:lift press:sink">
  <Button>Book now</Button>
</Juice>

<Juice on="hover:holo hover:sparkle" block>
  <CollectorCard />
</Juice>

<Juice on="scroll:reveal text:count">
  <Stat value="12,480" />
</Juice>
```

| Prop | What it does |
|---|---|
| `on` | Space separated behaviours |
| `block` | Block layout for cards and sections (inline by default) |
| `maxTier` | `"tame"`, `"lively"` or `"bold"` |
| `kind` | Tell Juice what it is wrapping if detection gets it wrong |
| `force` | Run everything you asked for, skipping the smart checks |
| `onResolve` | Find out what ran, what was skipped and why |

Pick behaviours that write the same things and the later one wins, so `enter:rise loop:float` will not fight itself.

## Use it anywhere

No React? No build step? One script tag runs Juice on any site, with the same smart rules.

```html
<script src="https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.min.js" defer></script>

<button data-juice="hover:lift juice:splash">Book now</button>
<div class="juice-hover-holo juice-hover-sparkle">…</div>
```

Every behaviour also works as a class, `juice-{category}-{name}`, so `hover:tilt` is `juice-hover-tilt`. Optional attributes: `data-juice-tier`, `data-juice-kind`, `data-juice-force`. Juice watches the page, so content added later comes alive too.

| Platform | How |
|---|---|
| **WordPress** | Install [the plugin zip](https://juice-dev-kappa.vercel.app/juice-wordpress.zip), then add classes in a block's *Advanced › Additional CSS class(es)*. Settings › Juice caps the tier. Source in [`integrations/wordpress`](integrations/wordpress/juice). |
| **Webflow** | Paste the script in *Site settings › Custom code › Footer*, then add a `data-juice` custom attribute. [Guide](integrations/webflow/README.md). |
| **Framer** | Paste [`Juice.tsx`](integrations/framer/Juice.tsx) as a code override, then pick `withSplash`, `withHolo`, `withLiquid` and more. Make your own with `juice("path:trace hover:tilt")`. |
| **Shopify, Squarespace, Wix** | Paste the script into site-wide footer code, then use attributes or classes. |
| **Anything with JavaScript** | `Juice.apply(el, "hover:lift juice:fizz")` returns `{ kind, active, skipped, destroy }`. ESM build: `cdn/juice.esm.js`. |

## The CLI

```bash
npx github:elliot-rylands/juice init     # copy Juice in, find components, add the Lookbook (Next.js and Vite)
npx github:elliot-rylands/juice update   # refresh Juice and keep your tokens
npx github:elliot-rylands/juice list     # every behaviour and its tier
npx github:elliot-rylands/juice check    # find animations that will feel janky, like transition-all
```

After `init`, open `/juice` (Next.js) or `/juice.html` (Vite) in your dev server. Edit `juice.stories.tsx` so each component has real props.

## Behaviours

**Hover**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `hover:lift` | 🟢 tame | button, card, media, icon, block | Rises a few pixels. |
| `hover:grow` | 🟢 tame | button, card, media, icon | Scales up slightly. |
| `hover:shadow` | 🟢 tame | card, media, block | The shadow deepens, as if it is lifting off the page. |
| `hover:glow` | 🟡 lively | button, card, icon, media | A soft brand glow that follows the shape. Set --juice-glow for the colour. |
| `hover:radius` | 🟢 tame | button, card, media | Corners round off a little more. |
| `hover:pill` | 🟡 lively | button | Square button melts into a pill. |
| `hover:nudge` | 🟢 tame | button, text, card | The icon or arrow slides forward. |
| `hover:underline` | 🟢 tame | text, button | An underline draws in from the left. |
| `hover:spin` | 🟡 lively | icon | Icons do a quarter turn. |
| `hover:tilt` | 🟡 lively | card, media, block | Tilts towards the pointer like a card in your hand. |
| `hover:magnetic` | 🟡 lively | button, icon | Leans towards the pointer, then springs back. |
| `hover:shine` | 🟡 lively | button, card, media | A sheen sweeps across once. |
| `hover:spotlight` | 🟡 lively | card, media, block | A soft light follows the pointer across the surface. |
| `hover:beam` | 🟣 bold | card, button, media | A light runs round the edge. |
| `hover:holo` | 🟣 bold | card, media | Shiny foil and glare that move as it tilts, like a rare trading card. |
| `hover:sparkle` | 🟣 bold | button, card, icon, media, text | Little stars twinkle around it. |
| `hover:liquid` | 🟣 bold | media, card, text, button | Ripples like it is under water. |
| `hover:xray` | 🟣 bold | media, card | A circle of juice follows the pointer and shows it in another light. |
| `hover:blob` | 🟡 lively | card, media, block, button | A soft, gooey blob of colour trails the pointer inside it. |
| `hover:glitch` | 🟣 bold | text, media, button, icon | A quick RGB-split glitch, and the odd twitch while hovered. |
| `hover:neon` | 🟣 bold | text, button, icon | Flickers into a neon glow, like a sign warming up. |
| `hover:depth` | 🟡 lively | card, block | The layers inside move at different depths with the pointer. |
| `hover:jelly` | 🟡 lively | button, icon, card | Wobbles like jelly when the pointer arrives. |
| `hover:twirl` | 🟣 bold | icon, media, button | Spins all the way round on its Y axis. |
| `hover:cursor` | 🟡 lively | card, media, block, button | Swaps the cursor for a springy ring that chases the pointer. |

**Press**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `press:sink` | 🟢 tame | button, card, icon, media, block | Presses down a touch, like a key. |
| `press:pop` | 🟡 lively | button, card, icon, media, block | A bouncy squeeze and release. |
| `press:squish` | 🟡 lively | button, icon | Squashes wide and short, then springs back. |
| `press:ripple` | 🟢 tame | button, card, block | A ripple spreads from where you clicked. |
| `press:ring` | 🟡 lively | button, icon | A ring pulses out from the edge. |
| `press:shake` | 🟡 lively | button, input, card | A quick "no". Good for errors and locked actions. |
| `press:confetti` | 🟣 bold | button, icon, card | Confetti bursts from the click. Save it for real wins. |
| `press:explode` | 🟣 bold | button, icon, card, media | Bursts into juicy pixels, then pulls itself back together. |
| `press:boing` | 🟡 lively | button, icon, media | Squashes, jumps and lands with a boing. |
| `press:stamp` | 🟡 lively | button, icon, card | A heavy rubber stamp: thunk, with an ink ring. |

**Enter**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `enter:fade` | 🟢 tame | anything | Fades in. |
| `enter:rise` | 🟢 tame | anything | Fades in while rising into place. |
| `enter:slide` | 🟢 tame | anything | Slides in from the left. |
| `enter:zoom` | 🟡 lively | anything | Grows in from slightly smaller. |
| `enter:blur` | 🟡 lively | anything | Comes into focus from a blur. |
| `enter:drop` | 🟡 lively | button, icon, card, block, media | Drops in from above with a bounce. |
| `enter:flip` | 🟣 bold | card, media, block | Flips up into place in 3D. |
| `enter:wipe` | 🟡 lively | media, card, text, block | Revealed by a wipe from the left. |
| `enter:stagger` | 🟢 tame | list, block, card | Each item arrives one after another. |
| `enter:ink` | 🟡 lively | anything | Spreads open from the middle like a drop of ink. |
| `enter:unfold` | 🟡 lively | card, block, media, list | Unfolds downwards like a paper card. |
| `enter:pixel` | 🟣 bold | media, card, block, button | Revealed tile by tile, like it is loading in from another dimension. |

**Scroll**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `scroll:reveal` | 🟢 tame | anything | Rises into view the first time it scrolls on screen. |
| `scroll:stagger` | 🟢 tame | list, block | Items reveal one by one as the list scrolls in. |
| `scroll:parallax` | 🟡 lively | media, card, block, text, icon | Drifts at a different speed to the page. |
| `scroll:scale` | 🟡 lively | card, media, block | Grows to full size as it scrolls into the middle. |
| `scroll:fade` | 🟢 tame | anything | Opacity follows the scroll, in and out. |
| `scroll:rotate` | 🟣 bold | media, icon, card | Turns slightly as the page moves. |
| `scroll:drift` | 🟡 lively | text, media, block | Slides sideways with the scroll. Lovely for big headlines. |
| `scroll:focus` | 🟡 lively | media, text, card | Sharp in the middle of the screen, blurred at the edges. |
| `scroll:skew` | 🟣 bold | media, text, card, block | Skews with the speed of your scroll, then snaps straight. |
| `scroll:unmask` | 🟡 lively | media, card, block | Unmasked from the bottom up as you scroll. |

**Drag**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `drag:free` | 🟡 lively | card, media, icon, block | Pick it up and put it anywhere. |
| `drag:snap` | 🟡 lively | card, media, icon, button, block | Stretch it out and it springs home. |
| `drag:x` | 🟢 tame | card, media, block | Drags sideways only, with a rubber-band edge. |
| `drag:rubber` | 🟣 bold | icon, button, card, media | Stretches like rubber towards your pull, then snaps back. |
| `drag:throw` | 🟣 bold | icon, card, media, block | Throw it: it flies with momentum and bounces off the edges of its container. |

**Swipe**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `swipe:dismiss` | 🟡 lively | card, block, media | Flick it left or right to dismiss. It comes back in the Lookbook so you can try again. |
| `swipe:up` | 🟡 lively | card, block, media | Flick it up and away, like a notification. |

**Loop**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `loop:float` | 🟡 lively | icon, media, card, button, block | Bobs gently, forever. |
| `loop:pulse` | 🟡 lively | button, icon | Breathes in and out to draw the eye. |
| `loop:wiggle` | 🟡 lively | icon, button | A little nudge every few seconds. |
| `loop:spin` | 🟢 tame | icon | A slow, steady turn. Loaders and badges. |
| `loop:shimmer` | 🟢 tame | card, media, block, button | A light sweep on repeat. Great for skeletons and "new" things. |
| `loop:breathe` | 🟣 bold | button, card, icon | The glow swells and fades on a loop. |
| `loop:morph` | 🟣 bold | media, icon, block | Corners morph like a living blob, forever. |
| `loop:aurora` | 🟣 bold | button, card, media, icon | A slow aurora of juice colours glows behind it. |
| `loop:heartbeat` | 🟡 lively | icon, button | Beats like a heart. Lovely for favourites and likes. |

**Focus**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `focus:ring` | 🟢 tame | input, button | A soft brand ring blooms when it takes focus. |
| `focus:lift` | 🟢 tame | input, card | Rises slightly while you are typing in it. |
| `focus:sparks` | 🟡 lively | input | Sparks fly from the caret as you type. |

**Text**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `text:wave` | 🟡 lively | text, button | Letters ripple on hover. |
| `text:type` | 🟡 lively | text | Types itself out on arrival. |
| `text:scramble` | 🟣 bold | text, button | Decodes from random characters, and again on hover. |
| `text:count` | 🟢 tame | text, card, block | Numbers count up from zero when they come into view. |
| `text:repel` | 🟣 bold | text | Letters scatter away from the pointer, then settle. |
| `text:flap` | 🟣 bold | text, button | An airport board: each letter flips through characters and lands. |
| `text:assemble` | 🟣 bold | text | Letters fly in from everywhere and build the word. |
| `text:juicy` | 🟡 lively | text | A juicy gradient sweeps through the text, on repeat. |
| `text:highlight` | 🟢 tame | text | A marker highlight swipes in behind the text as it scrolls into view. |

**Path: drawn and flown along curves**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `path:draw` | 🟡 lively | icon, media, card, button, block, text | Draws its SVG strokes like a pen. No SVG inside? It draws an outline round the element. |
| `path:scroll-draw` | 🟡 lively | icon, media, card, block | The scroll position holds the pen: scroll down and it draws itself. |
| `path:trace` | 🟣 bold | button, card, media | A comet of light races round the edge while hovered. |
| `path:scribble` | 🟡 lively | button, text, icon, card | A hand-drawn marker circle scribbles round it. |
| `path:swoop` | 🟣 bold | button, icon, card, media, block | Arrives along a curved flight path and lands home. |
| `path:follow` | 🟣 bold | anything | Travels along any SVG path you give it in data-juice-path. |
| `path:loop` | 🟣 bold | icon, button | Does a loop-the-loop on hover. |
| `path:hop` | 🟡 lively | icon, button, media | A happy little hop along an arc when pressed. |
| `path:orbit` | 🟣 bold | icon, button, media, card | Little satellites orbit it forever. |

**Juice: our signature set**

| Behaviour | Tier | Works on | What it does |
|---|---|---|---|
| `juice:drip` | 🟣 bold | button, card, media, text, icon | Juice drips off the bottom edge while hovered. |
| `juice:splash` | 🟣 bold | button, card, icon, media | A juicy splash bursts from the click and falls with gravity. |
| `juice:fizz` | 🟡 lively | button, card, media | Bubbles fizz up from the bottom while hovered. |
| `juice:pour` | 🟣 bold | card, button, media, block | Juice pours in, fills it to the brim, then drains to reveal it. |
| `juice:slosh` | 🟡 lively | button, card, block | A gentle wave sloshes inside it, forever. Great for progress bars. |
| `juice:thunder` | 🟣 bold | button, card, icon, media | A lightning bolt strikes where you click. |
| `juice:trail` | 🟡 lively | card, media, block, button | A trail of juice dots follows the pointer. |

Also included: `<ScrollProgress />`, a reading bar for the top of the page.

## Make it yours

```css
:root {
  --juice-accent: #F53688; /* ripples, rings, underlines, spotlights */
  --juice-glow: rgb(245 54 136 / 0.5); /* glow and breathe */
}
```

Springs, durations and distances live in `src/juice/tokens.ts`.

## Run the playground

```bash
git clone https://github.com/elliot-rylands/juice && cd juice
npm install && npm run dev
```

## Built with

React, Tailwind CSS and [Motion](https://motion.dev). Brand colours: Blackcurrant `#0B0A10`, Dragonfruit `#D525D9`, Guava `#F53688`, Tangerine `#FF923D`, Lemon `#FFD43B`. Type: Geist and Geist Mono.

## Coming next

- Apply from the Lookbook straight into your source files, as a reviewable diff
- A rules file so Claude and Cursor reach for Juice behaviours and your tokens
- Page transitions and shared layout morphs
- A Figma plugin that previews behaviours on frames

MIT licensed. Made by [Elliot Rylands](https://elliotrylands.com).

**Good code. Better feels.** Get juicy. 🧃
