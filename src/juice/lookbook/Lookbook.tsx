'use client'

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { Juice, judge, resolveBehaviours, useTouch, type Skipped } from '../Juice'
import { behaviourMap, behaviours, categories, suggestions, tiers, type Tier } from '../behaviours'
import { kindLabels, type Kind } from '../detect'
import { ScrollProgress } from '../ScrollProgress'

export type Story = {
  /** Shown in the sidebar, e.g. "Button / Primary". */
  name: string
  /** Optional group heading in the sidebar. */
  group?: string
  /** Render the component exactly as your app uses it. */
  render: () => ReactNode
  /** The JSX to show in the copy-paste snippet. Defaults to <Name />. */
  code?: string
  /** Cards and sections usually want block layout. */
  block?: boolean
}

export type LookbookProps = {
  stories: Story[]
  /** Label for where this is running, e.g. "local" or "staging". */
  env?: string
  title?: string
  /** Your logo for the top bar. */
  logo?: ReactNode
}

const ACCENT = 'var(--juice-accent,#F53688)'
const GRADIENT = 'linear-gradient(135deg,#FFD43B,#FF923D 30%,#F53688 65%,#D525D9)'
const tierDot: Record<Tier, string> = { tame: 'bg-emerald-400', lively: 'bg-amber-400', bold: 'bg-fuchsia-500' }

const readHash = () => {
  const p = new URLSearchParams(window.location.hash.slice(1))
  return { story: p.get('c') ?? '', on: p.get('on') ?? '', tier: (p.get('tier') as Tier) ?? 'bold' }
}

