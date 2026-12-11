import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Check } from '@phosphor-icons/react'
import { STORY_CHAPTERS } from '../data/platformData'

function ParallaxChapterCard({ chapter }) {
  const cardRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })

  // Internal window parallax + subtle physical scale settle
  const imageY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const cardScale = useTransform(scrollYProgress, [0, 0.28, 0.85, 1], [0.95, 1, 1, 0.98])
  const cardOpacity = useTransform(scrollYProgress, [0, 0.2, 0.88, 1], [0.45, 1, 1, 0.75])

  return (
    <motion.article
      ref={cardRef}
      style={{ scale: cardScale, opacity: cardOpacity }}
      className="bezel-shell will-change-transform"
    >
      <div className="bezel-core overflow-hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF2FA]">
          <motion.img
            src={chapter.image}
            alt={chapter.imageAlt}
            style={{ y: imageY, scale: 1.16 }}
            className="h-full w-full object-cover will-change-transform"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1526]/65 via-[#0D1526]/15 to-transparent px-6 pt-14 pb-5">
            <p className="text-xs font-medium tracking-wide text-white/92">
              {chapter.caption}
            </p>
          </div>
        </div>

        <div className="p-7 sm:p-10">
          <h3 className="font-display text-2xl leading-snug font-semibold tracking-[-0.02em] text-[#0D1526] sm:text-[1.75rem]">
            {chapter.title}
          </h3>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#334155]">
            {chapter.lead}
          </p>

          <ul className="mt-7 space-y-3 border-t border-[#0D1526]/8 pt-6">
            {chapter.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm font-medium text-[#1E293B] sm:text-[0.95rem]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16358A]/10 text-[#16358A]">
                  <Check size={12} weight="bold" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  )
}

export default function ScrollStorySection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const railHeight = useTransform(scrollYProgress, [0, 1], ['12%', '100%'])

  return (
    <section id="historia" ref={sectionRef} className="surface-warm-wash py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Narrative Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#0D1526] sm:text-4xl lg:text-[2.85rem]">
                De la obra a las redes, con los pies bien puestos en Austin.
              </h2>
              <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#3B4963] sm:text-lg">
                Lo que ves en pantalla es lo que hay en la vida real: jornadas de
                construcción bajo el sol de Texas, comedia sin filtro para sacarle una
                sonrisa a la raza y compromiso serio cuando toca apoyar a la comunidad.
              </p>

              {/* Scroll-linked Vertical Progress Rail */}
              <div className="mt-10 hidden items-stretch gap-5 lg:flex">
                <div className="relative w-1 overflow-hidden rounded-full bg-[#16358A]/12">
                  <motion.div
                    style={{ height: railHeight }}
                    className="w-full rounded-full bg-gradient-to-b from-[#16358A] to-[#C99A26]"
                  />
                </div>
                <div className="space-y-3 py-1 text-sm font-semibold text-[#3B4963]">
                  <p className="text-[#0D1526]">Comedia, colaboraciones y calle</p>
                  <p>Construcción residencial en Austin</p>
                  <p>Orientación comunitaria y servicio social</p>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Parallax Documentary Chapters */}
          <div className="space-y-12 lg:col-span-7 lg:space-y-20">
            {STORY_CHAPTERS.map((chapter) => (
              <ParallaxChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
