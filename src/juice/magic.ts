// Juice magic: path animation, juice signatures and the out-of-the-box set.
// Plain DOM and Motion, so every effect works in React and in plain HTML.
import { animate, scroll, stagger } from 'motion'
import { accent, child, local, on, overlay, particleLayer, relative, splitLetters, type Effect } from './effects'
import { colors, springs } from './tokens'

const PALETTE = [colors.lemon, colors.tangerine, colors.guava, colors.dragonfruit]
const GRAD = `linear-gradient(135deg, ${colors.lemon}, ${colors.tangerine} 30%, ${colors.guava} 65%, ${colors.dragonfruit})`
const NS = 'http://www.w3.org/2000/svg'
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]
let uid = 0

type Opts = { duration?: number; ease?: unknown; delay?: number; repeat?: number }
/** Animate a stroke's dash offset. Done by number so it works on every browser and SVG element. */
const dash = (el: SVGElement, from: number, to: number, o: Opts = {}) =>
  animate(from, to, { ...(o as object), onUpdate: (v: number) => { el.style.strokeDashoffset = `${v}` } } as never)

const svgEl = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) => {
  const e = document.createElementNS(NS, tag)
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v))
  return e
}

/** An SVG that covers the element, overflow visible, for drawing on top. */
function svgLayer(w: HTMLElement, pad = 0) {
  relative(w)
  const r = w.getBoundingClientRect()
  const svg = svgEl('svg', { width: r.width + pad * 2, height: r.height + pad * 2, viewBox: `${-pad} ${-pad} ${r.width + pad * 2} ${r.height + pad * 2}`, 'aria-hidden': 'true' })
  Object.assign(svg.style, { position: 'absolute', left: `${-pad}px`, top: `${-pad}px`, overflow: 'visible', pointerEvents: 'none', zIndex: '4' })
  w.appendChild(svg)
  return { svg, w: r.width, h: r.height }
}

const gradientDef = (svg: SVGSVGElement) => {
  const id = `juice-g${++uid}`
  const g = svgEl('linearGradient', { id, x1: 0, y1: 0, x2: 1, y2: 1 })
  PALETTE.forEach((c, i) => g.appendChild(svgEl('stop', { offset: i / 3, 'stop-color': c })))
  const defs = svgEl('defs', {})
  defs.appendChild(g)
  svg.appendChild(defs)
  return `url(#${id})`
}

const roundedRect = (w: number, h: number, r: number, i = 0) => {
  r = Math.min(r, w / 2, h / 2)
  return `M${i + r},${i} H${w - i - r} A${r},${r} 0 0 1 ${w - i},${i + r} V${h - i - r} A${r},${r} 0 0 1 ${w - i - r},${h - i} H${i + r} A${r},${r} 0 0 1 ${i},${h - i - r} V${i + r} A${r},${r} 0 0 1 ${i + r},${i} Z`
}

/** Sample an SVG path into x/y keyframes that end at the element's home position. */
function pathKeyframes(d: string, samples = 40) {
  const p = svgEl('path', { d }) as SVGPathElement
  const tmp = svgEl('svg', {})
  tmp.style.position = 'absolute'
  tmp.style.visibility = 'hidden'
  tmp.appendChild(p)
  document.body.appendChild(tmp)
  const len = p.getTotalLength()
  const end = p.getPointAtLength(len)
  const xs: number[] = [], ys: number[] = []
  for (let i = 0; i <= samples; i++) {
    const pt = p.getPointAtLength((i / samples) * len)
    xs.push(pt.x - end.x)
    ys.push(pt.y - end.y)
  }
  tmp.remove()
  return { x: xs, y: ys }
}

// ================================================================= PATH

/** Draw every stroke inside an SVG, or an outline round the element if it has none. */
export const drawPaths: Effect = (w) => {
  const t = child(w)
  const shapes = [...t.querySelectorAll('path, line, polyline, polygon, circle, rect, ellipse')] as SVGGeometryElement[]
  let layer: SVGSVGElement | null = null
  let targets = shapes.filter((s) => typeof s.getTotalLength === 'function')
  const saved = targets.map((s) => [s.style.strokeDasharray, s.style.strokeDashoffset, s.style.fillOpacity])
  if (!targets.length) {
    const { svg, w: W, h: H } = svgLayer(w, 2)
    layer = svg
    const path = svgEl('path', { d: roundedRect(W, H, parseFloat(getComputedStyle(t).borderTopLeftRadius) || 12), fill: 'none', stroke: gradientDef(svg), 'stroke-width': 2.5, 'stroke-linecap': 'round' })
    svg.appendChild(path)
    targets = [path as SVGGeometryElement]
  }
  targets.forEach((s) => {
    const len = s.getTotalLength()
    s.style.strokeDasharray = `${len}`
    s.style.strokeDashoffset = `${len}`
    if (shapes.length) s.style.fillOpacity = '0'
  })
  const runs = targets.map((s, i) => dash(s, s.getTotalLength(), 0, { duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: i * 0.12 }))
  const run = { stop: () => runs.forEach((r) => r.stop()) }
  const fill = shapes.length ? animate(0, 1, { duration: 0.5, delay: 1.1, onUpdate: (v: number) => targets.forEach((t) => (t.style.fillOpacity = `${v}`)) }) : null
  return () => {
    run.stop(); fill?.stop(); layer?.remove()
    if (shapes.length) targets.forEach((s, i) => { s.style.strokeDasharray = saved[i][0]; s.style.strokeDashoffset = saved[i][1]; s.style.fillOpacity = saved[i][2] })
  }
}

