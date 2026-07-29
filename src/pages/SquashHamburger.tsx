import { motion } from 'motion/react'

interface SquashHamburgerProps {
  isOpen: boolean
  isMobile?: boolean
}

export default function SquashHamburger({ isOpen, isMobile = false }: SquashHamburgerProps) {
  const cw = isMobile ? 15 : 18
  const ch = isMobile ? 10 : 12
  const bh = isMobile ? 1.2 : 1.5
  const gap = (ch - bh * 3) / 2

  const spring = { stiffness: 300, damping: 20 }

  return (
    <div
      style={{ width: cw, height: ch, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <motion.span
        style={{ display: 'block', height: bh, borderRadius: 2, backgroundColor: '#fff', transformOrigin: 'center' }}
        animate={isOpen ? { rotate: 45, y: gap + bh, x: 0 } : { rotate: 0, y: 0, x: 0 }}
        transition={spring}
      />
      <motion.span
        style={{ display: 'block', height: bh, borderRadius: 2, backgroundColor: '#fff', transformOrigin: 'center' }}
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={spring}
      />
      <motion.span
        style={{ display: 'block', height: bh, borderRadius: 2, backgroundColor: '#fff', transformOrigin: 'center' }}
        animate={isOpen ? { rotate: -45, y: -(gap + bh), x: 0 } : { rotate: 0, y: 0, x: 0 }}
        transition={spring}
      />
    </div>
  )
}
