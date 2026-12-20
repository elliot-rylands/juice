import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { Juice } from '@/juice'
import { behaviours } from '@/juice/behaviours'
import { CollectorCard } from '../demo/components'

const G = 'linear-gradient(135deg,#FFD43B,#FF923D 30%,#F53688 65%,#D525D9)'
const base = import.meta.env.BASE_URL
const NPX = 'npx github:elliot-rylands/juice init' // works today; becomes `npx juice-dev init` once it is on npm
const NPM_SOON = 'npx juice-dev init'
const SCRIPT_URL = 'https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.min.js'
const SCRIPT = `<script src="${SCRIPT_URL}" defer></script>`
const WAITLIST = import.meta.env.VITE_WAITLIST_URL as string | undefined
const CONTACT = 'ui.dsgner@gmail.com'

function Notify({ center }: { center?: boolean }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState('error')
    if (!WAITLIST) {
      window.location.href = `mailto:${CONTACT}?subject=${encodeURIComponent('Juice: tell me when it is on npm')}&body=${encodeURIComponent(`Please let ${email} know when npx juice-dev init is live.`)}`
      return setState('done')
    }
    setState('sending')
    try {
      const r = await fetch(WAITLIST, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, source: 'juice-site' }) })
      setState(r.ok ? 'done' : 'error')
    } catch { setState('error') }
  }
  if (state === 'done') return <p role="status" className={`text-[14px] text-zinc-300 ${center ? 'text-center' : ''}`}>You are on the list. We will email you once <span className="font-mono">{NPM_SOON}</span> is live.</p>
  return (
    <div className={`w-full max-w-md ${center ? 'mx-auto' : ''}`}>
    <form onSubmit={submit} noValidate className="flex w-full flex-col gap-2 sm:flex-row">
      <label className="sr-only" htmlFor={center ? 'notify-2' : 'notify-1'}>Email</label>
      <input id={center ? 'notify-2' : 'notify-1'} type="email" required autoComplete="email" aria-invalid={state === 'error'} aria-describedby={state === 'error' ? (center ? 'notify-2-err' : 'notify-1-err') : undefined} value={email} onChange={(e) => { setEmail(e.target.value); setState('idle') }} placeholder="you@studio.com"
        className="min-h-12 flex-1 rounded-xl bg-white/[0.06] px-4 text-[15px] text-white ring-1 ring-white/10 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#F53688]" />
      <Juice on="hover:lift press:sink" kind="button">
        <button disabled={state === 'sending'} className="min-h-12 w-full rounded-xl px-5 text-[14px] font-semibold text-black sm:w-auto" style={{ background: G }}>{state === 'sending' ? 'Adding…' : 'Notify me'}</button>
      </Juice>
          </form>
    <p id={center ? 'notify-2-err' : 'notify-1-err'} role="alert" className={`mt-2 text-[13px] text-[#ff7ab0] ${center ? 'text-center' : ''}`}>{state === 'error' ? 'That email does not look right. Try name@example.com.' : ''}</p>
    </div>
  )
}

function Copy({ text, label }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  return (
    <Juice on="press:sink" kind="button">
      <button
        type="button"
        aria-label={label === '' ? 'Copy code' : undefined}
        onClick={async () => { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1400) }}
        className="group inline-flex items-center gap-3 rounded-xl bg-white/[0.06] px-4 py-3 font-mono text-[14px] text-zinc-100 ring-1 ring-white/10 hover:bg-white/[0.09]"
      >
        {!text.startsWith('<') && <span className="text-zinc-400">$</span>}
        {label ?? text}
        <span className="ml-2 rounded-md bg-white/10 px-2 py-0.5 font-sans text-[11px] font-medium text-zinc-300">{done ? 'Copied' : 'Copy'}</span>
        <span className="sr-only" aria-live="polite">{done ? 'Copied to clipboard' : ''}</span>
      </button>
    </Juice>
  )
}

