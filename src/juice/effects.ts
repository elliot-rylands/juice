// DOM effects for behaviours that need more than motion props:
// overlays (shine, spotlight, holo), particles (sparkle, confetti), text and stagger.
// Every effect returns a cleanup so nothing leaks when behaviours change.
import { animate, stagger } from 'motion'
import { colors, springs } from './tokens'

export type Cleanup = () => void
export type Effect = (wrapper: HTMLElement) => Cleanup

export const accent = (el: HTMLElement) => getComputedStyle(el).getPropertyValue('--juice-accent').trim() || colors.guava
/** The element a behaviour acts on: the wrapped child in React, the element itself in plain HTML. */
export const child = (w: HTMLElement) => (w.hasAttribute('data-juice-self') ? w : ((w.firstElementChild as HTMLElement | null) ?? w))
export const relative = (w: HTMLElement) => { if (getComputedStyle(w).position === 'static') w.style.position = 'relative' }

export function on<K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) {
  el.addEventListener(type, fn as EventListener)
  return () => el.removeEventListener(type, fn as EventListener)
}

/** A clipped layer that sits over the wrapped element and copies its corner radius. */
export function overlay(w: HTMLElement, z = 2) {
  const c = child(w)
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  Object.assign(layer.style, {
    position: 'absolute', inset: '0', pointerEvents: 'none', overflow: 'hidden', zIndex: String(z),
    borderRadius: getComputedStyle(c).borderRadius,
  })
  relative(w)
  w.appendChild(layer)
  return layer
}

export const particleLayer = (w: HTMLElement) => {
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  Object.assign(layer.style, { position: 'absolute', inset: '0', pointerEvents: 'none', overflow: 'visible', zIndex: '3' })
  relative(w)
  w.appendChild(layer)
  return layer
}

export const local = (w: HTMLElement, e: PointerEvent | MouseEvent) => {
  const r = w.getBoundingClientRect()
  return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height }
}

// ------------------------------------------------------------------ hover overlays

export const shine: Effect = (w) => {
  const layer = overlay(w)
  const band = document.createElement('div')
  Object.assign(band.style, {
    position: 'absolute', top: '-20%', bottom: '-20%', width: '45%', left: '0',
    background: 'linear-gradient(100deg, transparent, rgb(255 255 255 / 0.55), transparent)',
    transform: 'translateX(-160%) skewX(-12deg)',
  })
  layer.appendChild(band)
  const off = on(w, 'pointerenter', () => {
    animate(band, { transform: ['translateX(-160%) skewX(-12deg)', 'translateX(330%) skewX(-12deg)'] }, { duration: 0.8, ease: [0.2, 0, 0, 1] })
  })
  return () => { off(); layer.remove() }
}

export const spotlight: Effect = (w) => {
  const layer = overlay(w)
  const c = accent(w)
  layer.style.opacity = '0'
  layer.style.transition = 'opacity 200ms'
  const move = on(w, 'pointermove', (e) => {
    const p = local(w, e)
    layer.style.background = `radial-gradient(240px circle at ${p.x}px ${p.y}px, color-mix(in srgb, ${c} 22%, transparent), transparent 70%)`
  })
  const enter = on(w, 'pointerenter', () => (layer.style.opacity = '1'))
  const leave = on(w, 'pointerleave', () => (layer.style.opacity = '0'))
  return () => { move(); enter(); leave(); layer.remove() }
}

export const holo: Effect = (w) => {
  const layer = overlay(w)
  Object.assign(layer.style, {
    opacity: '0', transition: 'opacity 250ms', mixBlendMode: 'color-dodge',
    background: 'linear-gradient(115deg, transparent 20%, #ff8ad8 32%, #7cf9ff 42%, #ffe27a 52%, #a78bfa 62%, transparent 75%)',
    backgroundSize: '250% 250%',
  })
  const glare = document.createElement('div')
  Object.assign(glare.style, { position: 'absolute', inset: '0', mixBlendMode: 'overlay' })
  layer.appendChild(glare)
  const move = on(w, 'pointermove', (e) => {
    const p = local(w, e)
    const px = (p.x / p.w) * 100, py = (p.y / p.h) * 100
    layer.style.backgroundPosition = `${px}% ${py}%`
    glare.style.background = `radial-gradient(circle at ${px}% ${py}%, rgb(255 255 255 / 0.7), transparent 45%)`
  })
  const enter = on(w, 'pointerenter', () => (layer.style.opacity = '0.75'))
  const leave = on(w, 'pointerleave', () => (layer.style.opacity = '0'))
  return () => { move(); enter(); leave(); layer.remove() }
}

