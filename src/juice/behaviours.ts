import { animate, type MotionValue, type HTMLMotionProps } from 'motion/react'
import type { Kind } from './detect'
import * as fx from './effects'
import { distances, durations, easings, springs } from './tokens'

export type Category = 'hover' | 'press' | 'enter' | 'scroll' | 'drag' | 'swipe' | 'loop' | 'focus' | 'text'
export type Tier = 'tame' | 'lively' | 'bold'

export type BehaviourContext = {
  x: MotionValue<number>
  y: MotionValue<number>
  rotateX: MotionValue<number>
  rotateY: MotionValue<number>
  opacity: MotionValue<number>
  parallaxY: MotionValue<number>
  scrubScale: MotionValue<number>
  scrubOpacity: MotionValue<number>
  scrubRotate: MotionValue<number>
  scrubX: MotionValue<number>
  scrubBlur: MotionValue<string>
}

type Props = HTMLMotionProps<'div'>

export type Behaviour = {
  id: `${Category}:${string}`
  category: Category
  label: string
  description: string
  /** How much it moves: tame for product UI, bold for marketing moments. */
  tier: Tier
  /** What it suits. Juice skips it on anything else unless you pass force. */
  fits: Kind[] | 'any'
  /** Needs a mouse or trackpad. Skipped on touch screens. */
  pointer?: boolean
  /** Kept when someone prefers reduced motion (opacity or colour only). */
  safeWhenReduced?: boolean
  build?: (ctx: BehaviourContext) => Props
  effect?: fx.Effect
}

const ALL_UI: Kind[] = ['button', 'card', 'media', 'icon', 'block', 'list', 'text', 'input']
const SURFACES: Kind[] = ['card', 'media', 'block']
const CLICKABLE: Kind[] = ['button', 'card', 'icon', 'media', 'block']

const glowOff = 'drop-shadow(0 0 0 rgb(0 0 0 / 0))'
const glowOn = 'drop-shadow(0 10px 22px var(--juice-glow, rgb(245 54 136 / 0.5)))'
const deepOff = 'drop-shadow(0 1px 2px rgb(16 24 40 / 0.06))'
const deepOn = 'drop-shadow(0 22px 28px rgb(16 24 40 / 0.18))'

const resetPointer = (ctx: BehaviourContext) => {
  for (const v of [ctx.x, ctx.y, ctx.rotateX, ctx.rotateY]) animate(v, 0, springs.gentle)
}

const offset = (e: React.PointerEvent<HTMLDivElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  return { dx: (e.clientX - (r.left + r.width / 2)) / (r.width / 2), dy: (e.clientY - (r.top + r.height / 2)) / (r.height / 2), w: r.width, h: r.height }
}

const tilt = (deg: number) => (ctx: BehaviourContext): Props => ({
  style: { rotateX: ctx.rotateX, rotateY: ctx.rotateY, transformPerspective: 800, transformStyle: 'preserve-3d' },
  onPointerMove: (e) => {
    const { dx, dy } = offset(e)
    animate(ctx.rotateY, dx * deg, springs.snappy)
    animate(ctx.rotateX, -dy * deg, springs.snappy)
  },
  onPointerLeave: () => resetPointer(ctx),
})