/** Same idea, but the scroll position holds the pen. */
export const drawOnScroll: Effect = (w) => {
  const t = child(w)
  let shapes = [...t.querySelectorAll('path, line, polyline, polygon, circle, rect, ellipse')] as SVGGeometryElement[]
  let layer: SVGSVGElement | null = null
  if (!shapes.length) {
    const { svg, w: W, h: H } = svgLayer(w, 2)
    layer = svg
    const path = svgEl('path', { d: roundedRect(W, H, parseFloat(getComputedStyle(t).borderTopLeftRadius) || 12), fill: 'none', stroke: gradientDef(svg), 'stroke-width': 2.5 })
    svg.appendChild(path)
    shapes = [path as SVGGeometryElement]
  }
  const lens = shapes.map((s) => s.getTotalLength())
  shapes.forEach((s, i) => { s.style.strokeDasharray = `${lens[i]}`; s.style.strokeDashoffset = `${lens[i]}` })
  const stop = scroll((p: number) => shapes.forEach((s, i) => (s.style.strokeDashoffset = `${lens[i] * (1 - p)}`)), { target: w, offset: ['start end', 'center center'] })
  return () => { stop(); layer?.remove(); if (!layer) shapes.forEach((s) => { s.style.strokeDasharray = ''; s.style.strokeDashoffset = '' }) }
}

/** A comet of light races round the edge while hovered. */
export const traceBorder: Effect = (w) => {
  const t = child(w)
  const { svg, w: W, h: H } = svgLayer(w, 1)
  const path = svgEl('path', { d: roundedRect(W, H, parseFloat(getComputedStyle(t).borderTopLeftRadius) || 12), fill: 'none', stroke: gradientDef(svg), 'stroke-width': 3, 'stroke-linecap': 'round' }) as SVGPathElement
  svg.appendChild(path)
  const len = path.getTotalLength()
  path.style.strokeDasharray = `${len * 0.18} ${len}`
  path.style.opacity = '0'
  path.style.filter = 'drop-shadow(0 0 6px rgba(245,54,136,.8))'
  let loop: { stop: () => void } | null = null
  const enter = on(w, 'pointerenter', () => {
    path.style.opacity = '1'
    loop = dash(path, 0, -len * 1.18, { duration: 1.6, ease: 'linear', repeat: Infinity })
  })
  const leave = on(w, 'pointerleave', () => { loop?.stop(); path.style.opacity = '0' })
  return () => { loop?.stop(); enter(); leave(); svg.remove() }
}