export const borderBeam: Effect = (w) => {
  const c = child(w)
  const radius = parseFloat(getComputedStyle(c).borderTopLeftRadius) || 0
  const ring = document.createElement('div')
  ring.setAttribute('aria-hidden', 'true')
  Object.assign(ring.style, {
    position: 'absolute', inset: '-1.5px', padding: '1.5px', borderRadius: `${radius + 1.5}px`, pointerEvents: 'none',
    zIndex: '2', overflow: 'hidden', opacity: '0', transition: 'opacity 250ms',
    WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
    WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
  } as Partial<CSSStyleDeclaration>)
  const spin = document.createElement('div')
  Object.assign(spin.style, {
    position: 'absolute', left: '50%', top: '50%', width: '200%', aspectRatio: '1', translate: '-50% -50%',
    background: `conic-gradient(from 0deg, transparent 0 65%, ${colors.dragonfruit}, ${colors.guava}, ${colors.tangerine}, ${colors.lemon}, transparent 92%)`,
  })
  ring.appendChild(spin)
  relative(w)
  w.appendChild(ring)
  const loop = animate(spin, { rotate: [0, 360] }, { duration: 2.4, ease: 'linear', repeat: Infinity })
  const enter = on(w, 'pointerenter', () => (ring.style.opacity = '1'))
  const leave = on(w, 'pointerleave', () => (ring.style.opacity = '0'))
  return () => { loop.stop(); enter(); leave(); ring.remove() }
}

export const underline: Effect = (w) => {
  const line = document.createElement('span')
  line.setAttribute('aria-hidden', 'true')
  Object.assign(line.style, {
    position: 'absolute', left: '0', right: '0', bottom: '-2px', height: '2px', borderRadius: '2px',
    background: accent(w), transform: 'scaleX(0)', transformOrigin: 'left', pointerEvents: 'none',
  })
  relative(w)
  w.appendChild(line)
  const enter = on(w, 'pointerenter', () => { line.style.transformOrigin = 'left'; animate(line, { transform: 'scaleX(1)' }, { duration: 0.3, ease: [0.2, 0, 0, 1] }) })
  const leave = on(w, 'pointerleave', () => { line.style.transformOrigin = 'right'; animate(line, { transform: 'scaleX(0)' }, { duration: 0.25 }) })
  return () => { enter(); leave(); line.remove() }
}

/** Morph the wrapped element's own corner radius. */
export const radiusMorph = (to: (r: number, h: number) => number): Effect => (w) => {
  const c = child(w)
  const from = getComputedStyle(c).borderRadius
  const enter = on(w, 'pointerenter', () => {
    const r = parseFloat(from) || 0
    animate(c, { borderRadius: `${to(r, c.offsetHeight)}px` }, springs.gentle)
  })
  const leave = on(w, 'pointerleave', () => animate(c, { borderRadius: from }, springs.gentle))
  return () => { enter(); leave(); c.style.borderRadius = '' }
}

export const nudgeIcon: Effect = (w) => {
  const icon = (w.querySelector('svg') as HTMLElement | null) ?? (child(w).lastElementChild as HTMLElement | null)
  if (!icon) return () => {}
  const enter = on(w, 'pointerenter', () => animate(icon, { x: 4 }, springs.snappy))
  const leave = on(w, 'pointerleave', () => animate(icon, { x: 0 }, springs.snappy))
  return () => { enter(); leave() }
}

// ------------------------------------------------------------------ particles

const star = (size: number, color: string) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path fill="${color}" d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z"/></svg>`

export const sparkle: Effect = (w) => {
  const layer = particleLayer(w)
  let timer: number | undefined
  const palette = [colors.lemon, '#ffffff', colors.tangerine, accent(w)]
  const spawn = () => {
    const r = w.getBoundingClientRect()
    const s = document.createElement('span')
    const size = 8 + Math.random() * 10
    s.innerHTML = star(size, palette[Math.floor(Math.random() * palette.length)])
    Object.assign(s.style, { position: 'absolute', left: `${Math.random() * r.width - size / 2}px`, top: `${Math.random() * r.height - size / 2}px`, display: 'block', lineHeight: '0' })
    layer.appendChild(s)
    animate(s, { scale: [0, 1, 0], rotate: [0, 90] }, { duration: 0.8, ease: 'easeInOut' }).then(() => s.remove())
  }
  const enter = on(w, 'pointerenter', () => { spawn(); timer = window.setInterval(spawn, 140) })
  const leave = on(w, 'pointerleave', () => window.clearInterval(timer))
  return () => { window.clearInterval(timer); enter(); leave(); layer.remove() }
}