function Square({ round, bolt }: { round?: boolean; bolt?: boolean }) {
  if (bolt) return (
    <svg viewBox="0 0 24 24" className="size-16" fill="none" stroke="#FFD43B" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" fill="rgb(255 212 59 / .18)" /></svg>
  )
  return <div className={`size-16 ${round ? 'rounded-full' : 'rounded-2xl'} shadow-[0_10px_30px_-8px_rgba(245,54,136,.55)]`} style={{ background: G }} />
}

const tiles: { name: string; on: string; round?: boolean; bolt?: boolean; hint: 'press' | 'hover' | 'enter' | 'loop' | 'drag'; motion?: string }[] = [
  { name: 'Splash', on: 'juice:splash press:pop', hint: 'press', motion: 'pop' },
  { name: 'Fizz', on: 'juice:fizz hover:lift', hint: 'hover', motion: 'lift' },
  { name: 'Draw', on: 'path:draw', bolt: true, hint: 'enter' },
  { name: 'Orbit', on: 'path:orbit', round: true, hint: 'loop' },
  { name: 'Thunder', on: 'juice:thunder press:sink', hint: 'press' },
  { name: 'Liquid', on: 'hover:liquid', hint: 'hover' },
  { name: 'Explode', on: 'press:explode', hint: 'press' },
  { name: 'Rubber', on: 'drag:rubber', round: true, hint: 'drag', motion: 'pull' },
  { name: 'Loop', on: 'path:loop', hint: 'hover' },
  { name: 'Drip', on: 'juice:drip', hint: 'hover' },
  { name: 'Boing', on: 'press:boing', hint: 'press' },
  { name: 'Trace', on: 'path:trace', hint: 'hover' },
  { name: 'Lift', on: 'hover:lift', hint: 'hover', motion: 'lift' },
  { name: 'Squish', on: 'press:squish', hint: 'press', motion: 'squish' },
  { name: 'Spin', on: 'hover:spin', hint: 'hover', motion: 'spin' },
  { name: 'Pop', on: 'press:pop hover:grow', hint: 'press', motion: 'pop' },
  { name: 'Tilt', on: 'hover:tilt', hint: 'hover', motion: 'tilt' },
  { name: 'Ripple', on: 'press:ring', round: true, hint: 'press' },
  { name: 'Magnetic', on: 'hover:magnetic', hint: 'hover', motion: 'magnet' },
  { name: 'Sparkle', on: 'hover:sparkle', hint: 'hover' },
  { name: 'Glow', on: 'hover:glow loop:float', hint: 'hover', motion: 'glow' },
  { name: 'Confetti', on: 'press:confetti press:pop', hint: 'press', motion: 'pop' },
  { name: 'Wiggle', on: 'loop:wiggle press:sink', hint: 'loop' },
  { name: 'Snap back', on: 'drag:snap', round: true, hint: 'drag', motion: 'pull' },
]

function useCoarsePointer() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (hover: none)')
    const sync = () => setOn(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return on
}

function poke(el: HTMLElement, hint: string) {
  const r = el.getBoundingClientRect()
  const ev = (type: string, x: number, y: number) => new PointerEvent(type, {
    bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', clientX: x, clientY: y, buttons: type === 'pointerup' ? 0 : 1,
  })
  const cx = r.left + r.width / 2
  const cy = r.top + r.height / 2
  if (hint === 'press') {
    el.dispatchEvent(ev('pointerdown', cx, cy))
    window.setTimeout(() => el.dispatchEvent(ev('pointerup', cx, cy)), 160)
    return
  }
  if (hint === 'drag') {
    el.dispatchEvent(ev('pointerdown', cx, cy))
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      const x = cx + i * 5
      el.dispatchEvent(ev('pointermove', x, cy))
      if (i >= 8) {
        window.clearInterval(id)
        el.dispatchEvent(ev('pointerup', x, cy))
      }
    }, 28)
    return
  }
  el.dispatchEvent(ev('pointerenter', cx, cy))
  el.dispatchEvent(ev('pointerover', cx - 16, cy + 8))
  let i = 0
  const id = window.setInterval(() => {
    i += 1
    el.dispatchEvent(ev('pointermove', cx + Math.sin(i) * 18, cy + Math.cos(i) * 12))
    if (i >= 8) window.clearInterval(id)
  }, 70)
  window.setTimeout(() => {
    el.dispatchEvent(ev('pointerleave', cx, cy))
    el.dispatchEvent(ev('pointerout', cx, cy))
  }, 1100)
}