export const behaviours: Behaviour[] = [
  // ================================================================ HOVER
  { id: 'hover:lift', category: 'hover', label: 'Lift', tier: 'tame', fits: ['button', 'card', 'media', 'icon', 'block'], pointer: true,
    description: 'Rises a few pixels.',
    build: () => ({ whileHover: { y: -distances.small, transition: springs.snappy } }) },
  { id: 'hover:grow', category: 'hover', label: 'Grow', tier: 'tame', fits: ['button', 'card', 'media', 'icon'], pointer: true,
    description: 'Scales up slightly.',
    build: () => ({ whileHover: { scale: 1.04, transition: springs.snappy } }) },
  { id: 'hover:shadow', category: 'hover', label: 'Deepen', tier: 'tame', fits: SURFACES, pointer: true, safeWhenReduced: true,
    description: 'The shadow deepens, as if it is lifting off the page.',
    build: () => ({ style: { filter: deepOff }, whileHover: { filter: deepOn, transition: { duration: durations.base, ease: easings.standard } } }) },
  { id: 'hover:glow', category: 'hover', label: 'Glow', tier: 'lively', fits: ['button', 'card', 'icon', 'media'], pointer: true, safeWhenReduced: true,
    description: 'A soft brand glow that follows the shape. Set --juice-glow for the colour.',
    build: () => ({ style: { filter: glowOff }, whileHover: { filter: glowOn, transition: { duration: durations.base, ease: easings.standard } } }) },
  { id: 'hover:radius', category: 'hover', label: 'Soften corners', tier: 'tame', fits: ['button', 'card', 'media'], pointer: true,
    description: 'Corners round off a little more.',
    effect: fx.radiusMorph((r, h) => Math.min(r + 12, h / 2)) },
  { id: 'hover:pill', category: 'hover', label: 'Pill', tier: 'lively', fits: ['button'], pointer: true,
    description: 'Square button melts into a pill.',
    effect: fx.radiusMorph((_r, h) => h / 2) },
  { id: 'hover:nudge', category: 'hover', label: 'Nudge arrow', tier: 'tame', fits: ['button', 'text', 'card'], pointer: true,
    description: 'The icon or arrow slides forward.',
    effect: fx.nudgeIcon },
  { id: 'hover:underline', category: 'hover', label: 'Underline', tier: 'tame', fits: ['text', 'button'], pointer: true, safeWhenReduced: true,
    description: 'An underline draws in from the left.',
    effect: fx.underline },
  { id: 'hover:spin', category: 'hover', label: 'Spin', tier: 'lively', fits: ['icon'], pointer: true,
    description: 'Icons do a quarter turn.',
    build: () => ({ whileHover: { rotate: 90, transition: springs.bouncy } }) },
  { id: 'hover:tilt', category: 'hover', label: '3D tilt', tier: 'lively', fits: SURFACES, pointer: true,
    description: 'Tilts towards the pointer like a card in your hand.',
    build: tilt(8) },
  { id: 'hover:magnetic', category: 'hover', label: 'Magnetic', tier: 'lively', fits: ['button', 'icon'], pointer: true,
    description: 'Leans towards the pointer, then springs back.',
    build: (ctx) => ({
      style: { x: ctx.x, y: ctx.y },
      onPointerMove: (e) => {
        const { dx, dy, w, h } = offset(e)
        animate(ctx.x, dx * Math.min(12, w * 0.12), springs.snappy)
        animate(ctx.y, dy * Math.min(10, h * 0.2), springs.snappy)
      },
      onPointerLeave: () => resetPointer(ctx),
    }) },
  { id: 'hover:shine', category: 'hover', label: 'Shine', tier: 'lively', fits: ['button', 'card', 'media'], pointer: true,
    description: 'A sheen sweeps across once.',
    effect: fx.shine },
  { id: 'hover:spotlight', category: 'hover', label: 'Spotlight', tier: 'lively', fits: SURFACES, pointer: true,
    description: 'A soft light follows the pointer across the surface.',
    effect: fx.spotlight },
  { id: 'hover:beam', category: 'hover', label: 'Border beam', tier: 'bold', fits: ['card', 'button', 'media'], pointer: true,
    description: 'A light runs round the edge.',
    effect: fx.borderBeam },
  { id: 'hover:holo', category: 'hover', label: 'Holo card', tier: 'bold', fits: ['card', 'media'], pointer: true,
    description: 'Shiny foil and glare that move as it tilts, like a rare trading card.',
    build: tilt(12), effect: fx.holo },
  { id: 'hover:sparkle', category: 'hover', label: 'Sparkle', tier: 'bold', fits: ['button', 'card', 'icon', 'media', 'text'], pointer: true,
    description: 'Little stars twinkle around it.',
    effect: fx.sparkle },

  // ================================================================ PRESS
  { id: 'press:sink', category: 'press', label: 'Sink', tier: 'tame', fits: CLICKABLE,
    description: 'Presses down a touch, like a key.',
    build: () => ({ whileTap: { scale: 0.97, y: 1, transition: springs.snappy } }) },
  { id: 'press:pop', category: 'press', label: 'Pop', tier: 'lively', fits: CLICKABLE,
    description: 'A bouncy squeeze and release.',
    build: () => ({ whileTap: { scale: 0.9, transition: springs.bouncy } }) },
  { id: 'press:squish', category: 'press', label: 'Squish', tier: 'lively', fits: ['button', 'icon'],
    description: 'Squashes wide and short, then springs back.',
    build: () => ({ whileTap: { scaleX: 1.06, scaleY: 0.9, transition: springs.bouncy } }) },
  { id: 'press:ripple', category: 'press', label: 'Ripple', tier: 'tame', fits: ['button', 'card', 'block'], safeWhenReduced: true,
    description: 'A ripple spreads from where you clicked.',
    effect: fx.ripple },
  { id: 'press:ring', category: 'press', label: 'Ring', tier: 'lively', fits: ['button', 'icon'],
    description: 'A ring pulses out from the edge.',
    effect: fx.pulseRing },
  { id: 'press:shake', category: 'press', label: 'Shake', tier: 'lively', fits: ['button', 'input', 'card'],
    description: 'A quick "no". Good for errors and locked actions.',
    effect: fx.shake },
  { id: 'press:confetti', category: 'press', label: 'Confetti', tier: 'bold', fits: ['button', 'icon', 'card'],
    description: 'Confetti bursts from the click. Save it for real wins.',
    effect: fx.confetti },

  // ================================================================ ENTER
  { id: 'enter:fade', category: 'enter', label: 'Fade', tier: 'tame', fits: 'any', safeWhenReduced: true,
    description: 'Fades in.',
    build: () => ({ initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: durations.slow, ease: easings.enter } } }) },
  { id: 'enter:rise', category: 'enter', label: 'Rise', tier: 'tame', fits: 'any',
    description: 'Fades in while rising into place.',
    build: () => ({ initial: { opacity: 0, y: distances.medium }, animate: { opacity: 1, y: 0, transition: springs.gentle } }) },
  { id: 'enter:slide', category: 'enter', label: 'Slide in', tier: 'tame', fits: 'any',
    description: 'Slides in from the left.',
    build: () => ({ initial: { opacity: 0, x: -distances.large }, animate: { opacity: 1, x: 0, transition: springs.gentle } }) },
  { id: 'enter:zoom', category: 'enter', label: 'Zoom', tier: 'lively', fits: 'any',
    description: 'Grows in from slightly smaller.',
    build: () => ({ initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1, transition: springs.bouncy } }) },
  { id: 'enter:blur', category: 'enter', label: 'Focus in', tier: 'lively', fits: 'any',
    description: 'Comes into focus from a blur.',
    build: () => ({ initial: { opacity: 0, filter: 'blur(10px)' }, animate: { opacity: 1, filter: 'blur(0px)', transition: { duration: durations.slow, ease: easings.enter } } }) },
  { id: 'enter:drop', category: 'enter', label: 'Drop', tier: 'lively', fits: ['button', 'icon', 'card', 'block', 'media'],
    description: 'Drops in from above with a bounce.',
    build: () => ({ initial: { opacity: 0, y: -distances.large }, animate: { opacity: 1, y: 0, transition: springs.bouncy } }) },
  { id: 'enter:flip', category: 'enter', label: 'Flip', tier: 'bold', fits: SURFACES,
    description: 'Flips up into place in 3D.',
    build: () => ({ initial: { opacity: 0, rotateX: -70, transformPerspective: 800 }, animate: { opacity: 1, rotateX: 0, transition: springs.gentle } }) },
  { id: 'enter:wipe', category: 'enter', label: 'Wipe', tier: 'lively', fits: ['media', 'card', 'text', 'block'],
    description: 'Revealed by a wipe from the left.',
    build: () => ({ initial: { clipPath: 'inset(0 100% 0 0)' }, animate: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.8, ease: easings.standard } } }) },
  { id: 'enter:stagger', category: 'enter', label: 'Stagger', tier: 'tame', fits: ['list', 'block', 'card'],
    description: 'Each item arrives one after another.',
    effect: fx.staggerIn },

  // ================================================================ SCROLL
  { id: 'scroll:reveal', category: 'scroll', label: 'Reveal', tier: 'tame', fits: 'any',
    description: 'Rises into view the first time it scrolls on screen.',
    build: () => ({ initial: { opacity: 0, y: distances.large }, whileInView: { opacity: 1, y: 0, transition: springs.gentle }, viewport: { once: true, amount: 0.4 } }) },
  { id: 'scroll:stagger', category: 'scroll', label: 'Stagger reveal', tier: 'tame', fits: ['list', 'block'],
    description: 'Items reveal one by one as the list scrolls in.',
    effect: fx.staggerOnScroll },
  { id: 'scroll:parallax', category: 'scroll', label: 'Parallax', tier: 'lively', fits: ['media', 'card', 'block', 'text', 'icon'],
    description: 'Drifts at a different speed to the page.',
    build: (ctx) => ({ style: { y: ctx.parallaxY } }) },
  { id: 'scroll:scale', category: 'scroll', label: 'Scale up', tier: 'lively', fits: SURFACES,
    description: 'Grows to full size as it scrolls into the middle.',
    build: (ctx) => ({ style: { scale: ctx.scrubScale } }) },
  { id: 'scroll:fade', category: 'scroll', label: 'Fade scrub', tier: 'tame', fits: 'any', safeWhenReduced: true,
    description: 'Opacity follows the scroll, in and out.',
    build: (ctx) => ({ style: { opacity: ctx.scrubOpacity } }) },
  { id: 'scroll:rotate', category: 'scroll', label: 'Rotate', tier: 'bold', fits: ['media', 'icon', 'card'],
    description: 'Turns slightly as the page moves.',
    build: (ctx) => ({ style: { rotate: ctx.scrubRotate } }) },
  { id: 'scroll:drift', category: 'scroll', label: 'Drift sideways', tier: 'lively', fits: ['text', 'media', 'block'],
    description: 'Slides sideways with the scroll. Lovely for big headlines.',
    build: (ctx) => ({ style: { x: ctx.scrubX } }) },
  { id: 'scroll:focus', category: 'scroll', label: 'Focus scrub', tier: 'lively', fits: ['media', 'text', 'card'],
    description: 'Sharp in the middle of the screen, blurred at the edges.',
    build: (ctx) => ({ style: { filter: ctx.scrubBlur } }) },

  // ================================================================ DRAG
  { id: 'drag:free', category: 'drag', label: 'Free drag', tier: 'lively', fits: ['card', 'media', 'icon', 'block'],
    description: 'Pick it up and put it anywhere.',
    build: () => ({ drag: true, dragMomentum: true, whileDrag: { scale: 1.04, cursor: 'grabbing' }, style: { cursor: 'grab', touchAction: 'none' } }) },
  { id: 'drag:snap', category: 'drag', label: 'Snap back', tier: 'lively', fits: ['card', 'media', 'icon', 'button', 'block'],
    description: 'Stretch it out and it springs home.',
    build: () => ({
      drag: true, dragSnapToOrigin: true, dragElastic: 0.5, dragTransition: { bounceStiffness: 500, bounceDamping: 18 },
      whileDrag: { scale: 1.04, cursor: 'grabbing' }, style: { cursor: 'grab', touchAction: 'none' },
    }) },
  { id: 'drag:x', category: 'drag', label: 'Slide on X', tier: 'tame', fits: ['card', 'media', 'block'],
    description: 'Drags sideways only, with a rubber-band edge.',
    build: () => ({ drag: 'x', dragConstraints: { left: -80, right: 80 }, dragElastic: 0.2, style: { cursor: 'grab', touchAction: 'pan-y' } }) },

  // ================================================================ SWIPE
  { id: 'swipe:dismiss', category: 'swipe', label: 'Swipe away', tier: 'lively', fits: ['card', 'block', 'media'],
    description: 'Flick it left or right to dismiss. It comes back in the Lookbook so you can try again.',
    build: (ctx) => ({
      drag: 'x',
      style: { x: ctx.x, opacity: ctx.opacity, cursor: 'grab', touchAction: 'pan-y' },
      onDragEnd: (_e, info) => {
        if (Math.abs(info.offset.x) < 110 && Math.abs(info.velocity.x) < 600) { animate(ctx.x, 0, springs.snappy); return }
        const dir = Math.sign(info.offset.x || info.velocity.x) || 1
        animate(ctx.x, dir * 420, { duration: durations.base, ease: easings.exit })
        animate(ctx.opacity, 0, { duration: durations.base }).then(() => { ctx.x.set(0); animate(ctx.opacity, 1, { duration: durations.slow, delay: 0.4 }) })
      },
    }) },
  { id: 'swipe:up', category: 'swipe', label: 'Flick up', tier: 'lively', fits: ['card', 'block', 'media'],
    description: 'Flick it up and away, like a notification.',
    build: (ctx) => ({
      drag: 'y',
      style: { y: ctx.y, opacity: ctx.opacity, cursor: 'grab', touchAction: 'pan-x' },
      onDragEnd: (_e, info) => {
        if (info.offset.y > -70 && info.velocity.y > -500) { animate(ctx.y, 0, springs.snappy); return }
        animate(ctx.y, -260, { duration: durations.base, ease: easings.exit })
        animate(ctx.opacity, 0, { duration: durations.base }).then(() => { ctx.y.set(0); animate(ctx.opacity, 1, { duration: durations.slow, delay: 0.4 }) })
      },
    }) },

  // ================================================================ LOOP
  { id: 'loop:float', category: 'loop', label: 'Float', tier: 'lively', fits: ['icon', 'media', 'card', 'button', 'block'],
    description: 'Bobs gently, forever.',
    build: () => ({ animate: { y: [0, -6, 0], transition: { duration: 3, ease: 'easeInOut', repeat: Infinity } } }) },
  { id: 'loop:pulse', category: 'loop', label: 'Pulse', tier: 'lively', fits: ['button', 'icon'],
    description: 'Breathes in and out to draw the eye.',
    build: () => ({ animate: { scale: [1, 1.05, 1], transition: { duration: 1.8, ease: 'easeInOut', repeat: Infinity } } }) },
  { id: 'loop:wiggle', category: 'loop', label: 'Wiggle', tier: 'lively', fits: ['icon', 'button'],
    description: 'A little nudge every few seconds.',
    build: () => ({ animate: { rotate: [0, -4, 4, -3, 3, 0], transition: { duration: 0.6, repeat: Infinity, repeatDelay: 2.4 } } }) },
  { id: 'loop:spin', category: 'loop', label: 'Slow spin', tier: 'tame', fits: ['icon'],
    description: 'A slow, steady turn. Loaders and badges.',
    build: () => ({ animate: { rotate: 360, transition: { duration: 8, ease: 'linear', repeat: Infinity } } }) },
  { id: 'loop:shimmer', category: 'loop', label: 'Shimmer', tier: 'tame', fits: ['card', 'media', 'block', 'button'],
    description: 'A light sweep on repeat. Great for skeletons and "new" things.',
    effect: fx.shimmer },
  { id: 'loop:breathe', category: 'loop', label: 'Breathe glow', tier: 'bold', fits: ['button', 'card', 'icon'], safeWhenReduced: true,
    description: 'The glow swells and fades on a loop.',
    build: () => ({ style: { filter: glowOff }, animate: { filter: [glowOff, glowOn, glowOff], transition: { duration: 2.6, ease: 'easeInOut', repeat: Infinity } } }) },

  // ================================================================ FOCUS
  { id: 'focus:ring', category: 'focus', label: 'Ring', tier: 'tame', fits: ['input', 'button'], safeWhenReduced: true,
    description: 'A soft brand ring blooms when it takes focus.',
    effect: fx.focusRing },
  { id: 'focus:lift', category: 'focus', label: 'Lift', tier: 'tame', fits: ['input', 'card'],
    description: 'Rises slightly while you are typing in it.',
    effect: fx.focusLift },

  // ================================================================ TEXT
  { id: 'text:wave', category: 'text', label: 'Wave', tier: 'lively', fits: ['text', 'button'], pointer: true,
    description: 'Letters ripple on hover.',
    effect: fx.wave },
  { id: 'text:type', category: 'text', label: 'Typewriter', tier: 'lively', fits: ['text'],
    description: 'Types itself out on arrival.',
    effect: fx.typewriter },
  { id: 'text:scramble', category: 'text', label: 'Scramble', tier: 'bold', fits: ['text', 'button'],
    description: 'Decodes from random characters, and again on hover.',
    effect: fx.scramble },
  { id: 'text:count', category: 'text', label: 'Count up', tier: 'tame', fits: ['text', 'card', 'block'], safeWhenReduced: false,
    description: 'Numbers count up from zero when they come into view.',
    effect: fx.countUp },
]

