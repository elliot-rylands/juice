// Rules shared by the React component and the plain HTML runtime. No React in here.
import type { HTMLMotionProps } from 'motion/react'
import { behaviourMap, fitsKind, type Behaviour, type Tier } from './behaviours'
import type { Kind } from './detect'

type Props = HTMLMotionProps<'div'>

export type Skipped = { id: string; reason: string }

export const HANDLERS = ['onPointerMove', 'onPointerLeave', 'onDragEnd'] as const
export const OBJECTS = ['whileHover', 'whileTap', 'whileDrag', 'whileInView', 'initial', 'animate', 'style'] as const
export const TIER_RANK: Record<Tier, number> = { tame: 0, lively: 1, bold: 2 }

/** Behaviours that write the same things. A later pick replaces an earlier one. */
export const CONFLICTS: string[][] = [
  ['enter:', 'loop:float', 'loop:pulse', 'loop:wiggle', 'loop:spin', 'loop:breathe', 'scroll:reveal'],
  ['drag:', 'swipe:', 'hover:magnetic'],
  ['hover:tilt', 'hover:holo'],
  ['hover:radius', 'hover:pill'],
  ['text:wave', 'text:type', 'text:scramble', 'text:repel', 'text:flap', 'text:assemble'],
  ['drag:rubber', 'drag:throw', 'drag:', 'swipe:'],
  ['path:swoop', 'path:follow', 'juice:pour', 'enter:pixel'],
  ['hover:liquid', 'hover:glitch', 'hover:neon'],
  ['hover:glow', 'hover:shadow', 'loop:breathe'],
]

export function resolveBehaviours(on: string): string[] {
  const picked = on.split(/\s+/).filter((id) => id && behaviourMap[id])
  const out: string[] = []
  for (const id of picked) {
    const group = CONFLICTS.find((g) => g.some((p) => id.startsWith(p)))
    if (group) for (let i = out.length - 1; i >= 0; i--) if (group.some((p) => out[i].startsWith(p))) out.splice(i, 1)
    if (!out.includes(id)) out.push(id)
  }
  return out
}

export type JudgeEnv = { kind: Kind | null; reduced: boolean; touch: boolean; maxTier: Tier; force?: boolean }

/** Why a behaviour should not run here, or null if it fits. */
export function judge(b: Behaviour, env: JudgeEnv): string | null {
  if (env.force) return null
  if (env.reduced && !b.safeWhenReduced) return 'reduced motion is on'
  if (env.touch && b.pointer) return 'needs a mouse, this is a touch screen'
  if (TIER_RANK[b.tier] > TIER_RANK[env.maxTier]) return `${b.tier} is above the ${env.maxTier} limit`
  if (!fitsKind(b, env.kind)) return `made for ${b.fits === 'any' ? 'anything' : b.fits.join(', ')}`
  return null
}

export function mergeProps(list: Props[]): Props {
  const merged: Record<string, unknown> = {}
  const handlers: Record<string, ((...a: unknown[]) => void)[]> = {}
  for (const p of list) {
    for (const [k, v] of Object.entries(p)) {
      if ((HANDLERS as readonly string[]).includes(k)) (handlers[k] ??= []).push(v as (...a: unknown[]) => void)
      else if ((OBJECTS as readonly string[]).includes(k) && v && typeof v === 'object' && !Array.isArray(v)) merged[k] = { ...(merged[k] as object), ...v }
      else merged[k] = v
    }
  }
  for (const [k, fns] of Object.entries(handlers)) merged[k] = (...a: unknown[]) => fns.forEach((f) => f(...a))
  return merged as Props
}

