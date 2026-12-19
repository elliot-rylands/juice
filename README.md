<img src=".github/preview.gif" width="100%" alt="Juice: add life to your codebase">

**Add life to your codebase.** Juice is an open-source toolkit for adding delightful interactions and behaviours to existing interfaces: 57 of them, for the React and Tailwind components you **already have**. Wrap a component, say what it should do, and Juice works out the rest.

*Less boilerplate. More personality.*

**[juice-dev-kappa.vercel.app](https://juice-dev-kappa.vercel.app)** · [Playground](https://juice-dev-kappa.vercel.app/playground.html)

https://github.com/user-attachments/assets/2acb4a70-3e48-4ac3-8996-f4fe8a94055b

```bash
npx juice-dev init
```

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

## The CLI

```bash
npx juice-dev init     # copy Juice in, find components, add the Lookbook (Next.js and Vite)
npx juice-dev update   # refresh Juice and keep your tokens
npx juice-dev list     # every behaviour and its tier
npx juice-dev check    # find animations that will feel janky, like transition-all
```

After `init`, open `/juice` (Next.js) or `/juice.html` (Vite) in your dev server. Edit `juice.stories.tsx` so each component has real props.

## Behaviours

**Hover**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `hover:lift` | 🟢 tame | button | Rises a few pixels. |
| `hover:grow` | 🟢 tame | button | Scales up slightly. |
| `hover:shadow` | 🟢 tame | card, media, block | The shadow deepens, as if it is lifting off the page. |
| `hover:glow` | 🟡 lively | button | A soft brand glow that follows the shape. Set --juice-glow for the colour. |
| `hover:radius` | 🟢 tame | button | Corners round off a little more. |
| `hover:pill` | 🟡 lively | button | Square button melts into a pill. |
| `hover:nudge` | 🟢 tame | button | The icon or arrow slides forward. |
| `hover:underline` | 🟢 tame | text | An underline draws in from the left. |
| `hover:spin` | 🟡 lively | icon | Icons do a quarter turn. |
| `hover:tilt` | 🟡 lively | card, media, block | Tilts towards the pointer like a card in your hand. |
| `hover:magnetic` | 🟡 lively | button | Leans towards the pointer, then springs back. |
| `hover:shine` | 🟡 lively | button | A sheen sweeps across once. |
| `hover:spotlight` | 🟡 lively | card, media, block | A soft light follows the pointer across the surface. |
| `hover:beam` | 🟣 bold | card | A light runs round the edge. |
| `hover:holo` | 🟣 bold | card | Shiny foil and glare that move as it tilts, like a rare trading card. |
| `hover:sparkle` | 🟣 bold | button | Little stars twinkle around it. |

**Press**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `press:sink` | 🟢 tame | button, card, icon, media, block | Presses down a touch, like a key. |
| `press:pop` | 🟡 lively | button, card, icon, media, block | A bouncy squeeze and release. |
| `press:squish` | 🟡 lively | button | Squashes wide and short, then springs back. |
| `press:ripple` | 🟢 tame | button | A ripple spreads from where you clicked. |
| `press:ring` | 🟡 lively | button | A ring pulses out from the edge. |
| `press:shake` | 🟡 lively | button | A quick "no". Good for errors and locked actions. |
| `press:confetti` | 🟣 bold | button | Confetti bursts from the click. Save it for real wins. |

**Enter**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `enter:fade` | 🟢 tame | anything | Fades in. |
| `enter:rise` | 🟢 tame | anything | Fades in while rising into place. |
| `enter:slide` | 🟢 tame | anything | Slides in from the left. |
| `enter:zoom` | 🟡 lively | anything | Grows in from slightly smaller. |
| `enter:blur` | 🟡 lively | anything | Comes into focus from a blur. |
| `enter:drop` | 🟡 lively | button | Drops in from above with a bounce. |
| `enter:flip` | 🟣 bold | card, media, block | Flips up into place in 3D. |
| `enter:wipe` | 🟡 lively | media | Revealed by a wipe from the left. |
| `enter:stagger` | 🟢 tame | list | Each item arrives one after another. |

**Scroll**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `scroll:reveal` | 🟢 tame | anything | Rises into view the first time it scrolls on screen. |
| `scroll:stagger` | 🟢 tame | list | Items reveal one by one as the list scrolls in. |
| `scroll:parallax` | 🟡 lively | media | Drifts at a different speed to the page. |
| `scroll:scale` | 🟡 lively | card, media, block | Grows to full size as it scrolls into the middle. |
| `scroll:fade` | 🟢 tame | anything | Opacity follows the scroll, in and out. |
| `scroll:rotate` | 🟣 bold | media | Turns slightly as the page moves. |
| `scroll:drift` | 🟡 lively | text | Slides sideways with the scroll. Lovely for big headlines. |
| `scroll:focus` | 🟡 lively | media | Sharp in the middle of the screen, blurred at the edges. |

**Drag**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `drag:free` | 🟡 lively | card | Pick it up and put it anywhere. |
| `drag:snap` | 🟡 lively | card | Stretch it out and it springs home. |
| `drag:x` | 🟢 tame | card | Drags sideways only, with a rubber-band edge. |

**Swipe**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `swipe:dismiss` | 🟡 lively | card | Flick it left or right to dismiss. It comes back in the Lookbook so you can try again. |
| `swipe:up` | 🟡 lively | card | Flick it up and away, like a notification. |

**Loop**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `loop:float` | 🟡 lively | icon | Bobs gently, forever. |
| `loop:pulse` | 🟡 lively | button | Breathes in and out to draw the eye. |
| `loop:wiggle` | 🟡 lively | icon | A little nudge every few seconds. |
| `loop:spin` | 🟢 tame | icon | A slow, steady turn. Loaders and badges. |
| `loop:shimmer` | 🟢 tame | card | A light sweep on repeat. Great for skeletons and "new" things. |
| `loop:breathe` | 🟣 bold | button | The glow swells and fades on a loop. |

**Focus**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `focus:ring` | 🟢 tame | input | A soft brand ring blooms when it takes focus. |
| `focus:lift` | 🟢 tame | input | Rises slightly while you are typing in it. |

**Text**

| Behaviour | Tier | Made for | What it does |
|---|---|---|---|
| `text:wave` | 🟡 lively | text | Letters ripple on hover. |
| `text:type` | 🟡 lively | text | Types itself out on arrival. |
| `text:scramble` | 🟣 bold | text | Decodes from random characters, and again on hover. |
| `text:count` | 🟢 tame | text | Numbers count up from zero when they come into view. |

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

MIT licensed. Made by [Elliot Rylands](https://elliotrylands.com).

**Good code. Better feels.** Get juicy. 🧃