export const behaviourMap = Object.fromEntries(behaviours.map((b) => [b.id, b])) as Record<string, Behaviour>

export const categories: { id: Category; label: string; hint: string }[] = [
  { id: 'hover', label: 'Hover', hint: 'Pointer over it' },
  { id: 'press', label: 'Press', hint: 'Clicked or tapped' },
  { id: 'enter', label: 'Enter', hint: 'When it appears' },
  { id: 'scroll', label: 'Scroll', hint: 'As the page moves' },
  { id: 'drag', label: 'Drag', hint: 'Pick it up' },
  { id: 'swipe', label: 'Swipe', hint: 'Flick it away' },
  { id: 'loop', label: 'Loop', hint: 'Always moving' },
  { id: 'focus', label: 'Focus', hint: 'Keyboard and typing' },
  { id: 'text', label: 'Text', hint: 'Letters and numbers' },
]

export const tiers: { id: Tier; label: string; hint: string }[] = [
  { id: 'tame', label: 'Tame', hint: 'Product UI, every day' },
  { id: 'lively', label: 'Lively', hint: 'Delight with restraint' },
  { id: 'bold', label: 'Bold', hint: 'Marketing moments' },
]

/** Good starting picks for each kind of element. */
export const suggestions: Record<Kind, string[]> = {
  button: ['hover:lift', 'press:sink', 'hover:glow', 'hover:pill', 'press:ripple', 'hover:magnetic'],
  card: ['hover:tilt', 'hover:spotlight', 'hover:shadow', 'hover:holo', 'scroll:reveal', 'hover:beam'],
  text: ['scroll:reveal', 'hover:underline', 'text:scramble', 'text:type', 'scroll:drift'],
  media: ['hover:tilt', 'scroll:parallax', 'enter:wipe', 'hover:shine', 'scroll:scale'],
  icon: ['hover:spin', 'press:pop', 'loop:float', 'hover:magnetic', 'hover:sparkle'],
  input: ['focus:ring', 'focus:lift', 'press:shake', 'enter:rise'],
  list: ['enter:stagger', 'scroll:stagger', 'scroll:reveal'],
  block: ['scroll:reveal', 'enter:rise', 'hover:shadow', 'swipe:dismiss'],
}

export const fitsKind = (b: Behaviour, kind: Kind | null) => !kind || b.fits === 'any' || b.fits.includes(kind)
export const fitLabel = (b: Behaviour) => (b.fits === 'any' ? 'anything' : b.fits.join(', '))
export { ALL_UI }
