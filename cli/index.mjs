#!/usr/bin/env node
// Juice CLI
//   npx juice-dev init     copy Juice into your app, add stories and a Lookbook route
//   npx juice-dev update   refresh Juice, keeping your tokens.ts
//   npx juice-dev list     every behaviour, with its tier
//   npx juice-dev check    find animations that will feel janky
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const here = dirname(fileURLToPath(import.meta.url))
const LIB = resolve(here, '../src/juice')
const cwd = process.cwd()
const args = process.argv.slice(2)
const cmd = args[0] ?? 'help'
const flag = (f) => args.includes(f)

const c = { o: (s) => `\x1b[38;5;209m${s}\x1b[0m`, g: (s) => `\x1b[32m${s}\x1b[0m`, d: (s) => `\x1b[2m${s}\x1b[0m`, b: (s) => `\x1b[1m${s}\x1b[0m`, y: (s) => `\x1b[33m${s}\x1b[0m` }
const say = (s = '') => console.log(s)
const logo = () => say(`\n  ${c.o('●')} ${c.b('Juice')} ${c.d('add juice to the components you already have')}\n`)

function readPkg() {
  const p = join(cwd, 'package.json')
  if (!existsSync(p)) { say(c.y('  No package.json here. Run this in the root of your app.')); process.exit(1) }
  return JSON.parse(readFileSync(p, 'utf8'))
}

function detect() {
  const pkg = readPkg()
  const deps = { ...pkg.dependencies, ...pkg.devDependencies }
  const framework = deps.next ? 'next' : deps.vite ? 'vite' : 'react'
  const srcDir = existsSync(join(cwd, 'src')) ? 'src' : framework === 'next' && existsSync(join(cwd, 'app')) ? '.' : 'src'
  const appDir = ['src/app', 'app'].find((d) => existsSync(join(cwd, d)))
  const pm = existsSync(join(cwd, 'pnpm-lock.yaml')) ? 'pnpm' : existsSync(join(cwd, 'yarn.lock')) ? 'yarn' : existsSync(join(cwd, 'bun.lockb')) || existsSync(join(cwd, 'bun.lock')) ? 'bun' : 'npm'
  return { pkg, deps, framework, srcDir, appDir, pm, tailwind: !!(deps.tailwindcss || deps['@tailwindcss/vite'] || deps['@tailwindcss/postcss']), motion: !!(deps.motion || deps['framer-motion']), react: !!deps.react }
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const f of readdirSync(dir)) {
    if (f === 'node_modules' || f.startsWith('.') || f === 'juice') continue
    const p = join(dir, f)
    const s = statSync(p)
    if (s.isDirectory()) walk(p, out)
    else if (/\.(tsx|jsx)$/.test(f) && !/\.(test|spec|stories)\./.test(f)) out.push(p)
  }
  return out
}

/** Find PascalCase components exported from the app's component folders. */
function findComponents(root) {
  const dirs = ['components', 'ui', 'src/components', 'src/ui', 'app/components', 'src/app/components'].map((d) => join(cwd, d))
  const files = [...new Set(dirs.flatMap((d) => walk(d)))]
  const found = []
  for (const file of files) {
    const src = readFileSync(file, 'utf8')
    const names = new Set()
    for (const m of src.matchAll(/export\s+(?:default\s+)?(?:function|const)\s+([A-Z][A-Za-z0-9]*)/g)) names.add(m[1])
    for (const m of src.matchAll(/export\s*\{([^}]+)\}/g)) for (const n of m[1].split(',')) { const k = n.trim().split(/\s+as\s+/).pop(); if (/^[A-Z]/.test(k)) names.add(k) }
    for (const name of names) found.push({ name, file })
    if (found.length > 60) break
  }
  return found
}

