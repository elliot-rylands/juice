// Juice for any website. No React, no build step.
//
//   <script src="https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.min.js" defer></script>
//   <button data-juice="hover:lift press:splash">Book now</button>
//   <div class="juice-hover-tilt juice-hover-holo">…</div>       (class names work too, for WordPress and site builders)
//
// Juice finds everything on the page, watches for new elements, and runs the same smart rules as the React version.
import { animate, inView, motionValue, scroll, type MotionValue } from 'motion'
import { behaviourMap, behaviours, categories, tiers, type BehaviourContext, type Tier } from './behaviours'
import { detectKind, type Kind } from './detect'
import { judge, mergeProps, resolveBehaviours, type Skipped } from './rules'

export const version = '0.2.0'

type AnyRecord = Record<string, unknown>
type Target = AnyRecord & { transition?: AnyRecord }

const TRANSFORM_DEFAULTS: AnyRecord = { x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, scaleX: 1, scaleY: 1, opacity: 1 }
const VOID = new Set(['IMG', 'INPUT', 'TEXTAREA', 'SELECT', 'VIDEO', 'CANVAS', 'IFRAME', 'HR', 'BR', 'svg', 'SVG'])
const isMV = (v: unknown): v is MotionValue => !!v && typeof v === 'object' && 'get' in (v as object) && 'on' in (v as object)

export type ApplyOptions = { maxTier?: Tier; force?: boolean; kind?: Kind }
export type Applied = { on: string; kind: Kind; active: string[]; skipped: Skipped[]; destroy: () => void }

const split = (t: Target | undefined) => {
  if (!t) return { values: {} as AnyRecord, transition: undefined as AnyRecord | undefined }
  const { transition, ...values } = t
  return { values, transition }
}

const go = (el: Element, values: AnyRecord, transition?: AnyRecord) =>
  Object.keys(values).length ? animate(el as HTMLElement, values as never, (transition ?? { type: 'spring', stiffness: 500, damping: 32 }) as never) : null

/** Elements that cannot hold children get a light wrapper, so overlays and particles have somewhere to live. */
function host(el: HTMLElement) {
  if (!VOID.has(el.tagName)) { el.setAttribute('data-juice-self', ''); return { node: el, unwrap: () => el.removeAttribute('data-juice-self') } }
  const wrap = document.createElement('span')
  wrap.setAttribute('data-juice-wrap', '')
  const cs = getComputedStyle(el)
  Object.assign(wrap.style, { display: cs.display === 'block' ? 'block' : 'inline-block', position: 'relative', lineHeight: '0', verticalAlign: cs.verticalAlign })
  el.replaceWith(wrap)
  wrap.appendChild(el)
  return { node: wrap, unwrap: () => { if (wrap.parentNode) wrap.replaceWith(el) } }
}