export const confetti: Effect = (w) => {
  const layer = particleLayer(w)
  const palette = [colors.dragonfruit, colors.guava, colors.tangerine, colors.lemon, '#ffffff']
  const down = on(w, 'pointerdown', (e) => {
    const p = local(w, e)
    for (let i = 0; i < 18; i++) {
      const bit = document.createElement('span')
      const angle = Math.random() * Math.PI * 2
      const dist = 40 + Math.random() * 70
      Object.assign(bit.style, {
        position: 'absolute', left: `${p.x}px`, top: `${p.y}px`, width: '6px', height: '9px', borderRadius: '2px',
        background: palette[i % palette.length],
      })
      layer.appendChild(bit)
      const dx = Math.cos(angle) * dist, dy = Math.sin(angle) * dist
      animate(bit, { x: [0, dx, dx * 1.1], y: [0, dy, dy + 60], rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)], opacity: [1, 1, 0] }, { duration: 0.9, ease: [0.2, 0.6, 0.4, 1] }).then(() => bit.remove())
    }
  })
  return () => { down(); layer.remove() }
}

export const ripple: Effect = (w) => {
  const layer = overlay(w)
  const down = on(w, 'pointerdown', (e) => {
    const p = local(w, e)
    const size = Math.max(p.w, p.h) * 2.4
    const dot = document.createElement('span')
    Object.assign(dot.style, {
      position: 'absolute', left: `${p.x - size / 2}px`, top: `${p.y - size / 2}px`, width: `${size}px`, height: `${size}px`,
      borderRadius: '50%', background: 'currentColor', opacity: '0.25',
    })
    layer.appendChild(dot)
    animate(dot, { scale: [0, 1], opacity: [0.28, 0] }, { duration: 0.6, ease: [0.2, 0, 0, 1] }).then(() => dot.remove())
  })
  return () => { down(); layer.remove() }
}

export const pulseRing: Effect = (w) => {
  const c = child(w)
  const down = on(w, 'pointerdown', () => {
    const ring = document.createElement('span')
    Object.assign(ring.style, {
      position: 'absolute', inset: '0', borderRadius: getComputedStyle(c).borderRadius, pointerEvents: 'none',
      boxShadow: `0 0 0 2px ${accent(w)}`,
    })
    relative(w)
    w.appendChild(ring)
    animate(ring, { scale: [1, 1.25], opacity: [0.9, 0] }, { duration: 0.55, ease: [0.2, 0, 0, 1] }).then(() => ring.remove())
  })
  return () => down()
}

export const shake: Effect = (w) => {
  const down = on(w, 'pointerdown', () => animate(w, { x: [0, -6, 6, -4, 4, 0] }, { duration: 0.4 }))
  return () => down()
}

// ------------------------------------------------------------------ loops

export const shimmer: Effect = (w) => {
  const layer = overlay(w)
  const band = document.createElement('div')
  Object.assign(band.style, { position: 'absolute', inset: '0', background: 'linear-gradient(100deg, transparent 30%, rgb(255 255 255 / 0.5) 50%, transparent 70%)', transform: 'translateX(-100%)' })
  layer.appendChild(band)
  const loop = animate(band, { transform: ['translateX(-100%)', 'translateX(100%)'] }, { duration: 1.6, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 })
  return () => { loop.stop(); layer.remove() }
}

// ------------------------------------------------------------------ focus

export const focusRing: Effect = (w) => {
  const c = (w.querySelector('input,textarea,select') as HTMLElement | null) ?? child(w)
  const color = accent(w)
  const enter = on(w, 'focusin', () => animate(c, { boxShadow: [`0 0 0 0px ${color}55`, `0 0 0 6px ${color}33`, `0 0 0 4px ${color}33`] }, { duration: 0.45 }))
  const leave = on(w, 'focusout', () => animate(c, { boxShadow: `0 0 0 0px ${color}00` }, { duration: 0.2 }))
  return () => { enter(); leave(); c.style.boxShadow = '' }
}

export const focusLift: Effect = (w) => {
  const enter = on(w, 'focusin', () => animate(w, { y: -3 }, springs.snappy))
  const leave = on(w, 'focusout', () => animate(w, { y: 0 }, springs.snappy))
  return () => { enter(); leave() }
}

// ------------------------------------------------------------------ lists

const items = (w: HTMLElement) => {
  const c = child(w)
  const list = c.children.length >= 2 ? c : w
  return [...list.children].filter((n) => (n as HTMLElement).getAttribute('aria-hidden') !== 'true') as HTMLElement[]
}

export const staggerIn: Effect = (w) => {
  const els = items(w)
  els.forEach((e) => (e.style.opacity = '0'))
  const run = animate(els, { opacity: [0, 1], y: [14, 0] }, { delay: stagger(0.06), type: 'spring', stiffness: 260, damping: 24 })
  return () => { run.stop(); els.forEach((e) => { e.style.opacity = ''; e.style.transform = '' }) }
}