function storiesFile(found, storiesPath) {
  const byFile = new Map()
  for (const f of found) byFile.set(f.file, [...(byFile.get(f.file) ?? []), f.name])
  const imports = [...byFile.entries()].map(([file, names]) => {
    let rel = relative(dirname(storiesPath), file).replace(/\\/g, '/').replace(/\.(tsx|jsx)$/, '')
    if (!rel.startsWith('.')) rel = './' + rel
    return `import { ${names.join(', ')} } from '${rel}'`
  })
  const guess = (n) => (/Button|Link|Badge|Tag|Chip/.test(n) ? `<${n}>${n.replace(/([a-z])([A-Z])/g, '$1 $2')}</${n}>` : `<${n} />`)
  const block = (n) => /Card|Section|Hero|Panel|Modal|Dialog/.test(n)
  const rows = found.map((f) => `  { group: '${/Button|Link|Toggle|Switch|Input|Select|Checkbox/.test(f.name) ? 'Actions and forms' : 'Components'}', name: '${f.name}', render: () => ${guess(f.name)}, code: '${guess(f.name)}'${block(f.name) ? ', block: true' : ''} },`)
  return `// Juice stories: the components you want to play with in the Lookbook.
// Juice found these in your codebase. Give them real props so they look like they do in your app.
import type { Story } from './juice/lookbook/Lookbook'
${imports.join('\n')}

export const stories: Story[] = [
${rows.join('\n') || "  // { name: 'Button', render: () => <Button>Book now</Button>, code: '<Button>Book now</Button>' },"}
]
`
}

function init() {
  logo()
  const d = detect()
  if (!d.react) { say(c.y('  Juice needs React. This app does not have it in package.json.')); process.exit(1) }
  say(`  ${c.d('Framework')}  ${d.framework}   ${c.d('Tailwind')}  ${d.tailwind ? 'yes' : c.y('not found (the Lookbook uses it)')}   ${c.d('Package manager')}  ${d.pm}`)

  const srcRoot = join(cwd, d.srcDir)
  const target = join(srcRoot, 'juice')
  if (existsSync(target) && !flag('--force')) say(c.y(`  ${relative(cwd, target)} already exists. Use "juice update" to refresh it.`))
  else {
    mkdirSync(target, { recursive: true })
    cpSync(LIB, target, { recursive: true })
    say(`  ${c.g('✓')} Copied the library to ${relative(cwd, target)}`)
  }

  const storiesPath = join(srcRoot, 'juice.stories.tsx')
  if (!existsSync(storiesPath)) {
    const found = findComponents(cwd)
    writeFileSync(storiesPath, storiesFile(found, storiesPath))
    say(`  ${c.g('✓')} Found ${found.length} component${found.length === 1 ? '' : 's'} and wrote ${relative(cwd, storiesPath)}`)
  }

  let open = ''
  if (d.framework === 'next' && d.appDir) {
    const page = join(cwd, d.appDir, 'juice', 'page.tsx')
    if (!existsSync(page)) {
      mkdirSync(dirname(page), { recursive: true })
      const rel = (p) => { let r = relative(dirname(page), p).replace(/\\/g, '/'); return r.startsWith('.') ? r : './' + r }
      writeFileSync(page, `'use client'
import { Lookbook } from '${rel(join(target, 'lookbook/Lookbook'))}'
import { stories } from '${rel(storiesPath).replace(/\.tsx$/, '')}'

// The Juice Lookbook. Works locally and in any environment you deploy, like staging.
// Remove this route, or guard it, if you do not want it in production.
export default function JuicePage() {
  return <Lookbook stories={stories} env={process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV} />
}
`)
      say(`  ${c.g('✓')} Added the Lookbook route at ${relative(cwd, page)}`)
    }
    open = '/juice'
  } else {
    const html = join(cwd, 'juice.html')
    const entry = join(target, 'lookbook', 'entry.tsx')
    if (!existsSync(html)) {
      writeFileSync(entry, `import { createRoot } from 'react-dom/client'
import { Lookbook } from './Lookbook'
import { stories } from '../../juice.stories'
import '../../index.css'

createRoot(document.getElementById('juice')!).render(<Lookbook stories={stories} env={import.meta.env.MODE} />)
`)
      writeFileSync(html, `<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Juice Lookbook</title></head>
  <body><div id="juice"></div><script type="module" src="/${relative(cwd, entry).replace(/\\/g, '/')}"></script></body>
</html>
`)
      say(`  ${c.g('✓')} Added the Lookbook page at juice.html`)
      if (!existsSync(join(srcRoot, 'index.css'))) say(c.y(`  Point the CSS import in ${relative(cwd, entry)} at your global stylesheet.`))
    }
    open = '/juice.html'
  }

  if (!d.motion && !flag('--no-install')) {
    const install = { npm: 'npm install motion', pnpm: 'pnpm add motion', yarn: 'yarn add motion', bun: 'bun add motion' }[d.pm]
    say(`  ${c.d('Installing Motion…')}`)
    try { execSync(install, { stdio: 'ignore', cwd }); say(`  ${c.g('✓')} Installed motion`) } catch { say(c.y(`  Could not install. Run: ${install}`)) }
  }

  say(`
  ${c.b('Done.')} Start your dev server and open ${c.o(open)} to try behaviours on your own components.

  ${c.d('In your code')}
    import { Juice } from '${d.srcDir === 'src' ? '@/juice' : './juice'}'
    <Juice on="hover:lift press:sink"><Button>Book now</Button></Juice>

  ${c.d('Tune the feel for your brand in')} ${relative(cwd, join(target, 'tokens.ts'))}
`)
}

