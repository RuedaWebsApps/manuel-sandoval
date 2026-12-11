import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

const ITEMS = [
  'DON MANUEL SANDOVAL',
  'AUSTIN, TEXAS',
  'COMEDIA Y VIDA REAL',
  'CONSTRUCTOR DE OFICIO',
  'LOS GUARDIANES DE TEXAS',
  'NEGOCIOS LOCALES',
]

export default function KineticRibbon() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const rawX = useTransform(scrollYProgress, [0, 1], ['4%', '-22%'])
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 28, mass: 0.4 })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden border-y border-[#16358A]/10 bg-gradient-to-r from-[#F4F7FE] via-[#FFFFFF] to-[#FBF5E6] py-5"
    >
      <motion.div
        style={{ x: smoothX }}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="font-display text-xl font-semibold tracking-[-0.01em] text-[#16358A] sm:text-2xl">
              {item}
            </span>
            <span className="h-2 w-2 rotate-45 bg-[#C99A26]" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}
