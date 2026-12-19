// Juice for Framer. In Framer: Assets > Code > New file > Override, paste this in,
// then select any layer and pick an override from the right panel (Code Overrides).
import { forwardRef, useEffect, useRef, type ComponentType } from "react"

const CDN = "https://cdn.jsdelivr.net/gh/elliot-rylands/juice@main/cdn/juice.esm.js"
let lib: Promise<any> | null = null
const load = () => (lib ??= import(/* @vite-ignore */ CDN))

/** Make your own: export const withMyJuice = juice("hover:lift juice:splash") */
export function juice(on: string, options: { maxTier?: "tame" | "lively" | "bold"; force?: boolean } = {}) {
    return (Component: ComponentType<any>): ComponentType<any> =>
        forwardRef((props: any, ref) => {
            const el = useRef<HTMLElement | null>(null)
            useEffect(() => {
                let handle: { destroy: () => void } | undefined
                let cancelled = false
                load().then((J) => { if (!cancelled && el.current) handle = J.apply(el.current, on, options) })
                return () => { cancelled = true; handle?.destroy() }
            }, [])
            return <Component {...props} ref={(node: HTMLElement) => { el.current = node; if (typeof ref === "function") ref(node); else if (ref) (ref as any).current = node }} />
        })
}

// Ready-made overrides. Pick them from the Code Overrides menu.
export const withLift = juice("hover:lift press:sink")
export const withSplash = juice("hover:lift juice:splash")
export const withFizz = juice("juice:fizz press:pop")
export const withDrip = juice("juice:drip hover:lift")
export const withPour = juice("juice:pour")
export const withThunder = juice("juice:thunder press:pop")
export const withTilt = juice("hover:tilt hover:spotlight")
export const withHolo = juice("hover:holo hover:sparkle")
export const withLiquid = juice("hover:liquid")
export const withXray = juice("hover:xray")
export const withTrace = juice("path:trace")
export const withDraw = juice("path:draw")
export const withOrbit = juice("path:orbit")
export const withMagnetic = juice("hover:magnetic press:sink")
export const withExplode = juice("press:explode")
export const withBoing = juice("press:boing")
export const withRubber = juice("drag:rubber")
export const withReveal = juice("scroll:reveal")
export const withParallax = juice("scroll:parallax")
export const withJuicyText = juice("text:juicy")
export const withSplitFlap = juice("text:flap")
export const withRepel = juice("text:repel")