export function Lookbook({ stories, env = 'local', title = 'Lookbook', logo }: LookbookProps) {
  const initial = typeof window !== 'undefined' ? readHash() : { story: '', on: '', tier: 'bold' as Tier }
  const [active, setActive] = useState(Math.max(0, stories.findIndex((s) => s.name === initial.story)))
  const [picked, setPicked] = useState<string[]>(initial.on ? resolveBehaviours(initial.on) : ['hover:lift', 'press:sink'])
  const [maxTier, setMaxTier] = useState<Tier>(tiers.some((t) => t.id === initial.tier) ? initial.tier : 'bold')
  const [force, setForce] = useState(false)
  const [replay, setReplay] = useState(0)
  const [copied, setCopied] = useState(false)
  const [menu, setMenu] = useState(false)
  const [skipped, setSkipped] = useState<Skipped[]>([])
  const [lang, setLang] = useState<'react' | 'html'>('react')
  const [kind, setKind] = useState<Kind | null>(null)
  const [pane, setPane] = useState<'stage' | 'components' | 'behaviours'>('stage')
  const reduced = !!useReducedMotion()
  const touch = useTouch()

  const story = stories[active]
  const on = picked.join(' ')
  const usesScroll = picked.some((id) => id.startsWith('scroll:') || id === 'text:count')

  useEffect(() => {
    const p = new URLSearchParams({ c: story?.name ?? '', on, tier: maxTier })
    history.replaceState(null, '', `#${p.toString()}`)
  }, [story, on, maxTier])

  const toggle = (id: string) => {
    setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : resolveBehaviours([...cur, id].join(' '))))
    setReplay((r) => r + 1)
  }

  const choose = (i: number) => { setActive(i); setKind(null); setReplay((r) => r + 1); setPane('stage') }

  const snippet = useMemo(() => {
    const inner = story?.code ?? `<${(story?.name ?? 'Component').split(/[\s/]+/)[0]} />`
    if (!on) return inner
    const attrs = [`on="${on}"`, story?.block && 'block', maxTier !== 'bold' && `maxTier="${maxTier}"`, force && 'force'].filter(Boolean).join(' ')
    return `<Juice ${attrs}>\n${inner.split('\n').map((l) => '  ' + l).join('\n')}\n</Juice>`
  }, [story, on, maxTier, force])

  const html = `<!-- Any website: add the script once -->\n<script src="https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.min.js" defer></script>\n\n<div data-juice="${on}"${maxTier !== 'bold' ? ` data-juice-tier="${maxTier}"` : ''}${force ? ' data-juice-force' : ''}>…</div>\n\n<!-- Or as classes (WordPress, site builders) -->\n<div class="${picked.map((id) => 'juice-' + id.replace(':', '-')).join(' ')}">…</div>`
  const copy = async () => {
    await navigator.clipboard.writeText(lang === 'react' ? `import { Juice } from '@/juice'\n\n${snippet}` : html)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  const groups = useMemo(() => {
    const m = new Map<string, { s: Story; i: number }[]>()
    stories.forEach((s, i) => m.set(s.group ?? 'Components', [...(m.get(s.group ?? 'Components') ?? []), { s, i }]))
    return [...m.entries()]
  }, [stories])

  const env2 = { kind, reduced, touch, maxTier, force }
  const suggested = kind ? suggestions[kind].filter((id) => behaviourMap[id] && !judge(behaviourMap[id], env2)) : []

  return (
    <div className="min-h-screen bg-[#000000] font-sans text-[14px] text-zinc-50 antialiased">
      {usesScroll && <ScrollProgress />}
      <header className="sticky top-0 z-30 h-14 border-b border-white/10 bg-[#000000]/90 backdrop-blur">
        <h1 className="sr-only">{title}: try Juice behaviours on real components</h1>
        <div className="flex h-14 items-center gap-2 px-3 sm:gap-3 sm:px-5">
          {logo ?? (<><span className="grid size-7 place-items-center rounded-lg text-[13px] font-bold text-white" style={{ background: GRADIENT }}>J</span><span className="font-semibold">Juice</span></>)}
          <span className="hidden text-zinc-400 sm:inline">/</span>
          <span className="hidden truncate text-zinc-400 sm:inline">{title}</span>
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-zinc-400">{env}</span>
          <span className="hidden text-[12px] text-zinc-400 xl:inline">{behaviours.length} behaviours</span>
          <div className="ml-auto hidden items-center gap-2 lg:flex">
            <TierSwitch maxTier={maxTier} onPick={(id) => { setMaxTier(id); setReplay((r) => r + 1) }} />
            <ForceToggle force={force} onChange={(checked) => { setForce(checked); setReplay((r) => r + 1) }} />
            <button type="button" onClick={() => setReplay((r) => r + 1)} className="rounded-lg border border-white/10 px-3 py-1.5 font-medium text-zinc-300 hover:bg-white/5">Replay</button>
            <button type="button" onClick={() => { setPicked([]); setReplay((r) => r + 1) }} className="rounded-lg border border-white/10 px-3 py-1.5 font-medium text-zinc-300 hover:bg-white/5">Clear</button>
          </div>
          <button
            type="button"
            className="ml-auto min-h-11 rounded-lg border border-white/15 px-3 text-[13px] font-semibold text-white lg:hidden"
            aria-expanded={menu}
            aria-controls="lookbook-menu"
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? 'Close' : 'Menu'}
          </button>
        </div>
        {menu && (
          <>
            <button type="button" className="fixed inset-0 top-14 z-30 bg-black/60 lg:hidden" aria-label="Close menu" onClick={() => setMenu(false)} />
            <div id="lookbook-menu" role="region" aria-label="Lookbook menu" className="absolute inset-x-0 top-14 z-40 space-y-3 border-b border-white/10 bg-[#000000] px-3 py-3 shadow-2xl lg:hidden">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Boldest allowed</p>
                <TierSwitch maxTier={maxTier} stacked onPick={(id) => { setMaxTier(id); setReplay((r) => r + 1) }} />
              </div>
              <ForceToggle force={force} roomy onChange={(checked) => { setForce(checked); setReplay((r) => r + 1) }} />
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => { setReplay((r) => r + 1); setMenu(false) }} className="min-h-11 rounded-xl border border-white/10 font-medium text-white active:bg-white/5">Replay</button>
                <button type="button" onClick={() => { setPicked([]); setReplay((r) => r + 1); setMenu(false) }} className="min-h-11 rounded-xl border border-white/10 font-medium text-white active:bg-white/5">Clear</button>
              </div>
            </div>
          </>
        )}
      </header>

      <nav aria-label="Panels" className="sticky top-14 z-20 border-b border-white/10 bg-[#000000] lg:hidden"><div role="tablist" className="flex">
        {(['components', 'stage', 'behaviours'] as const).map((p) => (
          <button key={p} role="tab" aria-selected={pane === p} onClick={() => setPane(p)}
            className={`min-h-11 flex-1 py-2.5 text-[13px] font-medium capitalize ${pane === p ? 'text-white' : 'text-zinc-400'}`}
            style={pane === p ? { boxShadow: `inset 0 -2px 0 ${ACCENT}` } : undefined}>{p}</button>
        ))}
      </div></nav>

      <div className="lg:grid lg:grid-cols-[210px_1fr_360px]">
        <nav className={`${pane === 'components' ? 'block' : 'hidden'} border-r border-white/10 p-3 lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-56px)] lg:overflow-y-auto`}>
          {groups.map(([g, items]) => (
            <div key={g} className="mb-4">
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">{g}</p>
              {items.map(({ s, i }) => (
                <button key={s.name} type="button" onClick={() => choose(i)}
                  className={`flex min-h-11 w-full items-center rounded-lg px-2 text-left lg:min-h-0 lg:py-1.5 ${i === active ? 'bg-white/10 font-medium text-zinc-50' : 'text-zinc-400 hover:bg-white/5'}`}>
                  {s.name}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <main className={`${pane === 'stage' ? 'block' : 'hidden'} relative min-h-[60vh] bg-[#100e16] [background-image:radial-gradient(#2a2733_1px,transparent_1px)] [background-size:16px_16px] lg:block lg:min-h-[calc(100vh-56px)]`}>
          <div className="sticky top-24 z-10 flex flex-wrap items-center gap-2 px-3 py-3 text-[12px] sm:px-5 lg:top-14">
            <span className="rounded-full bg-[#15131c] px-2.5 py-1 font-medium text-zinc-300 shadow-xs ring-1 ring-white/10">
              Detected: <span className="text-zinc-50">{kind ? kindLabels[kind] : 'looking…'}</span>
            </span>
            {skipped.map((s) => (
              <span key={s.id} className="rounded-full bg-amber-400/10 px-2.5 py-1 font-medium text-amber-300 ring-1 ring-amber-400/30">
                Skipped {behaviourMap[s.id]?.label}: {s.reason}
              </span>
            ))}
          </div>
          {usesScroll && <div className="flex h-[40vh] items-end justify-center pb-6 text-zinc-400 sm:h-[65vh]">Scroll down to see it ↓</div>}
          <div className={`flex items-center justify-center p-4 sm:p-10 ${usesScroll ? 'min-h-[50vh]' : 'min-h-[50vh] lg:min-h-[calc(100vh-112px)]'}`}>
            {story && (
              <div className={story.block ? 'w-full max-w-md' : ''}>
                <Juice key={`${active}-${replay}-${on}-${maxTier}-${force}`} on={on} block={story.block} maxTier={maxTier} force={force}
                  onResolve={(r) => { setKind(r.kind); setSkipped(r.skipped) }}>
                  {story.render()}
                </Juice>
              </div>
            )}
          </div>
          {usesScroll && <div className="h-[60vh] sm:h-[90vh]" />}
        </main>

        <aside className={`${pane === 'behaviours' ? 'block' : 'hidden'} border-l border-white/10 p-4 lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-56px)] lg:overflow-y-auto`}>
          {suggested.length > 0 && (
            <section className="mb-5 rounded-xl bg-[#100e16] p-3 ring-1 ring-white/10">
              <h2 className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-zinc-200">Suggested for {kind && kindLabels[kind].toLowerCase()}</h2>
              <div className="flex flex-wrap gap-1.5">
                {suggested.map((id) => <Chip key={id} id={id} on={picked.includes(id)} fit onClick={() => toggle(id)} />)}
              </div>
            </section>
          )}
          {categories.map((c) => (
            <section key={c.id} className="mb-4">
              <div className="mb-1.5 flex items-baseline justify-between">
                <h2 className="text-[12px] font-semibold uppercase tracking-wider text-zinc-200">{c.label}</h2>
                <span className="text-[11px] text-zinc-400">{c.hint}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {behaviours.filter((b) => b.category === c.id).map((b) => (
                  <Chip key={b.id} id={b.id} on={picked.includes(b.id)} fit={!judge(b, env2)} why={judge(b, env2)} onClick={() => toggle(b.id)} />
                ))}
              </div>
            </section>
          ))}

          <div className="mt-6">
            <div className="mb-1.5 flex items-center justify-between">
              <div className="flex items-center gap-1">
                {(['react', 'html'] as const).map((l) => (
                  <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`min-h-7 rounded-md px-2 py-1 text-[12px] font-semibold ${lang === l ? 'bg-white text-black' : 'text-zinc-400 hover:bg-white/5'}`}>{l === 'react' ? 'React' : 'HTML / any site'}</button>
                ))}
              </div>
              <button type="button" onClick={copy} aria-label="Copy code" className="min-h-7 rounded-md px-2 py-1 text-[12px] font-medium hover:bg-white/5" style={{ color: ACCENT }}><span aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span><span className="sr-only" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span></button>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-black/60 p-3 ring-1 ring-white/10 font-mono text-[12px] leading-relaxed text-zinc-100">{lang === 'react' ? snippet : html}</pre>
            <p className="mt-2 text-[12px] leading-relaxed text-zinc-400">
              Juice skips what does not fit this element, hover effects on touch screens, and movement for people who prefer reduced motion.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

function TierSwitch({ maxTier, onPick, stacked }: { maxTier: Tier; onPick: (id: Tier) => void; stacked?: boolean }) {
  return (
    <div className={stacked ? 'grid grid-cols-3 gap-1' : 'flex rounded-lg border border-white/10 p-0.5'} role="radiogroup" aria-label="Boldest allowed">
      {tiers.map((t) => (
        <button key={t.id} type="button" role="radio" aria-checked={maxTier === t.id} title={t.hint} onClick={() => onPick(t.id)}
          className={`flex items-center justify-center gap-1.5 rounded-md font-medium ${stacked ? 'min-h-11 text-[14px] ring-1 ring-white/10' : 'px-2.5 py-1 text-[12px]'} ${maxTier === t.id ? 'bg-white text-black ring-transparent' : 'text-zinc-300 hover:bg-white/5'}`}>
          <span className={`size-1.5 rounded-full ${tierDot[t.id]}`} />{t.label}
        </button>
      ))}
    </div>
  )
}

function ForceToggle({ force, onChange, roomy }: { force: boolean; onChange: (checked: boolean) => void; roomy?: boolean }) {
  return (
    <label className={roomy ? 'flex min-h-11 items-center gap-3 rounded-xl border border-white/10 px-3 text-[14px] text-zinc-100' : 'flex items-center gap-1.5 text-[12px] text-zinc-400'} title="Run everything, even what does not fit">
      <input type="checkbox" className={roomy ? 'size-5 shrink-0' : 'size-4 shrink-0'} checked={force} onChange={(e) => onChange(e.target.checked)} />
      <span>
        Force
        {roomy && <span className="mt-0.5 block text-[12px] font-normal text-zinc-400">Run everything, even what does not fit</span>}
      </span>
    </label>
  )
}

function Chip({ id, on, fit, why, onClick }: { id: string; on: boolean; fit: boolean; why?: string | null; onClick: () => void }) {
  const b = behaviourMap[id]
  return (
    <button
      title={`${b.description}${why ? `\nNot here: ${why}` : ''}`}
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors ${
        on
          ? fit ? 'border-transparent text-white' : 'border-amber-400/40 bg-amber-400/10 text-amber-300'
          : fit ? 'border-white/10 bg-[#15131c] text-zinc-300 hover:border-white/25' : 'border-dashed border-white/10 bg-transparent text-zinc-400'
      }`}
      style={on && fit ? { background: GRADIENT } : undefined}
    >
      <span className={`size-1.5 rounded-full ${tierDot[b.tier]}`} />
      {b.label}
    </button>
  )
}