/** A hand-drawn marker circle scribbles round it. */
export const scribble: Effect = (w) => {
  const { svg, w: W, h: H } = svgLayer(w, 14)
  const cx = W / 2, cy = H / 2, rx = W / 2 + 10, ry = H / 2 + 8
  let d = ''
  for (let i = 0; i <= 56; i++) {
    const a = (i / 48) * Math.PI * 2 - 0.4
    const j = 1 + Math.sin(i * 1.7) * 0.04
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rx * j).toFixed(1)},${(cy + Math.sin(a) * ry * j).toFixed(1)} `
  }
  const path = svgEl('path', { d, fill: 'none', stroke: accent(w), 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) as SVGPathElement
  svg.appendChild(path)
  const len = path.getTotalLength()
  path.style.strokeDasharray = `${len}`
  path.style.strokeDashoffset = `${len}`
  const cur = () => parseFloat(path.style.strokeDashoffset) || 0
  const enter = on(w, 'pointerenter', () => dash(path, cur(), 0, { duration: 0.55, ease: [0.3, 0, 0.2, 1] }))
  const leave = on(w, 'pointerleave', () => dash(path, cur(), len, { duration: 0.3 }))
  return () => { enter(); leave(); svg.remove() }
}

const flyPath = (d: string, duration: number, trigger: 'enter' | 'pointerenter' | 'pointerdown'): Effect => (w) => {
  const t = child(w)
  const kf = pathKeyframes(d)
  let run: ReturnType<typeof animate> | null = null
  const go = () => { run?.stop(); run = animate(t, { x: kf.x, y: kf.y }, { duration, ease: 'easeInOut' }) }
  if (trigger === 'enter') { t.style.transform = `translate(${kf.x[0]}px, ${kf.y[0]}px)`; go(); return () => { run?.stop(); t.style.transform = '' } }
  const off = on(w, trigger, go)
  return () => { off(); run?.stop() }
}

/** Swoops in along a curve and lands home. */
export const swoopIn = flyPath('M -260 -120 C -120 -200, -60 60, 40 -20 S 30 10, 0 0', 1.1, 'enter')
/** A loop-the-loop on hover. */
export const loopTheLoop = flyPath('M 0 0 C 30 0, 60 -10, 60 -40 C 60 -80, 10 -80, 10 -50 C 10 -20, 40 -10, 0 0', 0.9, 'pointerenter')
/** A happy little hop along an arc when pressed. */
export const hop = flyPath('M 0 0 Q 24 -70, 48 0 Q 24 -40, 0 0', 0.7, 'pointerdown')

/** Element follows any SVG path you give it in data-juice-path. */
export const followPath: Effect = (w) => {
  const d = child(w).getAttribute('data-juice-path') ?? w.getAttribute('data-juice-path') ?? 'M -200 60 C -100 -120, 100 120, 0 0'
  return flyPath(d, 1.4, 'enter')(w)
}

/** Little satellites orbit it forever. */
export const orbit: Effect = (w) => {
  const layer = particleLayer(w)
  const r = w.getBoundingClientRect()
  const rx = r.width / 2 + 18, ry = r.height / 2 + 14
  const runs = [0, 1, 2].map((i) => {
    const dot = document.createElement('span')
    const size = 10 - i * 2
    Object.assign(dot.style, { position: 'absolute', left: `${r.width / 2 - size / 2}px`, top: `${r.height / 2 - size / 2}px`, width: `${size}px`, height: `${size}px`, borderRadius: '50%', background: PALETTE[i + 1], boxShadow: `0 0 12px ${PALETTE[i + 1]}` })
    layer.appendChild(dot)
    const xs: number[] = [], ys: number[] = []
    for (let k = 0; k <= 36; k++) { const a = (k / 36) * Math.PI * 2 + i * 2.1; xs.push(Math.cos(a) * rx); ys.push(Math.sin(a) * ry * (i === 1 ? -1 : 1)) }
    return animate(dot, { x: xs, y: ys }, { duration: 3.2 + i * 0.9, ease: 'linear', repeat: Infinity })
  })
  return () => { runs.forEach((x) => x.stop()); layer.remove() }
}

// ================================================================= JUICE SIGNATURES

const gravityDrop = (el: HTMLElement, dx: number, dy: number, fall: number, duration: number) =>
  animate(el, { x: [0, dx * 0.6, dx], y: [0, dy, dy + fall], opacity: [1, 1, 0], scale: [1, 1, 0.6] }, { duration, ease: [0.2, 0.6, 0.4, 1] })

const drop = (layer: HTMLElement, x: number, y: number, size: number, color: string) => {
  const d = document.createElement('span')
  Object.assign(d.style, { position: 'absolute', left: `${x - size / 2}px`, top: `${y - size / 2}px`, width: `${size}px`, height: `${size * 1.25}px`, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: color, boxShadow: `0 0 10px ${color}88` })
  layer.appendChild(d)
  return d
}

/** Juice drips off the bottom edge while hovered. */
export const drip: Effect = (w) => {
  const layer = particleLayer(w)
  let timer: number | undefined
  const spawn = () => {
    const r = w.getBoundingClientRect()
    const d = drop(layer, 12 + Math.random() * (r.width - 24), r.height - 4, 6 + Math.random() * 6, pick(PALETTE))
    animate(d, { y: [0, 6, 60 + Math.random() * 30], scaleY: [0.4, 1.2, 1.4], opacity: [0, 1, 0] }, { duration: 1.1, ease: [0.5, 0, 0.9, 0.6] }).then(() => d.remove())
  }
  const enter = on(w, 'pointerenter', () => { spawn(); timer = window.setInterval(spawn, 220) })
  const leave = on(w, 'pointerleave', () => window.clearInterval(timer))
  return () => { window.clearInterval(timer); enter(); leave(); layer.remove() }
}

/** A juicy splash bursts from the click and falls with gravity. */
export const splash: Effect = (w) => {
  const layer = particleLayer(w)
  const down = on(w, 'pointerdown', (e) => {
    const p = local(w, e)
    for (let i = 0; i < 14; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3
      const v = 40 + Math.random() * 60
      const d = drop(layer, p.x, p.y, 5 + Math.random() * 7, pick(PALETTE))
      gravityDrop(d, Math.cos(a) * v, Math.sin(a) * v, 70, 0.9 + Math.random() * 0.3).then(() => d.remove())
    }
  })
  return () => { down(); layer.remove() }
}

/** Bubbles fizz up from the bottom while hovered. */
export const fizz: Effect = (w) => {
  const layer = overlay(w)
  let timer: number | undefined
  const spawn = () => {
    const r = w.getBoundingClientRect()
    const b = document.createElement('span')
    const s = 4 + Math.random() * 8
    Object.assign(b.style, { position: 'absolute', left: `${Math.random() * r.width}px`, top: `${r.height}px`, width: `${s}px`, height: `${s}px`, borderRadius: '50%', border: '1.5px solid rgb(255 255 255 / .75)', background: 'rgb(255 255 255 / .15)' })
    layer.appendChild(b)
    animate(b, { y: [0, -r.height - 20], x: [0, (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 12], opacity: [0, 1, 0.8, 0] }, { duration: 1.2 + Math.random() * 0.8, ease: 'easeOut' }).then(() => b.remove())
  }
  const enter = on(w, 'pointerenter', () => { for (let i = 0; i < 4; i++) spawn(); timer = window.setInterval(spawn, 90) })
  const leave = on(w, 'pointerleave', () => window.clearInterval(timer))
  return () => { window.clearInterval(timer); enter(); leave(); layer.remove() }
}

const wavePath = (W: number, H: number, level: number, phase: number, amp = 8) => {
  const y0 = H * (1 - level)
  let d = `M 0 ${H} L 0 ${y0}`
  for (let x = 0; x <= W; x += 8) d += ` L ${x} ${(y0 + Math.sin(x / 28 + phase) * amp).toFixed(1)}`
  return `${d} L ${W} ${H} Z`
}

/** Juice pours in, fills it to the brim, then drains to reveal it. */
export const pour: Effect = (w) => {
  const t = child(w)
  const layer = overlay(w, 5)
  const r = w.getBoundingClientRect()
  const svg = svgEl('svg', { width: r.width, height: r.height, viewBox: `0 0 ${r.width} ${r.height}` })
  Object.assign(svg.style, { position: 'absolute', inset: '0' })
  const fill = gradientDef(svg as SVGSVGElement)
  const path = svgEl('path', { fill })
  svg.appendChild(path)
  layer.appendChild(svg)
  t.style.opacity = '0'
  let raf = 0
  const start = performance.now()
  const tick = (now: number) => {
    const s = (now - start) / 1000
    const level = Math.min(1.15, s / 0.9)
    path.setAttribute('d', wavePath(r.width, r.height, level, s * 6, 10 * (1 - Math.min(1, s / 1.4))))
    if (s > 0.95 && t.style.opacity === '0') { t.style.opacity = '1'; animate(layer, { opacity: [1, 0] }, { duration: 0.6, ease: 'easeOut' }) }
    if (s < 1.8) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return () => { cancelAnimationFrame(raf); layer.remove(); t.style.opacity = '' }
}

/** A gentle wave of juice sloshes inside it, forever. Great for progress bars. */
export const slosh: Effect = (w) => {
  const layer = overlay(w)
  const r = w.getBoundingClientRect()
  const svg = svgEl('svg', { width: r.width, height: r.height, viewBox: `0 0 ${r.width} ${r.height}` })
  Object.assign(svg.style, { position: 'absolute', inset: '0', mixBlendMode: 'screen', opacity: '0.55' })
  const a = svgEl('path', { fill: 'rgb(255 255 255 / .35)' })
  const b = svgEl('path', { fill: 'rgb(255 255 255 / .2)' })
  svg.append(a, b)
  layer.appendChild(svg)
  let raf = 0
  const tick = (now: number) => {
    const s = now / 1000
    a.setAttribute('d', wavePath(r.width, r.height, 0.42, s * 2.2, 5))
    b.setAttribute('d', wavePath(r.width, r.height, 0.36, -s * 1.6 + 2, 6))
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return () => { cancelAnimationFrame(raf); layer.remove() }
}

/** A lightning bolt strikes where you click. */
export const thunder: Effect = (w) => {
  const down = on(w, 'pointerdown', (e) => {
    const p = local(w, e)
    const { svg } = svgLayer(w, 0)
    let x = p.x + 30, y = -90
    let d = `M ${x} ${y}`
    while (y < p.y) { y = Math.min(p.y, y + 18 + Math.random() * 14); x += (Math.random() - 0.5) * 26; if (y >= p.y) x = p.x; d += ` L ${x.toFixed(1)} ${y.toFixed(1)}` }
    const bolt = svgEl('path', { d, fill: 'none', stroke: colors.lemon, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }) as SVGPathElement
    bolt.style.filter = `drop-shadow(0 0 8px ${colors.lemon}) drop-shadow(0 0 16px ${colors.tangerine})`
    svg.appendChild(bolt)
    const len = bolt.getTotalLength()
    bolt.style.strokeDasharray = `${len}`
    bolt.style.strokeDashoffset = `${len}`
    dash(bolt, len, 0, { duration: 0.14, ease: 'linear' })
    animate(child(w), { filter: ['brightness(1)', 'brightness(1.6)', 'brightness(1)'] }, { duration: 0.35, delay: 0.12 })
    animate(svg, { opacity: [1, 1, 0] }, { duration: 0.55 }).then(() => svg.remove())
  })
  return () => down()
}

/** A trail of juice dots follows the pointer. */
export const trail: Effect = (w) => {
  const layer = particleLayer(w)
  let last = 0
  const move = on(w, 'pointermove', (e) => {
    const now = performance.now()
    if (now - last < 24) return
    last = now
    const p = local(w, e)
    const d = document.createElement('span')
    const s = 6 + Math.random() * 6
    Object.assign(d.style, { position: 'absolute', left: `${p.x - s / 2}px`, top: `${p.y - s / 2}px`, width: `${s}px`, height: `${s}px`, borderRadius: '50%', background: pick(PALETTE), pointerEvents: 'none' })
    layer.appendChild(d)
    animate(d, { scale: [1, 0], y: [0, 14], opacity: [0.9, 0] }, { duration: 0.6 }).then(() => d.remove())
  })
  return () => { move(); layer.remove() }
}

// ================================================================= OUT OF THE BOX

let warpCount = 0
/** The whole element ripples like it is under water. */
export const liquidWarp: Effect = (w) => {
  const t = child(w)
  const id = `juice-warp-${++warpCount}`
  const svg = svgEl('svg', { width: 0, height: 0, 'aria-hidden': 'true' })
  svg.style.position = 'absolute'
  const filter = svgEl('filter', { id, x: '-10%', y: '-10%', width: '120%', height: '120%' })
  const turb = svgEl('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.012 0.03', numOctaves: 2, seed: 3, result: 'n' })
  const disp = svgEl('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: 0, xChannelSelector: 'R', yChannelSelector: 'G' })
  filter.append(turb, disp)
  svg.appendChild(filter)
  document.body.appendChild(svg)
  const prev = t.style.filter
  let raf = 0, amount = 0, target = 0
  const tick = (now: number) => {
    amount += (target - amount) * 0.12
    disp.setAttribute('scale', amount.toFixed(2))
    turb.setAttribute('baseFrequency', `${(0.012 + Math.sin(now / 900) * 0.003).toFixed(4)} ${(0.03 + Math.cos(now / 700) * 0.006).toFixed(4)}`)
    if (Math.abs(target - amount) > 0.05 || target > 0) raf = requestAnimationFrame(tick)
    else t.style.filter = prev
  }
  const enter = on(w, 'pointerenter', () => { t.style.filter = `url(#${id})`; target = 16; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick) })
  const leave = on(w, 'pointerleave', () => { target = 0 })
  return () => { cancelAnimationFrame(raf); enter(); leave(); svg.remove(); t.style.filter = prev }
}