function DemoTile({ tile, index, auto }: { tile: (typeof tiles)[number]; index: number; auto: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = !!useReducedMotion()
  const [replay, setReplay] = useState(0)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!auto || reduced) return
    const root = ref.current
    if (!root) return
    let timer = 0
    let gone = false
    let seen = false
    const io = new IntersectionObserver((entries) => { seen = entries.some((e) => e.isIntersecting) }, { threshold: 0.45 })
    io.observe(root)
    const tick = () => {
      if (gone) return
      if (seen) {
        if (tile.hint === 'enter') setReplay((n) => n + 1)
        else {
          const el = root.querySelector('[data-juice]') as HTMLElement | null
          const inner = el?.firstElementChild instanceof HTMLElement ? el.firstElementChild : el
          const target = tile.hint === 'press' || tile.hint === 'drag' ? inner : el
          if (target) poke(target, tile.hint)
        }
        if (tile.motion) {
          setPlaying(true)
          window.setTimeout(() => { if (!gone) setPlaying(false) }, 1100)
        }
      }
      timer = window.setTimeout(tick, 3200)
    }
    timer = window.setTimeout(tick, 500 + (index % 8) * 220)
    return () => { gone = true; window.clearTimeout(timer); io.disconnect() }
  }, [auto, reduced, index, tile.hint, tile.motion])
  const playOnce = () => {
    const root = ref.current
    if (!root || reduced) return
    if (tile.hint === 'enter') return setReplay((n) => n + 1)
    const el = root.querySelector('[data-juice]') as HTMLElement | null
    const inner = el?.firstElementChild instanceof HTMLElement ? el.firstElementChild : el
    const target = tile.hint === 'press' || tile.hint === 'drag' ? inner : el
    if (target) poke(target, tile.hint)
    if (tile.motion) { setPlaying(true); window.setTimeout(() => setPlaying(false), 1100) }
  }
  return (
    <div ref={ref} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playOnce() } }}
      className="flex h-36 flex-col items-center justify-center gap-3 rounded-2xl bg-white/[0.03] px-2 ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F53688] sm:h-44 sm:gap-5">
      <Juice key={replay} on={tile.on} force={!reduced} kind="icon">
        <span className={playing && tile.motion ? `juice-auto juice-auto-${tile.motion}` : undefined}>
          <Square round={tile.round} bolt={tile.bolt} />
        </span>
      </Juice>
      <div className="text-center">
        <p className="text-[14px] font-medium text-white"><span className="sr-only">Play </span>{tile.name}</p>
        <p className="font-mono text-[11px] text-zinc-400">{tile.on.split(' ')[0]}</p>
      </div>
    </div>
  )
}

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Juice on="scroll:reveal" block kind="text">
        <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-400">{eyebrow}</p>
        <h2 className="mb-8 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:mb-10 sm:text-4xl md:text-5xl">{title}</h2>
      </Juice>
      {children}
    </section>
  )
}

