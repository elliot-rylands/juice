// Juice motion tokens.
// One small scale for the whole product, so every interaction feels related.
// Edit these to match your brand: everything in /juice reads from here.

export const durations = {
  instant: 0.1,
  quick: 0.18,
  base: 0.28,
  slow: 0.5,
  lazy: 0.9,
} as const

export const easings = {
  standard: [0.2, 0, 0, 1],
  enter: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  emphasised: [0.3, 0, 0, 1.2],
} as const

export const springs = {
  snappy: { type: 'spring', stiffness: 520, damping: 32, mass: 0.8 },
  gentle: { type: 'spring', stiffness: 220, damping: 26 },
  bouncy: { type: 'spring', stiffness: 420, damping: 14 },
  heavy: { type: 'spring', stiffness: 160, damping: 30, mass: 1.6 },
} as const

export const distances = {
  nudge: 2,
  small: 6,
  medium: 16,
  large: 40,
} as const

/** Juice brand colours. Swap for yours: effects read --juice-accent and --juice-glow first. */
export const colors = {
  blackcurrant: '#000000',
  dragonfruit: '#D525D9',
  guava: '#F53688',
  tangerine: '#FF923D',
  lemon: '#FFD43B',
} as const

export const gradient = `linear-gradient(135deg, ${colors.lemon}, ${colors.tangerine} 30%, ${colors.guava} 65%, ${colors.dragonfruit})`

export const tokens = { durations, easings, springs, distances, colors, gradient }
export type JuiceTokens = typeof tokens