/** A circle of juice follows the pointer and shows the element in another light. */
export const xray: Effect = (w) => {
  const layer = overlay(w)
  Object.assign(layer.style, { background: GRAD, mixBlendMode: 'color', clipPath: 'circle(0px at 50% 50%)' })
  let r = 0
  const move = on(w, 'pointermove', (e) => { const p = local(w, e); layer.style.clipPath = `circle(${r}px at ${p.x}px ${p.y}px)` })
  const enter = on(w, 'pointerenter', () => { animate(0, 70, { duration: 0.35, onUpdate: (v) => { r = v } }) })
  const leave = on(w, 'pointerleave', () => { animate(r, 0, { duration: 0.25, onUpdate: (v) => { r = v; layer.style.clipPath = layer.style.clipPath.replace(/circle\([\d.]+px/, `circle(${v}px`) } }) })
  return () => { move(); enter(); leave(); layer.remove() }
}

/** A soft, gooey blob of colour trails the pointer inside it. */
export const blob: Effect = (w) => {
  const layer = overlay(w)
  const b = document.createElement('span')
  Object.assign(b.style, { position: 'absolute', left: '0', top: '0', width: '160px', height: '160px', borderRadius: '50%', background: GRAD, filter: 'blur(28px)', opacity: '0', mixBlendMode: 'screen' })
  layer.appendChild(b)
  const move = on(w, 'pointermove', (e) => { const p = local(w, e); animate(b, { x: p.x - 80, y: p.y - 80 }, springs.heavy) })
  const enter = on(w, 'pointerenter', () => animate(b, { opacity: 0.7 }, { duration: 0.3 }))
  const leave = on(w, 'pointerleave', () => animate(b, { opacity: 0 }, { duration: 0.4 }))
  return () => { move(); enter(); leave(); layer.remove() }
}

/** It bursts into juicy pixels, then pulls itself back together. */
export const explode: Effect = (w) => {
  const t = child(w)
  let busy = false
  const down = on(w, 'pointerdown', () => {
    if (busy) return
    busy = true
    const layer = particleLayer(w)
    const r = w.getBoundingClientRect()
    const cols = 8, rows = 5, cw = r.width / cols, ch = r.height / rows
    const bits: HTMLElement[] = []
    for (let i = 0; i < cols * rows; i++) {
      const b = document.createElement('span')
      Object.assign(b.style, { position: 'absolute', left: `${(i % cols) * cw}px`, top: `${Math.floor(i / cols) * ch}px`, width: `${cw - 1}px`, height: `${ch - 1}px`, borderRadius: '3px', background: PALETTE[(i + Math.floor(i / cols)) % 4] })
      layer.appendChild(b)
      bits.push(b)
    }
    t.style.opacity = '0'
    Promise.all(bits.map((b) => {
      const dx = (Math.random() - 0.5) * r.width * 1.4, dy = (Math.random() - 0.5) * r.height * 2.2
      return animate(b, { x: [0, dx, 0], y: [0, dy, 0], rotate: [0, (Math.random() - 0.5) * 300, 0], scale: [1, 0.6, 1] }, { duration: 1.1, ease: [0.3, 0, 0.2, 1], times: [0, 0.45, 1] })
    })).then(() => { t.style.opacity = ''; animate(layer, { opacity: 0 }, { duration: 0.2 }).then(() => layer.remove()); busy = false })
  })
  return () => { down(); t.style.opacity = '' }
}

/** Revealed tile by tile, like it is loading in from another dimension. */
export const pixelReveal: Effect = (w) => {
  const layer = overlay(w, 5)
  const r = w.getBoundingClientRect()
  const size = Math.max(14, Math.round(Math.min(r.width, r.height) / 6))
  const cols = Math.ceil(r.width / size), rows = Math.ceil(r.height / size)
  const tiles: HTMLElement[] = []
  for (let i = 0; i < cols * rows; i++) {
    const s = document.createElement('span')
    Object.assign(s.style, { position: 'absolute', left: `${(i % cols) * size}px`, top: `${Math.floor(i / cols) * size}px`, width: `${size + 1}px`, height: `${size + 1}px`, background: PALETTE[i % 4] })
    layer.appendChild(s)
    tiles.push(s)
  }
  tiles.sort(() => Math.random() - 0.5)
  const run = animate(tiles, { opacity: [1, 0], scale: [1, 0.4] }, { duration: 0.25, delay: stagger(0.9 / tiles.length) })
  run.then(() => layer.remove())
  return () => { run.stop(); layer.remove() }
}

/** A quick RGB-split glitch on hover. */
export const glitch: Effect = (w) => {
  const t = child(w)
  const shake = () => animate(t, {
    x: [0, -3, 3, -2, 2, 0],
    filter: ['none', 'drop-shadow(-3px 0 0 #00e5ff) drop-shadow(3px 0 0 #ff2bd6)', 'drop-shadow(3px 0 0 #00e5ff) drop-shadow(-3px 0 0 #ff2bd6)', 'drop-shadow(-1px 0 0 #00e5ff) drop-shadow(1px 0 0 #ff2bd6)', 'none'],
  }, { duration: 0.35, ease: 'linear' })
  let timer: number | undefined
  const enter = on(w, 'pointerenter', () => { shake(); timer = window.setInterval(() => Math.random() > 0.5 && shake(), 900) })
  const leave = on(w, 'pointerleave', () => window.clearInterval(timer))
  return () => { window.clearInterval(timer); enter(); leave(); t.style.filter = ''; t.style.transform = '' }
}

/** Flickers into a neon glow, like a sign warming up. */
export const neon: Effect = (w) => {
  const t = child(w)
  const c = accent(w)
  const on1 = `drop-shadow(0 0 6px ${c}) drop-shadow(0 0 18px ${c})`
  const enter = on(w, 'pointerenter', () => animate(t, { filter: ['none', on1, 'none', on1, 'none', on1] }, { duration: 0.5, times: [0, 0.1, 0.2, 0.35, 0.45, 1] }))
  const leave = on(w, 'pointerleave', () => animate(t, { filter: 'none' }, { duration: 0.3 }))
  return () => { enter(); leave(); t.style.filter = '' }
}

/** The layers inside it move at different depths with the pointer. */
export const depth: Effect = (w) => {
  const t = child(w)
  const layers = ([...t.querySelectorAll(':scope > *, :scope > * > *')] as HTMLElement[]).slice(0, 8)
  const move = on(w, 'pointermove', (e) => {
    const p = local(w, e)
    const dx = (p.x / p.w - 0.5) * 2, dy = (p.y / p.h - 0.5) * 2
    layers.forEach((l, i) => animate(l, { x: dx * (i + 1) * 3, y: dy * (i + 1) * 3 }, springs.gentle))
  })
  const leave = on(w, 'pointerleave', () => layers.forEach((l) => animate(l, { x: 0, y: 0 }, springs.gentle)))
  return () => { move(); leave(); layers.forEach((l) => (l.style.transform = '')) }
}

/** Wobbles like jelly when the pointer arrives. */
export const jelly: Effect = (w) => {
  const t = child(w)
  const enter = on(w, 'pointerenter', () => animate(t, { scaleX: [1, 1.12, 0.92, 1.05, 0.98, 1], scaleY: [1, 0.88, 1.08, 0.96, 1.02, 1] }, { duration: 0.7 }))
  return () => enter()
}

/** Squashes, jumps and lands with a boing. */
export const boing: Effect = (w) => {
  const t = child(w)
  t.style.transformOrigin = '50% 100%'
  const down = on(w, 'pointerdown', () => animate(t, { y: [0, 0, -34, 0, -8, 0], scaleY: [1, 0.8, 1.1, 0.88, 1.02, 1], scaleX: [1, 1.15, 0.92, 1.1, 0.99, 1] }, { duration: 0.8, ease: 'easeOut' }))
  return () => { down(); t.style.transformOrigin = '' }
}

/** A heavy rubber stamp: thunk, with an ink ring. */
export const stamp: Effect = (w) => {
  const t = child(w)
  const down = on(w, 'pointerdown', () => {
    animate(t, { scale: [1, 1.08, 0.9, 1], rotate: [0, -2, 1, 0] }, { duration: 0.4 })
    const ring = document.createElement('span')
    Object.assign(ring.style, { position: 'absolute', inset: '0', borderRadius: getComputedStyle(t).borderRadius, border: `3px solid ${accent(w)}`, pointerEvents: 'none' })
    relative(w)
    w.appendChild(ring)
    animate(ring, { scale: [0.9, 1.35], opacity: [0.8, 0] }, { duration: 0.6, delay: 0.12 }).then(() => ring.remove())
  })
  return () => down()
}

/** Letters scatter away from the pointer, then settle. */
export const repel: Effect = (w) => {
  const { letters, restore } = splitLetters(child(w))
  const move = on(w, 'pointermove', (e) => {
    letters.forEach((l) => {
      const r = l.getBoundingClientRect()
      const dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY
      const d = Math.hypot(dx, dy)
      const f = Math.max(0, 1 - d / 90)
      animate(l, { x: (dx / (d || 1)) * f * 22, y: (dy / (d || 1)) * f * 22, rotate: f * (dx > 0 ? 12 : -12) }, springs.snappy)
    })
  })
  const leave = on(w, 'pointerleave', () => animate(letters, { x: 0, y: 0, rotate: 0 }, springs.gentle))
  return () => { move(); leave(); restore() }
}

/** Airport split-flap board: each letter flips through characters and lands. */
export const splitFlap: Effect = (w) => {
  const { letters, restore } = splitLetters(child(w))
  const finals = letters.map((l) => l.textContent ?? '')
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const timers: number[] = []
  letters.forEach((l, i) => {
    if (finals[i] === ' ') return
    let n = 0
    const flips = 6 + i
    const id = window.setInterval(() => {
      n++
      l.textContent = n >= flips ? finals[i] : glyphs[Math.floor(Math.random() * glyphs.length)]
      animate(l, { rotateX: [90, 0] }, { duration: 0.08 })
      if (n >= flips) window.clearInterval(id)
    }, 55)
    timers.push(id)
  })
  return () => { timers.forEach((id) => window.clearInterval(id)); letters.forEach((l, i) => (l.textContent = finals[i])); restore() }
}

/** Letters fly in from everywhere and assemble the word. */
export const assemble: Effect = (w) => {
  const { letters, restore } = splitLetters(child(w))
  const runs = letters.map((l, i) => animate(l, { x: [(Math.random() - 0.5) * 300, 0], y: [(Math.random() - 0.5) * 200, 0], rotate: [(Math.random() - 0.5) * 180, 0], opacity: [0, 1] }, { ...springs.gentle, delay: i * 0.02 }))
  return () => { runs.forEach((r) => r.stop()); restore() }
}

/** A juicy gradient sweeps through the text, on repeat. */
export const juicyText: Effect = (w) => {
  const t = child(w)
  const prev = { bg: t.style.backgroundImage, clip: t.style.backgroundClip, color: t.style.color, size: t.style.backgroundSize }
  Object.assign(t.style, { backgroundImage: `linear-gradient(90deg, ${PALETTE.join(', ')}, ${colors.lemon})`, backgroundSize: '300% 100%', webkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' })
  const run = animate(t, { backgroundPositionX: ['0%', '100%'] }, { duration: 3, ease: 'linear', repeat: Infinity, repeatType: 'reverse' })
  return () => { run.stop(); Object.assign(t.style, { backgroundImage: prev.bg, backgroundClip: prev.clip, webkitBackgroundClip: prev.clip, color: prev.color, backgroundSize: prev.size }) }
}

/** A marker highlight swipes in behind the text when it scrolls into view. */
export const highlight: Effect = (w) => {
  const t = child(w)
  const mark = document.createElement('span')
  mark.setAttribute('aria-hidden', 'true')
  Object.assign(mark.style, { position: 'absolute', left: '-4px', right: '-4px', bottom: '8%', height: '42%', borderRadius: '4px', background: GRAD, opacity: '0.45', zIndex: '-1', transform: 'scaleX(0)', transformOrigin: 'left' })
  relative(w)
  w.style.isolation = 'isolate'
  w.appendChild(mark)
  const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { animate(mark, { transform: 'scaleX(1)' }, { duration: 0.7, ease: [0.65, 0, 0.35, 1] }); io.disconnect() } }, { threshold: 0.6 })
  io.observe(t)
  return () => { io.disconnect(); mark.remove() }
}

/** Skews with the speed of your scroll, then snaps straight. */
export const velocitySkew: Effect = (w) => {
  const t = child(w)
  let last = window.scrollY, lastT = performance.now(), raf = 0, skew = 0
  const tick = () => {
    const now = performance.now()
    const v = (window.scrollY - last) / Math.max(1, now - lastT)
    last = window.scrollY; lastT = now
    skew += (Math.max(-10, Math.min(10, v * 6)) - skew) * 0.18
    t.style.transform = `skewY(${skew.toFixed(2)}deg)`
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return () => { cancelAnimationFrame(raf); t.style.transform = '' }
}

/** Unmasked from the bottom up as you scroll. */
export const clipScroll: Effect = (w) => {
  const t = child(w)
  const stop = scroll((p: number) => { t.style.clipPath = `inset(${(1 - p) * 100}% 0 0 0 round 12px)` }, { target: w, offset: ['start end', 'center center'] })
  return () => { stop(); t.style.clipPath = '' }
}

function dragger(w: HTMLElement, onMove: (dx: number, dy: number) => void, onEnd: (dx: number, dy: number, vx: number, vy: number) => void) {
  const t = child(w)
  t.style.touchAction = 'none'
  t.style.cursor = 'grab'
  let sx = 0, sy = 0, lx = 0, ly = 0, lt = 0, vx = 0, vy = 0, active = false
  const down = on(t, 'pointerdown', (e) => { active = true; sx = lx = e.clientX; sy = ly = e.clientY; lt = performance.now(); t.setPointerCapture(e.pointerId); t.style.cursor = 'grabbing' })
  const move = on(t, 'pointermove', (e) => {
    if (!active) return
    const now = performance.now()
    vx = (e.clientX - lx) / Math.max(1, now - lt); vy = (e.clientY - ly) / Math.max(1, now - lt)
    lx = e.clientX; ly = e.clientY; lt = now
    onMove(e.clientX - sx, e.clientY - sy)
  })
  const up = on(t, 'pointerup', (e) => { if (!active) return; active = false; t.style.cursor = 'grab'; onEnd(e.clientX - sx, e.clientY - sy, vx, vy) })
  return () => { down(); move(); up(); t.style.cursor = ''; t.style.touchAction = '' }
}

/** Stretches like rubber towards your pull, then snaps back. */
export const rubber: Effect = (w) => {
  const t = child(w)
  const off = dragger(w, (dx, dy) => {
    const d = Math.hypot(dx, dy)
    const s = Math.min(0.35, d / 400)
    const a = Math.atan2(dy, dx) * (180 / Math.PI)
    t.style.transform = `translate(${dx * 0.45}px, ${dy * 0.45}px) rotate(${a}deg) scaleX(${1 + s}) scaleY(${1 - s * 0.6}) rotate(${-a}deg)`
  }, () => {
    t.style.transform = ''
    animate(t, { scaleX: [1.15, 0.92, 1.04, 1], scaleY: [0.88, 1.08, 0.97, 1] }, { duration: 0.5 })
  })
  return () => { off(); t.style.transform = '' }
}

/** Throw it. It flies with momentum and bounces off the edges of its container. */
export const throwable: Effect = (w) => {
  const t = child(w)
  let bx = 0, by = 0
  const off = dragger(w, (dx, dy) => { t.style.transform = `translate(${bx + dx}px, ${by + dy}px) rotate(${dx * 0.05}deg)` }, (dx, dy, vx, vy) => {
    const box = (w.parentElement ?? document.body).getBoundingClientRect(), me = w.getBoundingClientRect()
    const minX = box.left - me.left, maxX = box.right - me.right, minY = box.top - me.top, maxY = box.bottom - me.bottom
    const nx = Math.max(minX, Math.min(maxX, bx + dx + vx * 220)), ny = Math.max(minY, Math.min(maxY, by + dy + vy * 220))
    const fx = bx + dx, fy = by + dy
    bx = nx; by = ny
    animate(0, 1, { ...springs.bouncy, onUpdate: (p) => { t.style.transform = `translate(${fx + (nx - fx) * p}px, ${fy + (ny - fy) * p}px)` } })
  })
  return () => { off(); t.style.transform = '' }
}

/** Corners morph like a living blob, forever. */
export const morph: Effect = (w) => {
  const t = child(w)
  const prev = t.style.borderRadius
  const run = animate(t, { borderRadius: ['30% 70% 70% 30% / 30% 30% 70% 70%', '58% 42% 34% 66% / 55% 38% 62% 45%', '42% 58% 63% 37% / 41% 62% 38% 59%', '30% 70% 70% 30% / 30% 30% 70% 70%'] }, { duration: 6, ease: 'easeInOut', repeat: Infinity })
  return () => { run.stop(); t.style.borderRadius = prev }
}

/** A slow aurora of juice colours glows behind it. */
export const aurora: Effect = (w) => {
  const t = child(w)
  relative(w)
  w.style.isolation = 'isolate'
  const halo = document.createElement('span')
  halo.setAttribute('aria-hidden', 'true')
  Object.assign(halo.style, { position: 'absolute', inset: '-12px', borderRadius: getComputedStyle(t).borderRadius, background: `conic-gradient(from 0deg, ${PALETTE.join(', ')}, ${colors.lemon})`, filter: 'blur(22px)', opacity: '0.55', zIndex: '-1', pointerEvents: 'none' })
  w.appendChild(halo)
  const run = animate(halo, { rotate: [0, 360] }, { duration: 8, ease: 'linear', repeat: Infinity })
  return () => { run.stop(); halo.remove() }
}

/** Beats like a heart. Lovely for favourites and likes. */
export const heartbeat: Effect = (w) => {
  const run = animate(child(w), { scale: [1, 1.14, 1, 1.1, 1] }, { duration: 1.2, times: [0, 0.15, 0.3, 0.45, 0.7], repeat: Infinity, repeatDelay: 0.6 })
  return () => run.stop()
}

/** Sparks fly from the caret as you type. */
export const typeSparks: Effect = (w) => {
  const field = (w.querySelector('input, textarea') ?? child(w)) as HTMLInputElement
  const layer = particleLayer(w)
  const canvas = document.createElement('canvas').getContext('2d')!
  const key = on(field as unknown as HTMLElement, 'input', () => {
    const cs = getComputedStyle(field)
    canvas.font = cs.font
    const fr = field.getBoundingClientRect(), wr = w.getBoundingClientRect()
    const x = Math.min(fr.width - 8, parseFloat(cs.paddingLeft) + canvas.measureText(field.value ?? '').width) + fr.left - wr.left
    const y = fr.top - wr.top + fr.height / 2
    for (let i = 0; i < 4; i++) {
      const s = document.createElement('span')
      Object.assign(s.style, { position: 'absolute', left: `${x}px`, top: `${y}px`, width: '4px', height: '4px', borderRadius: '50%', background: pick(PALETTE) })
      layer.appendChild(s)
      animate(s, { x: (Math.random() - 0.2) * 30, y: [0, -14 - Math.random() * 16, 6], opacity: [1, 1, 0] }, { duration: 0.6 }).then(() => s.remove())
    }
  })
  return () => { key(); layer.remove() }
}

/** Swaps the cursor for a springy ring that chases the pointer. */
export const cursorRing: Effect = (w) => {
  const t = child(w)
  const layer = particleLayer(w)
  const ring = document.createElement('span')
  Object.assign(ring.style, { position: 'absolute', left: '0', top: '0', width: '34px', height: '34px', marginLeft: '-17px', marginTop: '-17px', borderRadius: '50%', border: `2px solid ${accent(w)}`, opacity: '0', mixBlendMode: 'difference' })
  layer.appendChild(ring)
  const prev = t.style.cursor
  const move = on(w, 'pointermove', (e) => { const p = local(w, e); animate(ring, { x: p.x, y: p.y }, springs.snappy) })
  const enter = on(w, 'pointerenter', () => { t.style.cursor = 'none'; animate(ring, { opacity: 1, scale: [0.4, 1] }, springs.bouncy) })
  const leave = on(w, 'pointerleave', () => { t.style.cursor = prev; animate(ring, { opacity: 0 }, { duration: 0.2 }) })
  const down = on(w, 'pointerdown', () => animate(ring, { scale: [1, 0.6, 1.3, 1] }, { duration: 0.35 }))
  return () => { move(); enter(); leave(); down(); layer.remove(); t.style.cursor = prev }
}