export function Site() {
  const [menuOpen, setMenuOpen] = useState(false)
  const coarse = useCoarsePointer()
  const counts = ['hover', 'press', 'scroll', 'enter', 'text'].map((c) => [c, behaviours.filter((b) => b.category === c).length] as const)
  const closeMenu = () => setMenuOpen(false)
  const links = [
    { href: '#play', label: 'Interactions' },
    { href: '#anywhere', label: 'Anywhere' },
    { href: `${base}playground.html`, label: 'Playground' },
  ]

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#000000] font-sans text-zinc-300 antialiased">
      <style>{`
        @keyframes juice-lift { 0%,100% { transform: none } 35%,70% { transform: translateY(-10px) } }
        @keyframes juice-spin { 0%,100% { transform: none } 55% { transform: rotate(90deg) } }
        @keyframes juice-pop { 0%,100% { transform: none } 30% { transform: scale(0.86) } 60% { transform: scale(1.08) } }
        @keyframes juice-squish { 0%,100% { transform: none } 40% { transform: scaleX(1.2) scaleY(0.8) } 70% { transform: scaleX(0.95) scaleY(1.06) } }
        @keyframes juice-tilt { 0%,100% { transform: none } 50% { transform: perspective(500px) rotateX(10deg) rotateY(-14deg) } }
        @keyframes juice-magnet { 0%,100% { transform: none } 50% { transform: translate(12px, -8px) } }
        @keyframes juice-glow { 0%,100% { filter: none } 40%,70% { filter: drop-shadow(0 0 14px #F53688) } }
        @keyframes juice-pull { 0%,100% { transform: none } 40% { transform: translateX(26px) scaleX(1.18) } 70% { transform: translateX(2px) } }
        .juice-auto { display: inline-flex; }
        .juice-auto-lift { animation: juice-lift 1.1s ease }
        .juice-auto-spin { animation: juice-spin 1.1s cubic-bezier(.2,.8,.2,1) }
        .juice-auto-pop { animation: juice-pop 0.7s cubic-bezier(.2,.8,.2,1) }
        .juice-auto-squish { animation: juice-squish 0.7s ease }
        .juice-auto-tilt { animation: juice-tilt 1.2s ease }
        .juice-auto-magnet { animation: juice-magnet 1.1s ease }
        .juice-auto-glow { animation: juice-glow 1.2s ease }
        .juice-auto-pull { animation: juice-pull 1s cubic-bezier(.2,.8,.2,1) }
      `}</style>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(900px_480px_at_80%_10%,rgba(213,37,217,.28),transparent_60%),radial-gradient(700px_400px_at_10%_30%,rgba(255,146,61,.12),transparent_60%)]" />

      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/90 backdrop-blur md:static md:border-0 md:bg-transparent md:backdrop-blur-none">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 md:py-6">
          <img src={`${base}juice-logo.png`} alt="Juice" className="h-7 w-auto sm:h-8" />
          <nav className="ml-auto hidden items-center gap-6 text-[14px] font-medium md:flex" aria-label="Primary">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-white">{l.label}</a>
            ))}
            <Juice on="hover:magnetic press:sink" kind="button">
              <a href="https://github.com/elliot-rylands/juice" className="rounded-lg bg-white px-3.5 py-2 text-[13px] font-semibold text-black">GitHub</a>
            </Juice>
          </nav>
          <button
            type="button"
            className="ml-auto grid size-11 place-items-center rounded-xl text-white ring-1 ring-white/15 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {menuOpen && (
          <nav id="site-menu" aria-label="Primary" className="mx-auto mt-1 flex max-w-6xl flex-col overflow-hidden px-4 pb-3 sm:px-6 md:hidden">
            <div className="overflow-hidden rounded-2xl bg-[#100e16] ring-1 ring-white/10">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={closeMenu} className="flex min-h-12 items-center border-b border-white/10 px-4 text-[16px] font-medium text-white active:bg-white/5">
                  {l.label}
                </a>
              ))}
              <a href="https://github.com/elliot-rylands/juice" className="m-3 flex min-h-12 items-center justify-center rounded-xl bg-white text-[15px] font-semibold text-black">GitHub</a>
            </div>
          </nav>
        )}
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Juice on="enter:rise" block kind="text">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[12px] font-medium text-zinc-300 ring-1 ring-white/10">
                <span className="size-1.5 rounded-full" style={{ background: G }} /> Open source · {behaviours.length} behaviours
              </span>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:mt-6 sm:text-6xl md:text-7xl">
                Add <span className="bg-clip-text text-transparent" style={{ backgroundImage: G }}>life</span> to your codebase.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
                An open-source toolkit for adding delightful interactions and behaviours to the components you already have, in React or on any website. Less boilerplate. More personality.
              </p>
              <div id="notify" className="mt-8 scroll-mt-24 space-y-5">
                <div>
                  <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-zinc-400">Use it today, on any site</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Copy text={SCRIPT} label="<script src=…/juice.min.js>" />
                    <Juice on="hover:lift hover:glow press:sink" kind="button">
                      <a href={`${base}playground.html`} className="rounded-xl px-5 py-3 text-[14px] font-semibold text-white" style={{ background: G }}>Open the playground</a>
                    </Juice>
                  </div>
                  <p className="mt-2 text-[13px] text-zinc-400">React project? <span className="font-mono text-zinc-300">{NPX}</span> works now.</p>
                </div>
                <div>
                  <p className="mb-2 text-[13px] text-zinc-400"><span className="font-mono text-zinc-200">{NPM_SOON}</span> lands on npm in January 2027. Get a nudge when it does.</p>
                  <Notify />
                </div>
              </div>
            </Juice>
          </div>
          <div className="flex justify-center md:justify-end">
            <Juice on="enter:zoom hover:holo hover:sparkle" kind="card">
              <CollectorCard />
            </Juice>
          </div>
        </section>

        <Film />

        <Section id="play" eyebrow="Interactions" title={coarse ? <>They play themselves.</> : <>Go on. Hover, tap, drag and play.</>}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {tiles.map((t, i) => <DemoTile key={t.name} tile={t} index={i} auto={coarse} />)}
          </div>
          <p className="mt-6 font-mono text-[13px] text-zinc-400">// A little interaction goes a long way. {counts.map(([c, n]) => `${n} ${c}`).join(' · ')} and more in the <a className="text-zinc-300 underline decoration-white/20 underline-offset-4" href={`${base}playground.html`}>playground</a>.</p>
        </Section>

        <Section eyebrow="Smart by default" title="It knows when to work, and when not to.">
          <div className="grid gap-3 md:grid-cols-3">
            {[
              ['Reads your component', 'Juice detects buttons, cards, text, images, icons, fields and lists, and skips what would look wrong. Holo foil on a headline? Skipped, with a reason.'],
              ['Kind to everyone', 'Hover effects switch off on touch screens. Movement switches off for people who prefer reduced motion. Only transform, opacity and filter ever animate.'],
              ['Tame to bold', 'Every behaviour is tame, lively or bold. Cap a product app at tame and let the marketing site go bold, with one prop.'],
            ].map(([h, p]) => (
              <Juice key={h} on="scroll:reveal hover:spotlight" block kind="card">
                <div className="h-full rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/10">
                  <h3 className="text-lg font-semibold text-white">{h}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-400">{p}</p>
                </div>
              </Juice>
            ))}
          </div>
        </Section>

        <Anywhere />

        <Section id="start" eyebrow="React and Next.js" title="One line in your terminal.">
          <div className="grid gap-3 md:grid-cols-3">
            <Step n="1" title="What you need">
              <ul className="space-y-1.5 text-zinc-400">
                <li>· React 18 or newer</li>
                <li>· Tailwind CSS (for the Lookbook)</li>
                <li>· Node 18 or newer</li>
                <li>· Next.js or Vite</li>
              </ul>
              <p className="mt-3 text-[13px] text-zinc-400">Motion is installed for you.</p>
            </Step>
            <Step n="2" title="Run it in your project">
              <pre tabIndex={0} aria-label="Code example" className="overflow-x-auto rounded-xl bg-black/60 p-4 font-mono text-[13px] leading-relaxed text-zinc-200 ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F53688]">{`$ ${NPX}

✓ Copied the library to src/juice
✓ Found 12 components
✓ Added the Lookbook`}</pre>
              <p className="mt-3 text-[13px] text-zinc-400">Juice lands in your repo as code you own. Nothing is overwritten. From January 2027 the short <span className="font-mono text-zinc-300">{NPM_SOON}</span> works too.</p>
            </Step>
            <Step n="3" title="Wrap and play">
              <pre tabIndex={0} aria-label="Code example" className="overflow-x-auto rounded-xl bg-black/60 p-4 font-mono text-[13px] leading-relaxed text-zinc-200 ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F53688]">{`<Juice on="hover:lift press:sink">
  <Button>Book now</Button>
</Juice>`}</pre>
              <p className="mt-3 text-[13px] text-zinc-400">Open <span className="font-mono text-zinc-300">/juice</span> in your dev server to click behaviours onto your own components.</p>
            </Step>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-[13px] text-zinc-400">
            {['list', 'check', 'update'].map((c) => `npx github:elliot-rylands/juice ${c}`).map((c) => <span key={c} className="rounded-lg bg-white/[0.04] px-3 py-1.5 ring-1 ring-white/10">{c}</span>)}
          </div>
        </Section>

        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-28">
          <Juice on="scroll:reveal hover:beam" block kind="card">
            <div className="relative overflow-hidden rounded-3xl p-6 text-center ring-1 ring-white/10 sm:p-12" style={{ background: 'radial-gradient(600px 240px at 50% 0%, rgba(245,54,136,.25), transparent 70%), #100e16' }}>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">Good code. Better feels.</h2>
              <p className="mx-auto mt-4 max-w-lg text-zinc-400">Free and open source, MIT licensed. Add a little personality to something you shipped this week.</p>
              <div className="mt-8 flex flex-col items-center gap-3">
                <Copy text={SCRIPT} label="<script src=…/juice.min.js>" />
                <p className="text-[13px] text-zinc-400">Works today. <span className="font-mono text-zinc-300">{NPM_SOON}</span> arrives on npm in January 2027.</p>
                <div className="mt-3 w-full"><Notify center /></div>
              </div>
            </div>
          </Juice>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-4 py-6 text-[13px] text-zinc-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:px-6 sm:py-8">
          <img src={`${base}juice-box.png`} alt="" className="size-7" />
          <span>Get juicy.</span>
          <span className="sm:ml-auto">Made by <a className="text-zinc-300 hover:text-white" href="https://elliotrylands.com">Elliot Rylands</a> · <a className="text-zinc-300 hover:text-white" href="https://github.com/elliot-rylands/juice">GitHub</a></span>
        </div>
      </footer>
    </div>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <Juice on="scroll:reveal" block kind="card">
      <div className="h-full rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/10">
        <span className="grid size-8 place-items-center rounded-lg font-mono text-[13px] font-semibold text-black" style={{ background: G }}>{n}</span>
        <h3 className="mb-4 mt-4 text-lg font-semibold text-white">{title}</h3>
        {children}
      </div>
    </Juice>
  )
}