/** Give one element its behaviours. Returns a handle with what ran, what was skipped, and destroy(). */
export function apply(el: HTMLElement, on: string, opts: ApplyOptions = {}): Applied {
  const { node, unwrap } = host(el)
  const kind = opts.kind ?? detectKind(node)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const touch = matchMedia('(hover: none)').matches
  const maxTier = opts.maxTier ?? 'bold'
  const active = [] as typeof behaviours
  const skipped: Skipped[] = []
  for (const id of resolveBehaviours(on)) {
    const b = behaviourMap[id]
    const reason = judge(b, { kind, reduced, touch, maxTier, force: opts.force })
    if (reason) skipped.push({ id, reason })
    else active.push(b)
  }

  const cleanups: (() => void)[] = []
  const listen = <K extends keyof HTMLElementEventMap>(t: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
    t.addEventListener(type, fn as EventListener)
    cleanups.push(() => t.removeEventListener(type, fn as EventListener))
  }

  // Motion values the behaviours can drive, with scroll-linked ones fed by Motion's scroll().
  const mv = (v: number) => motionValue(v)
  const progress = mv(0)
  const range = (p: number, inp: number[], out: number[]) => {
    for (let i = 1; i < inp.length; i++) if (p <= inp[i]) { const u = (p - inp[i - 1]) / (inp[i] - inp[i - 1]); return out[i - 1] + (out[i] - out[i - 1]) * u }
    return out[out.length - 1]
  }
  const parallax = Number(el.getAttribute('data-juice-parallax') ?? 60)
  const ctx: BehaviourContext = {
    x: mv(0), y: mv(0), rotateX: mv(0), rotateY: mv(0), opacity: mv(1),
    parallaxY: mv(0), scrubScale: mv(1), scrubOpacity: mv(1), scrubRotate: mv(0), scrubX: mv(0), scrubBlur: motionValue('blur(0px)'),
  }
  const usesScroll = active.some((b) => b.id.startsWith('scroll:') && b.build)
  if (usesScroll) {
    cleanups.push(scroll((p: number) => {
      progress.set(p)
      ctx.parallaxY.set(range(p, [0, 1], [parallax, -parallax]))
      ctx.scrubScale.set(range(p, [0, 0.45, 1], [0.82, 1, 1]))
      ctx.scrubOpacity.set(range(p, [0, 0.3, 0.7, 1], [0, 1, 1, 0]))
      ctx.scrubRotate.set(range(p, [0, 1], [-8, 8]))
      ctx.scrubX.set(range(p, [0, 1], [-80, 80]))
      ctx.scrubBlur.set(`blur(${range(p, [0, 0.35, 0.65, 1], [8, 0, 0, 8]).toFixed(2)}px)`)
    }, { target: node, offset: ['start end', 'end start'] }))
  }

  const props = mergeProps(active.filter((b) => b.build).map((b) => b.build!(ctx))) as AnyRecord
  const target = node === el ? el : el

  // style: motion values are bound, transform keys go through Motion, the rest are plain CSS.
  const style = (props.style ?? {}) as AnyRecord
  const staticStyle: AnyRecord = {}
  const bound = new Set<string>()
  const bind = (key: string, v: MotionValue) => {
    if (bound.has(key)) return
    bound.add(key)
    const set = (val: unknown) => go(target, { [key]: val }, { duration: 0 })
    set(v.get())
    cleanups.push(v.on('change', set))
  }
  for (const [k, v] of Object.entries(style)) {
    if (isMV(v)) bind(k, v)
    else if (k in TRANSFORM_DEFAULTS || k === 'transformPerspective' || k === 'originY') go(target, { [k]: v }, { duration: 0 })
    else { staticStyle[k] = v; (target.style as unknown as AnyRecord)[k] = v }
  }

  const base = (keys: string[]) => {
    const out: AnyRecord = {}
    const anim = split(props.animate as Target).values
    for (const k of keys) {
      if (bound.has(k)) continue
      const a = anim[k]
      out[k] = a !== undefined && !Array.isArray(a) ? a : staticStyle[k] ?? TRANSFORM_DEFAULTS[k] ?? (k === 'filter' ? 'none' : undefined)
      if (out[k] === undefined) delete out[k]
    }
    return out
  }

  // initial and animate
  const init = split(props.initial as Target).values
  if (Object.keys(init).length) go(target, init, { duration: 0 })
  const enter = split(props.animate as Target)
  if (Object.keys(enter.values).length) go(target, enter.values, enter.transition)

  // whileInView
  if (props.whileInView) {
    const v = split(props.whileInView as Target)
    const vp = (props.viewport ?? {}) as { once?: boolean; amount?: number }
    cleanups.push(inView(target, () => { go(target, v.values, v.transition); return vp.once ? undefined : () => go(target, init, { duration: 0.2 }) }, { amount: vp.amount ?? 0.3 }))
  }

  // whileHover and whileTap
  const hover = split(props.whileHover as Target), tap = split(props.whileTap as Target)
  let hovering = false
  if (props.whileHover) {
    listen(target, 'pointerenter', () => { hovering = true; go(target, hover.values, hover.transition) })
    listen(target, 'pointerleave', () => { hovering = false; go(target, base(Object.keys(hover.values)), hover.transition) })
  }
  if (props.whileTap) {
    const release = () => go(target, hovering ? { ...base(Object.keys(tap.values)), ...hover.values } : base(Object.keys(tap.values)), tap.transition)
    listen(target, 'pointerdown', () => go(target, tap.values, tap.transition))
    listen(target, 'pointerup', release)
    listen(target, 'pointercancel', release)
    listen(target, 'pointerleave', () => { if (!hovering) release() })
  }

  // pointer handlers straight from behaviours (tilt, magnetic)
  for (const k of ['onPointerMove', 'onPointerLeave'] as const) {
    const fn = props[k] as ((e: PointerEvent) => void) | undefined
    if (fn) listen(target, k === 'onPointerMove' ? 'pointermove' : 'pointerleave', (e) => fn({ clientX: e.clientX, clientY: e.clientY, pointerType: e.pointerType, currentTarget: target } as unknown as PointerEvent))
  }

  // drag, with constraints, snap back, elastic edges and an onDragEnd with offset and velocity
  if (props.drag) {
    const axis = props.drag === true ? 'both' : String(props.drag)
    const c = props.dragConstraints as { left?: number; right?: number; top?: number; bottom?: number } | undefined
    const elastic = Number(props.dragElastic ?? 0.35)
    const wd = split(props.whileDrag as Target)
    bind('x', ctx.x)
    bind('y', ctx.y)
    let sx = 0, sy = 0, ox = 0, oy = 0, lx = 0, ly = 0, lt = 0, vx = 0, vy = 0, dragging = false
    const clamp = (v: number, lo?: number, hi?: number) => (lo !== undefined && v < lo ? lo + (v - lo) * elastic : hi !== undefined && v > hi ? hi + (v - hi) * elastic : v)
    listen(target, 'pointerdown', (e) => {
      dragging = true; sx = e.clientX; sy = e.clientY; ox = ctx.x.get(); oy = ctx.y.get(); lx = sx; ly = sy; lt = performance.now()
      target.setPointerCapture(e.pointerId)
      if (Object.keys(wd.values).length) go(target, wd.values, wd.transition)
    })
    listen(target, 'pointermove', (e) => {
      if (!dragging) return
      const now = performance.now(), dt = Math.max(1, now - lt)
      vx = ((e.clientX - lx) / dt) * 1000; vy = ((e.clientY - ly) / dt) * 1000; lx = e.clientX; ly = e.clientY; lt = now
      if (axis !== 'y') ctx.x.set(clamp(ox + e.clientX - sx, c?.left, c?.right))
      if (axis !== 'x') ctx.y.set(clamp(oy + e.clientY - sy, c?.top, c?.bottom))
    })
    const end = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      if (Object.keys(wd.values).length) go(target, base(Object.keys(wd.values)), wd.transition)
      const info = { offset: { x: e.clientX - sx, y: e.clientY - sy }, velocity: { x: vx, y: vy } }
      if (props.onDragEnd) (props.onDragEnd as (e: PointerEvent, i: typeof info) => void)(e, info)
      else if (props.dragSnapToOrigin) { animate(ctx.x, 0, { type: 'spring', stiffness: 500, damping: 18 }); animate(ctx.y, 0, { type: 'spring', stiffness: 500, damping: 18 }) }
      else if (c) { animate(ctx.x, Math.max(c.left ?? -Infinity, Math.min(c.right ?? Infinity, ctx.x.get())), { type: 'spring', stiffness: 400, damping: 30 }) }
    }
    listen(target, 'pointerup', end)
    listen(target, 'pointercancel', end)
  }

  // DOM effects: overlays, particles, paths, text
  for (const b of active) if (b.effect) cleanups.push(b.effect(node))

  node.setAttribute('data-juice-active', active.map((b) => b.id).join(' '))
  node.setAttribute('data-juice-kind', kind)
  return {
    on, kind, active: active.map((b) => b.id), skipped,
    destroy: () => { cleanups.forEach((f) => f()); node.removeAttribute('data-juice-active'); node.removeAttribute('data-juice-kind'); target.style.transform = ''; unwrap() },
  }
}