function update() {
  logo()
  const d = detect()
  const target = join(cwd, d.srcDir, 'juice')
  if (!existsSync(target)) { say(c.y('  Juice is not installed here yet. Run "juice init" first.')); process.exit(1) }
  const tokens = existsSync(join(target, 'tokens.ts')) ? readFileSync(join(target, 'tokens.ts'), 'utf8') : null
  cpSync(LIB, target, { recursive: true })
  if (tokens) writeFileSync(join(target, 'tokens.ts'), tokens)
  say(`  ${c.g('✓')} Updated ${relative(cwd, target)} and kept your tokens.ts`)
}

function list() {
  logo()
  const src = readFileSync(join(LIB, 'behaviours.ts'), 'utf8')
  const rows = [...src.matchAll(/id: '([a-z]+:[a-z-]+)', category: '[a-z]+', label: '([^']+)', tier: '([a-z]+)'/g)]
  let last = ''
  for (const [, id, label, tier] of rows) {
    const cat = id.split(':')[0]
    if (cat !== last) { say(`\n  ${c.b(cat.toUpperCase())}`); last = cat }
    const dot = tier === 'tame' ? c.g('●') : tier === 'lively' ? c.y('●') : c.o('●')
    say(`  ${dot} ${id.padEnd(18)} ${c.d(label)}`)
  }
  say(`\n  ${rows.length} behaviours.  ${c.g('●')} tame  ${c.y('●')} lively  ${c.o('●')} bold\n`)
}

/** Look for animations that make the browser redo layout every frame. */
function check() {
  logo()
  const files = walk(join(cwd, existsSync(join(cwd, 'src')) ? 'src' : '.'))
  const rules = [
    [/transition-all\b/, 'transition-all animates every property, including layout. Name the properties instead, like transition-transform.'],
    [/transition-\[(?:width|height|top|left|right|bottom|margin|padding)/, 'Transitions on size or position cause layout work each frame. Use transform instead.'],
    [/animate=\{\{[^}]*\b(width|height|top|left|right|bottom|margin|padding)\s*:/, 'Motion is animating a layout property. Use x, y or scale, or the layout prop.'],
    [/setInterval\([^)]*(?:style|scroll)/, 'Animating with setInterval can stutter. Prefer Motion or requestAnimationFrame.'],
  ]
  let n = 0
  for (const f of files) {
    const lines = readFileSync(f, 'utf8').split('\n')
    lines.forEach((line, i) => {
      for (const [re, msg] of rules) if (re.test(line)) { n++; say(`  ${c.y('!')} ${relative(cwd, f)}:${i + 1}  ${msg}`) }
    })
  }
  say(n ? `\n  ${n} thing${n === 1 ? '' : 's'} worth a look.\n` : `  ${c.g('✓')} No janky animation patterns found in ${files.length} files.\n`)
}

const help = () => {
  logo()
  say(`  ${c.b('init')}     Copy Juice into your app, find your components, add the Lookbook
  ${c.b('update')}   Refresh Juice and keep your tokens
  ${c.b('list')}     Every behaviour and its tier
  ${c.b('check')}    Find animations that will feel janky

  ${c.d('npx juice-dev init')}
`)
}

;({ init, update, list, check }[cmd] ?? help)()