function Film() {
  const reduced = useReducedMotion()
  const vid = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(!reduced)
  const toggle = () => { const v = vid.current; if (!v) return; if (v.paused) { v.play(); setPlaying(true) } else { v.pause(); setPlaying(false) } }
  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6" aria-label="Juice film">
      <Juice on="scroll:reveal" block kind="media">
        {!reduced && (
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause the film' : 'Play the film'}
            className="absolute bottom-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-black/70 text-white ring-1 ring-white/20 backdrop-blur hover:bg-black/90 sm:bottom-5 sm:right-5">
            {playing
              ? <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor"/></svg>
              : <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>}
          </button>
        )}
        <video
          ref={vid}
          src={`${base}juice-film.mp4`}
          poster={`${base}juice-film-poster.jpg`}
          autoPlay={!reduced}
          controls={!!reduced}
          muted
          loop
          playsInline
          aria-label="A grey button gets a drop of juice and comes alive, then a whole grid of components follows"
          className="aspect-video w-full rounded-2xl bg-black ring-1 ring-white/10 sm:rounded-3xl"
        />
      </Juice>
    </section>
  )
}

const CDN = SCRIPT
const platforms: { id: string; name: string; steps: ReactNode[]; code: string }[] = [
  { id: 'html', name: 'Any website', steps: ['Add the script once, before </body>.', 'Add data-juice to anything. That is it.'],
    code: `${CDN}\n\n<button data-juice="hover:lift juice:splash">Book now</button>\n<div data-juice="hover:holo hover:sparkle">…</div>` },
  { id: 'wordpress', name: 'WordPress', steps: [<>Install the <a className="text-white underline decoration-white/30 underline-offset-4" href={`${base}juice-wordpress.zip`}>Juice plugin</a> (Plugins › Add New › Upload).</>, 'Select any block, open Advanced › Additional CSS class(es), and add Juice classes.'],
    code: `juice-hover-lift juice-juice-splash\n\n/* Any behaviour works as a class: juice-{category}-{name}\n   hover:tilt  ->  juice-hover-tilt\n   path:draw   ->  juice-path-draw */` },
  { id: 'webflow', name: 'Webflow', steps: ['Site settings › Custom code › Footer code: paste the script.', 'Element settings › Custom attributes: name data-juice, value your behaviours. Publish.'],
    code: `${CDN}\n\nName:  data-juice\nValue: hover:tilt hover:spotlight` },
  { id: 'framer', name: 'Framer', steps: ['Assets › Code › New file › Override. Paste Juice.tsx from the repo.', 'Select a layer and pick withSplash, withHolo, withLiquid and more from Code Overrides.'],
    code: `import { juice } from "./Juice"\n\nexport const withSplash = juice("hover:lift juice:splash")\nexport const withMine = juice("path:trace hover:tilt")` },
  { id: 'shopify', name: 'Shopify, Squarespace, Wix', steps: ['Paste the script into your theme or site-wide footer code injection.', 'Add data-juice attributes, or juice- classes wherever the builder lets you.'],
    code: `${CDN}\n\n<a class="button juice-hover-magnetic juice-juice-fizz">Add to cart</a>` },
  { id: 'react', name: 'React and Next.js', steps: ['Run one line in your project.', 'Wrap any component. The Lookbook opens at /juice.'],
    code: `${NPX}\n\n<Juice on="hover:lift juice:splash">\n  <Button>Book now</Button>\n</Juice>` },
]