// ------------------------------------------------------------------ auto setup

const applied = new WeakMap<HTMLElement, Applied>()
let defaults: ApplyOptions = {}

/** Read data-juice="…" and classes like juice-hover-lift (for builders that only allow classes). */
export function readBehaviours(el: HTMLElement) {
  const fromAttr = el.getAttribute('data-juice') ?? ''
  const fromClass = [...el.classList]
    .filter((c) => c.startsWith('juice-') && c !== 'juice-force')
    .map((c) => { const rest = c.slice(6); const i = rest.indexOf('-'); return i > 0 ? `${rest.slice(0, i)}:${rest.slice(i + 1)}` : '' })
    .filter((id) => behaviourMap[id])
  return [fromAttr, ...fromClass].join(' ').trim()
}

const optionsFor = (el: HTMLElement): ApplyOptions => ({
  maxTier: (el.getAttribute('data-juice-tier') as Tier) || defaults.maxTier,
  force: el.hasAttribute('data-juice-force') || el.classList.contains('juice-force') || defaults.force,
  kind: (el.getAttribute('data-juice-kind') as Kind) || undefined,
})

function scan(root: ParentNode = document) {
  const els = root.querySelectorAll<HTMLElement>('[data-juice], [class*="juice-"]')
  els.forEach((el) => {
    if (el.hasAttribute('data-juice-wrap')) return
    const on = readBehaviours(el)
    const prev = applied.get(el)
    if (prev && prev.on === on) return
    prev?.destroy()
    if (on) applied.set(el, apply(el, on, optionsFor(el)))
    else applied.delete(el)
  })
}

let observer: MutationObserver | null = null
let queued = false

/** Start Juice: apply everything on the page and keep watching for changes. */
export function init(options: ApplyOptions = {}) {
  defaults = { ...defaults, ...options }
  scan()
  if (observer) return
  observer = new MutationObserver(() => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => { queued = false; scan() })
  })
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-juice', 'class', 'data-juice-tier'] })
}

/** Re-scan, for example after a page builder swaps content. */
export const refresh = () => scan()

export { behaviours, categories, tiers }

// Auto start from a <script> tag. Add data-manual to start it yourself, data-tier="tame" to cap everything.
if (typeof document !== 'undefined') {
  const script = document.currentScript as HTMLScriptElement | null
  if (script && !script.hasAttribute('data-manual')) {
    const opts: ApplyOptions = { maxTier: (script.getAttribute('data-tier') as Tier) || undefined, force: script.hasAttribute('data-force') }
    const start = () => init(opts)
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
    else start()
  }
}