export const staggerOnScroll: Effect = (w) => {
  const els = items(w)
  els.forEach((e) => (e.style.opacity = '0'))
  const io = new IntersectionObserver((entries) => {
    if (entries.some((x) => x.isIntersecting)) {
      animate(els, { opacity: [0, 1], y: [28, 0] }, { delay: stagger(0.08), type: 'spring', stiffness: 220, damping: 24 })
      io.disconnect()
    }
  }, { threshold: 0.3 })
  io.observe(w)
  return () => { io.disconnect(); els.forEach((e) => { e.style.opacity = ''; e.style.transform = '' }) }
}

export const hoverSiblings: Effect = (w) => {
  const els = items(w)
  const offs = els.map((el) => [
    on(el, 'pointerenter', () => els.forEach((o) => animate(o, { opacity: o === el ? 1 : 0.45, scale: o === el ? 1.03 : 1 }, { duration: 0.2 }))),
    on(el, 'pointerleave', () => els.forEach((o) => animate(o, { opacity: 1, scale: 1 }, { duration: 0.2 }))),
  ]).flat()
  return () => offs.forEach((f) => f())
}

// ------------------------------------------------------------------ text

export function textNodes(root: HTMLElement) {
  const out: Text[] = []
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  })
  while (walk.nextNode()) out.push(walk.currentNode as Text)
  return out
}

/** Swap text for letter spans, with a restore function. */
export function splitLetters(root: HTMLElement) {
  const made: { node: Text; wrap: HTMLSpanElement }[] = []
  const letters: HTMLSpanElement[] = []
  for (const node of textNodes(root)) {
    const wrap = document.createElement('span')
    wrap.setAttribute('aria-label', node.textContent ?? '')
    for (const ch of node.textContent ?? '') {
      const s = document.createElement('span')
      s.setAttribute('aria-hidden', 'true')
      s.textContent = ch
      s.style.display = 'inline-block'
      s.style.whiteSpace = 'pre'
      wrap.appendChild(s)
      letters.push(s)
    }
    node.replaceWith(wrap)
    made.push({ node, wrap })
  }
  return { letters, restore: () => made.forEach(({ node, wrap }) => wrap.replaceWith(node)) }
}

export const wave: Effect = (w) => {
  const { letters, restore } = splitLetters(child(w))
  const enter = on(w, 'pointerenter', () => animate(letters, { y: [0, -6, 0] }, { delay: stagger(0.025), duration: 0.45 }))
  return () => { enter(); restore() }
}

export const typewriter: Effect = (w) => {
  const { letters, restore } = splitLetters(child(w))
  letters.forEach((l) => (l.style.opacity = '0'))
  const run = animate(letters, { opacity: [0, 1] }, { delay: stagger(0.028), duration: 0.01 })
  return () => { run.stop(); restore() }
}

export const scramble: Effect = (w) => {
  const nodes = textNodes(child(w))
  const originals = nodes.map((n) => n.textContent ?? '')
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*'
  let frame = 0
  let raf = 0
  const total = 22
  const tick = () => {
    frame++
    nodes.forEach((n, i) => {
      const src = originals[i]
      const done = Math.floor((frame / total) * src.length)
      n.textContent = src.split('').map((ch, j) => (j < done || ch === ' ' ? ch : glyphs[Math.floor(Math.random() * glyphs.length)])).join('')
    })
    if (frame < total) raf = requestAnimationFrame(tick)
    else nodes.forEach((n, i) => (n.textContent = originals[i]))
  }
  const start = () => { cancelAnimationFrame(raf); frame = 0; tick() }
  start()
  const enter = on(w, 'pointerenter', start)
  return () => { cancelAnimationFrame(raf); enter(); nodes.forEach((n, i) => (n.textContent = originals[i])) }
}

export const countUp: Effect = (w) => {
  const nodes = textNodes(child(w)).filter((n) => /\d/.test(n.textContent ?? ''))
  const originals = nodes.map((n) => n.textContent ?? '')
  const stops: (() => void)[] = []
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((x) => x.isIntersecting)) return
    io.disconnect()
    nodes.forEach((n, i) => {
      const src = originals[i]
      const m = src.match(/[\d,]+(\.\d+)?/)
      if (!m) return
      const target = parseFloat(m[0].replace(/,/g, ''))
      const decimals = m[1] ? m[1].length - 1 : 0
      const ctl = animate(0, target, {
        duration: 1.2, ease: [0.2, 0, 0, 1],
        onUpdate: (v) => { n.textContent = src.replace(m[0], v.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })) },
      })
      stops.push(() => ctl.stop())
    })
  }, { threshold: 0.4 })
  io.observe(w)
  return () => { io.disconnect(); stops.forEach((s) => s()); nodes.forEach((n, i) => (n.textContent = originals[i])) }
}