function Anywhere() {
  const [tab, setTab] = useState('html')
  const p = platforms.find((x) => x.id === tab)!
  return (
    <Section id="anywhere" eyebrow="Use it anywhere" title="One script. Any website.">
      <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Where to use Juice">
        {platforms.map((x) => (
          <button key={x.id} id={`tab-${x.id}`} type="button" role="tab" aria-selected={tab === x.id} aria-controls="anywhere-panel" tabIndex={tab === x.id ? 0 : -1}
            onClick={() => setTab(x.id)}
            onKeyDown={(e) => {
              const i = platforms.findIndex((q) => q.id === tab)
              const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? platforms.length - 1 : null
              if (n === null) return
              e.preventDefault(); const next = platforms[(n + platforms.length) % platforms.length]; setTab(next.id)
              requestAnimationFrame(() => document.getElementById(`tab-${next.id}`)?.focus())
            }}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium ring-1 transition-colors min-h-11 md:min-h-0 ${tab === x.id ? 'text-black ring-transparent' : 'text-zinc-300 ring-white/10 hover:bg-white/5'}`}
            style={tab === x.id ? { background: G } : undefined}>{x.name}</button>
        ))}
      </div>
      <div id="anywhere-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="grid gap-3 md:grid-cols-[1fr_1.3fr]">
        <div className="rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/10">
          <ol className="space-y-4">
            {p.steps.map((st, i) => (
              <li key={i} className="flex gap-3 text-zinc-300">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg font-mono text-[12px] font-semibold text-black" style={{ background: G }}>{i + 1}</span>
                <span className="pt-0.5 leading-relaxed">{st}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13px] leading-relaxed text-zinc-400">Same smart rules everywhere: it reads each element, skips what does not fit, switches hover off on touch screens and movement off for reduced motion. No build step, about 43 KB gzipped.</p>
        </div>
        <div className="relative">
          <pre tabIndex={0} aria-label="Code example" className="h-full overflow-x-auto rounded-2xl bg-black/60 p-5 font-mono text-[13px] leading-relaxed text-zinc-200 ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F53688]">{p.code}</pre>
          <div className="absolute right-3 top-3"><Copy text={p.code} label="" /></div>
        </div>
      </div>
    </Section>
  )
}
