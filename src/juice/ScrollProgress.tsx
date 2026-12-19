'use client'

import { motion, useScroll, useSpring } from 'motion/react'

/** A thin bar across the top of the page that fills as you scroll. */
export function ScrollProgress({ color = 'var(--juice-accent, #ff5c35)', height = 3 }: { color?: string; height?: number }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: '0 50%', position: 'fixed', top: 0, left: 0, right: 0, height, background: color, zIndex: 50 }}
    />
  )
}
