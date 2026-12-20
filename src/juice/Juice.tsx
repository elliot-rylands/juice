'use client'

import { forwardRef, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type HTMLMotionProps } from 'motion/react'
import { behaviourMap, type Behaviour, type BehaviourContext, type Tier } from './behaviours'
import { judge, mergeProps, resolveBehaviours } from './rules'
export { judge, resolveBehaviours } from './rules'
export type { JudgeEnv } from './rules'
import { detectKind, type Kind } from './detect'

type Props = HTMLMotionProps<'div'>

import type { Skipped } from './rules'
export type { Skipped } from './rules'

export type JuiceProps = Omit<Props, 'children'> & {
  /** Space separated behaviours, e.g. "hover:lift press:sink scroll:reveal". */
  on: string
  children: ReactNode
  /** Render as a block instead of inline-flex, for cards and sections. */
  block?: boolean
  /** Skip the smart checks and run every behaviour you asked for. */
  force?: boolean
  /** Cap how bold it can get. A product app might set "tame". */
  maxTier?: Tier
  /** Tell Juice what this is if detection gets it wrong. */
  kind?: Kind
  /** Parallax strength in pixels. */
  parallax?: number
  /** Called with what ran and what was skipped, and why. */
  onResolve?: (r: { kind: Kind; active: string[]; skipped: Skipped[] }) => void
}

export const useTouch = () => {
  const [touch, setTouch] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: none)')
    setTouch(mq.matches)
    const fn = () => setTouch(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return touch
}

/**
 * Wrap any existing component to give it behaviours. Juice works out what it is
 * wrapping and only runs what fits.
 *
 *   <Juice on="hover:lift press:sink"><Button>Book now</Button></Juice>
 */
export const Juice = forwardRef<HTMLDivElement, JuiceProps>(function Juice(
  { on, children, block, force, maxTier = 'bold', kind: kindProp, parallax = 60, onResolve, style, className, ...rest },
  forwarded,
) {
  const local = useRef<HTMLDivElement | null>(null)
  const setRef = (el: HTMLDivElement | null) => {
    local.current = el
    if (typeof forwarded === 'function') forwarded(el)
    else if (forwarded) forwarded.current = el
  }
  const reduced = !!useReducedMotion()
  const touch = useTouch()
  const [detected, setDetected] = useState<Kind | null>(null)
  useLayoutEffect(() => { if (!kindProp) setDetected(detectKind(local.current)) }, [kindProp])
  const kind = kindProp ?? detected

  const x = useMotionValue(0), y = useMotionValue(0)
  const rotateX = useMotionValue(0), rotateY = useMotionValue(0)
  const opacity = useMotionValue(1)
  const { scrollYProgress } = useScroll({ target: local, offset: ['start end', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [parallax, -parallax])
  const scrubScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.82, 1, 1])
  const scrubOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scrubRotate = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const scrubX = useTransform(scrollYProgress, [0, 1], [-80, 80])
  const scrubBlur = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(8px)'])

  const { active, skipped } = useMemo(() => {
    const active: Behaviour[] = []
    const skipped: Skipped[] = []
    for (const id of resolveBehaviours(on)) {
      const b = behaviourMap[id]
      // Until we know what it is, only judge on things we already know.
      const reason = judge(b, { kind, reduced, touch, maxTier, force })
      if (reason) skipped.push({ id, reason })
      else active.push(b)
    }
    return { active, skipped }
  }, [on, kind, reduced, touch, maxTier, force])

  const props = useMemo(() => {
    const ctx: BehaviourContext = { x, y, rotateX, rotateY, opacity, parallaxY, scrubScale, scrubOpacity, scrubRotate, scrubX, scrubBlur }
    return mergeProps(active.filter((b) => b.build).map((b) => b.build!(ctx)))
  }, [active, x, y, rotateX, rotateY, opacity, parallaxY, scrubScale, scrubOpacity, scrubRotate, scrubX, scrubBlur])

  const key = active.map((b) => b.id).join(' ')
  useEffect(() => {
    const el = local.current
    if (!el || kind === null) return
    const cleanups = active.filter((b) => b.effect).map((b) => b.effect!(el))
    return () => cleanups.forEach((c) => c())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, kind])

  useEffect(() => {
    if (kind === null) return
    onResolve?.({ kind, active: active.map((b) => b.id), skipped })
    if (import.meta.env?.DEV && skipped.length) console.info('[juice] skipped', skipped)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, kind, skipped.length])

  return (
    <motion.div
      ref={setRef}
      data-juice={key}
      data-juice-kind={kind ?? undefined}
      className={className}
      {...props}
      tabIndex={-1}
      {...rest}
      style={{ display: block ? 'block' : 'inline-flex', position: 'relative', ...(props.style as object), ...(style as object) }}
    >
      {children}
    </motion.div>
  )
})
