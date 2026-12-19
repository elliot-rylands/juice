// Demo components in the style of a typical Tailwind design system.
// In your own app, the Lookbook shows YOUR components instead.
import type { ReactNode } from 'react'

export function Button({ children, variant = 'primary' }: { children: ReactNode; variant?: 'primary' | 'secondary' }) {
  const styles =
    variant === 'primary'
      ? 'bg-fuchsia-600 text-white shadow-xs ring-1 ring-inset ring-fuchsia-700/20 hover:bg-fuchsia-700'
      : 'bg-white text-zinc-700 shadow-xs ring-1 ring-inset ring-zinc-300 hover:bg-zinc-50'
  return <button className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${styles}`}>{children}</button>
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-fuchsia-50 px-2.5 py-1 text-xs font-medium text-fuchsia-700 ring-1 ring-inset ring-fuchsia-200">
      <span className="size-1.5 rounded-full bg-fuchsia-500" />
      {children}
    </span>
  )
}

export function Toggle({ on = true, label }: { on?: boolean; label: string }) {
  return (
    <label role="switch" aria-checked={on} className="inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-xs ring-1 ring-zinc-200">
      <span className={`relative h-6 w-11 rounded-full ${on ? 'bg-fuchsia-600' : 'bg-zinc-200'}`}>
        <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow ${on ? 'left-[22px]' : 'left-0.5'}`} />
      </span>
      <span className="text-sm font-medium text-zinc-700">{label}</span>
    </label>
  )
}

export function FeatureCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
      <div className="mb-5 grid size-12 place-items-center rounded-xl bg-fuchsia-50 ring-8 ring-fuchsia-50/50">
        <svg viewBox="0 0 24 24" className="size-6 stroke-fuchsia-600" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-zinc-900">Instant previews</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600">Every pull request gets its own link, so design review happens on the real thing.</p>
      <a className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-fuchsia-700">Learn more →</a>
    </div>
  )
}

export function PricingCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-zinc-200">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-zinc-900">Team</p>
        <Badge>Popular</Badge>
      </div>
      <p className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900">$24<span className="text-base font-medium text-zinc-500"> / month</span></p>
      <ul className="mt-5 space-y-2 text-sm text-zinc-600">
        {['Unlimited projects', 'Shared libraries', 'Priority support'].map((f) => (
          <li key={f} className="flex items-center gap-2"><span className="text-fuchsia-600">✓</span>{f}</li>
        ))}
      </ul>
      <div className="mt-6"><Button>Get started</Button></div>
    </div>
  )
}

export function Toast() {
  return (
    <div className="flex w-[340px] items-start gap-3 rounded-xl bg-white p-4 shadow-lg ring-1 ring-zinc-200">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">✓</span>
      <div>
        <p className="text-sm font-semibold text-zinc-900">Changes saved</p>
        <p className="mt-0.5 text-sm text-zinc-600">Your booking page is live. Swipe to dismiss.</p>
      </div>
    </div>
  )
}

export function AvatarGroup() {
  const people = ['#f97316', '#8b5cf6', '#06b6d4', '#22c55e']
  return (
    <div className="flex -space-x-2">
      {people.map((c, i) => (
        <span key={c} className="grid size-10 place-items-center rounded-full text-sm font-semibold text-white ring-2 ring-white" style={{ background: c }}>
          {'ERJL'[i]}
        </span>
      ))}
      <span className="grid size-10 place-items-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-600 ring-2 ring-white">+5</span>
    </div>
  )
}

export function Input() {
  return (
    <div className="w-[300px]">
      <label className="mb-1.5 block text-sm font-medium text-zinc-700">Email</label>
      <input placeholder="you@company.com" className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm shadow-xs ring-1 ring-inset ring-zinc-300 outline-none focus:ring-2 focus:ring-fuchsia-500" />
    </div>
  )
}

export function Headline() {
  return <h2 className="max-w-xl text-center text-5xl font-semibold tracking-tight text-zinc-900">Make it feel alive.</h2>
}

export function TextLink() {
  return <a className="cursor-pointer text-base font-semibold text-fuchsia-700">Read the docs</a>
}

export function Stat() {
  return (
    <div className="w-[280px] rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
      <p className="text-sm font-medium text-zinc-500">Bookings this month</p>
      <p className="mt-2 text-4xl font-semibold tracking-tight text-zinc-900">12,480</p>
      <p className="mt-2 text-sm font-medium text-emerald-600">↑ 24% vs last month</p>
    </div>
  )
}

export function IconButton() {
  return (
    <button aria-label="Settings" className="grid size-11 place-items-center rounded-full bg-white shadow-xs ring-1 ring-zinc-200">
      <svg viewBox="0 0 24 24" className="size-5 stroke-zinc-700" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
      </svg>
    </button>
  )
}

const landscape =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#fbcfe8'/><stop offset='1' stop-color='#fde68a'/></linearGradient></defs><rect width='640' height='400' fill='url(#s)'/><circle cx='470' cy='150' r='54' fill='#fff7ed'/><path d='M0 300 L120 190 L210 260 L330 140 L460 270 L540 210 L640 280 V400 H0Z' fill='#7c3aed' opacity='.75'/><path d='M0 340 L150 260 L280 320 L420 240 L640 330 V400 H0Z' fill='#4c1d95'/></svg>`)

export function Photo() {
  return <img src={landscape} alt="Mountains at sunset" className="w-[420px] rounded-2xl shadow-lg" />
}

export function CollectorCard() {
  return (
    <div className="relative h-[340px] w-[240px] overflow-hidden rounded-[18px] bg-gradient-to-br from-fuchsia-600 via-fuchsia-500 to-orange-400 p-3 shadow-xl">
      <div className="flex h-full flex-col rounded-xl bg-zinc-950/85 p-4 text-white">
        <div className="flex items-center justify-between text-xs font-semibold"><span>JUICE BOX</span><span>★ 120</span></div>
        <div className="mt-3 grid flex-1 place-items-center rounded-lg bg-gradient-to-br from-orange-300 to-pink-500 text-6xl">🍊</div>
        <p className="mt-3 text-lg font-bold">Citrus Burst</p>
        <p className="text-xs text-zinc-300">Rare holo · 001/100</p>
      </div>
    </div>
  )
}

export function FeatureGrid() {
  const items = ['Bookings', 'Payments', 'Reminders', 'Reports']
  return (
    <div className="grid w-[460px] grid-cols-2 gap-3">
      {items.map((t) => (
        <div key={t} className="rounded-xl bg-white p-4 shadow-xs ring-1 ring-zinc-200">
          <div className="mb-3 size-8 rounded-lg bg-fuchsia-100" />
          <p className="text-sm font-semibold text-zinc-900">{t}</p>
          <p className="text-xs text-zinc-500">Set up in minutes</p>
        </div>
      ))}
    </div>
  )
}

export function Bolt() {
  return (
    <svg viewBox="0 0 24 24" className="size-20" fill="none" stroke="#FFD43B" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" fill="rgb(255 212 59 / .15)" />
    </svg>
  )
}

export function Progress() {
  return (
    <div className="w-[340px]">
      <div className="mb-2 flex justify-between text-sm font-medium text-zinc-300"><span>Uploading</span><span>68%</span></div>
      <div className="h-4 overflow-hidden rounded-full bg-white/10"><div className="relative h-full w-[68%] overflow-hidden rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-fuchsia-500" /></div>
    </div>
  )
}
