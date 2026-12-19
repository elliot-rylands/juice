// Juice works out what it is wrapping, so it can skip behaviours that would look wrong.

export type Kind = 'button' | 'card' | 'text' | 'media' | 'icon' | 'input' | 'list' | 'block'

export const kindLabels: Record<Kind, string> = {
  button: 'Button or link',
  card: 'Card',
  text: 'Text',
  media: 'Image or video',
  icon: 'Icon',
  input: 'Form field',
  list: 'List or grid',
  block: 'Block',
}

const TEXT_TAGS = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'STRONG', 'EM', 'LABEL', 'BLOCKQUOTE', 'SMALL'])
const MEDIA_TAGS = new Set(['IMG', 'PICTURE', 'VIDEO', 'CANVAS', 'IFRAME'])

/** Look at the first element inside a Juice wrapper and decide what it is. */
export function detectKind(wrapper: HTMLElement | null): Kind {
  const el = (wrapper?.hasAttribute('data-juice-self') ? wrapper : wrapper?.firstElementChild) as HTMLElement | null
  if (!el) return 'block'
  const tag = el.tagName
  const role = el.getAttribute('role')
  const r = el.getBoundingClientRect()

  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el.querySelector('input,textarea,select') && r.height < 140)) return 'input'
  const clickable = tag === 'BUTTON' || tag === 'A' || role === 'button' || role === 'link' || role === 'switch'
  if (clickable && r.width <= 56 && r.height <= 56 && !el.textContent?.trim()) return 'icon'
  if (tag === 'BUTTON' || tag === 'A' || role === 'button' || role === 'link' || role === 'switch') return 'button'
  if (el.querySelector(':scope > button, :scope > a') && el.children.length === 1) return 'button'
  if (MEDIA_TAGS.has(tag)) return 'media'
  if (tag === 'svg' || tag === 'SVG' || (r.width <= 64 && r.height <= 64)) return 'icon'
  if (tag === 'UL' || tag === 'OL' || isRepeating(el)) return 'list'
  if (TEXT_TAGS.has(tag) && el.children.length <= 2) return 'text'
  if (r.width >= 200 && r.height >= 120) return 'card'
  if (el.querySelector('label') && el.querySelector('input')) return 'input'
  return 'block'
}

function isRepeating(el: HTMLElement) {
  const kids = [...el.children] as HTMLElement[]
  if (kids.length < 3) return false
  const sig = (k: HTMLElement) => `${k.tagName}.${k.className}`
  const first = sig(kids[0])
  return kids.filter((k) => sig(k) === first).length >= kids.length - 1
}
