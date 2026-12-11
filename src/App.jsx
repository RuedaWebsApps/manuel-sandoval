import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  WhatsappLogo,
} from '@phosphor-icons/react'
import ScrollStorySection from './components/ScrollStorySection'
import KineticRibbon from './components/KineticRibbon'
import {
  CONTACT_INFO,
  CONTACT_TOPICS,
  GUARDIANS_CHAPTERS,
} from './data/platformData'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeGuardian, setActiveGuardian] = useState(GUARDIANS_CHAPTERS[0].id)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [formState, setFormState] = useState({
    name: '',
    topic: CONTACT_TOPICS[0],
    message: '',
  })

  // Global page scroll progress bar
  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  // Hero scroll parallax
  const heroRef = useRef(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const emblemScrollY = useTransform(heroScroll, [0, 1], ['0%', '14%'])
  const watermarkX = useTransform(heroScroll, [0, 1], ['0%', '-14%'])
  const heroCopyY = useTransform(heroScroll, [0, 1], ['0%', '8%'])

  // Interactive spring mouse parallax on Don Manuel's emblem (never via useState)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springRotateY = useSpring(pointerX, { stiffness: 110, damping: 18 })
  const springRotateX = useSpring(pointerY, { stiffness: 110, damping: 18 })

  const handleHeroPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const normX = (e.clientX - rect.left) / rect.width - 0.5
    const normY = (e.clientY - rect.top) / rect.height - 0.5
    pointerX.set(normX * 10)
    pointerY.set(-normY * 8)
  }

  const handleHeroPointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  // Guardians section parallax window
  const guardiansRef = useRef(null)
  const { scrollYProgress: guardiansScroll } = useScroll({
    target: guardiansRef,
    offset: ['start end', 'end start'],
  })
  const guardiansImgY = useTransform(guardiansScroll, [0, 1], ['-8%', '8%'])

  const currentGuardian =
    GUARDIANS_CHAPTERS.find((c) => c.id === activeGuardian) || GUARDIANS_CHAPTERS[0]

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`
    }
  }

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    const sender = formState.name.trim() || 'Un seguidor'
    const body =
      formState.message.trim() || 'Quisiera platicar directamente con usted.'
    const text = `Hola Don Manuel, soy ${sender}. Te escribo por: ${formState.topic}. ${body}`
    window.open(
      `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-[#0D1526]">
      {/* Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX: progressScaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#16358A] via-[#C99A26] to-[#BE1E2D]"
      />

      {/* Floating Fluid Island Navigation */}
      <header className="fixed inset-x-0 top-4 z-40 px-4 sm:top-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full bg-white/88 py-2 pr-2.5 pl-3.5 shadow-[0_12px_36px_-12px_rgba(13,21,38,0.14)] ring-1 ring-[#0D1526]/8 backdrop-blur-xl">
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src="/images/don-manuel-rostro.png"
              alt="Don Manuel Sandoval"
              className="h-10 w-10 rounded-full bg-gradient-to-b from-[#EEF3FC] to-[#FBF5E6] object-contain p-0.5 ring-1 ring-[#C99A26]/45"
            />
            <span className="text-sm font-extrabold tracking-[-0.01em] text-[#0D1526]">
              Don Manuel
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[0.88rem] font-semibold text-[#2B374E] md:flex">
            <a href="#historia" className="transition-colors hover:text-[#16358A]">
              Qué Hacemos
            </a>
            <a href="#guardianes" className="transition-colors hover:text-[#16358A]">
              Guardianes de Texas
            </a>
            <a href="#alianzas" className="transition-colors hover:text-[#16358A]">
              Negocios y Marcas
            </a>
            <a href="#contacto" className="transition-colors hover:text-[#16358A]">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2.5 rounded-full bg-[#16358A] py-1.5 pr-1.5 pl-4 text-xs font-bold text-white transition-transform duration-200 ease-out hover:bg-[#10286B] active:scale-[0.97] sm:inline-flex"
            >
              <span>WhatsApp</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/16 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={14} weight="bold" />
              </span>
            </a>

            {/* Morphing 2-Line Hamburger for Mobile */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F6FC] text-[#0D1526] md:hidden"
            >
              <span
                className={`absolute h-[2px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5'
                }`}
              />
              <span
                className={`absolute h-[2px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Glass Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-white/94 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-5">
              {[
                { href: '#inicio', label: 'Inicio' },
                { href: '#historia', label: 'Comedia, Obra y Comunidad' },
                { href: '#guardianes', label: 'Los Guardianes de Texas' },
                { href: '#alianzas', label: 'Negocios y Patrocinios' },
                { href: '#contacto', label: 'Contacto Directo' },
              ].map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_OUT }}
                  className="font-display block text-3xl font-bold text-[#0D1526]"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-full bg-[#16358A] py-4 text-base font-bold text-white"
            >
              <WhatsappLogo size={20} weight="bold" />
              Escribir a Don Manuel
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Monumental Light-Gradient Hero with Real Transparent Emblem & Parallax */}
      <section
        id="inicio"
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="surface-hero relative flex min-h-[100dvh] items-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
      >
        {/* Architectural Scroll-Gliding Watermark Typography */}
        <motion.div
          aria-hidden="true"
          style={{ x: watermarkX }}
          className="pointer-events-none absolute bottom-6 left-0 select-none whitespace-nowrap will-change-transform"
        >
          <span className="font-display text-[17vw] leading-none font-bold tracking-[-0.04em] text-[#16358A]/[0.045]">
            AUSTIN TEXAS · DON MANUEL
          </span>
        </motion.div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          {/* Left Typography Stage — Zero eyebrow tags, pure editorial authority */}
          <motion.div
            style={{ y: heroCopyY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <h1 className="font-display max-w-[15ch] text-4xl leading-[1.04] font-bold tracking-[-0.03em] text-[#0D1526] sm:text-6xl lg:text-[4.25rem]">
              Humor de calle, palabra de constructor y respaldo en Texas.
            </h1>

            <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#334155] sm:text-lg">
              Soy <strong className="font-bold text-[#0D1526]">Manuel Sandoval</strong>.
              Desde Austin comparto comedia, colaboraciones y mi trabajo diario en la
              construcción, mientras impulsamos orientación migratoria responsable,
              negocios locales e iniciativas como{' '}
              <strong className="font-bold text-[#16358A]">Los Guardianes de Texas</strong>.
            </p>

            {/* Button-in-Button CTA Architecture */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#10266B] to-[#1B41A8] py-2 pr-2 pl-6 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(22,53,138,0.45)] transition-transform duration-200 ease-out active:scale-[0.97]"
              >
                <span>Hablar con Don Manuel</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/16 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <WhatsappLogo size={20} weight="bold" />
                </span>
              </a>

              <a
                href="#alianzas"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-6 text-sm font-bold text-[#0D1526] shadow-[0_8px_24px_-12px_rgba(13,21,38,0.14)] ring-1 ring-[#0D1526]/10 transition-all duration-200 ease-out hover:ring-[#C99A26]/60 active:scale-[0.97]"
              >
                <span>Impulsa tu negocio local</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5EFE0] text-[#8F680D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={18} weight="bold" />
                </span>
              </a>
            </div>

            {/* Direct Social Handles Row */}
            <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#0D1526]/10 pt-6 text-sm font-semibold text-[#334155]">
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#16358A]"
                >
                  <span className="text-[#64748B]">{social.label}</span>
                  <span className="font-bold text-[#0D1526] group-hover:text-[#16358A]">
                    {social.handle}
                  </span>
                  <ArrowUpRight
                    size={14}
                    weight="bold"
                    className="text-[#C99A26] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Stage: Authentic Don Manuel Transparent Cutout with 3D Spring Tilt */}
          <motion.div
            style={{ y: emblemScrollY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            {/* Sun-warmed Royal & Gold Architectural Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-[#16358A]/14 via-[#C99A26]/22 to-white blur-2xl sm:h-[430px] sm:w-[430px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[300px] w-[300px] rounded-full ring-1 ring-[#C99A26]/30 sm:h-[390px] sm:w-[390px]"
            />

            <motion.div
              style={{
                rotateY: springRotateY,
                rotateX: springRotateX,
                transformPerspective: 1000,
              }}
              className="relative z-10 mx-auto w-full max-w-[360px] sm:max-w-[430px] will-change-transform"
            >
              <img
                src="/images/don-manuel-transparent.png"
                alt="Emblema oficial de Don Manuel Sandoval con sombrero tejano y lentes"
                className="h-auto w-full drop-shadow-[0_26px_38px_rgba(16,38,107,0.18)] select-none"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Scroll-Driven Kinetic Typography Ribbon */}
      <KineticRibbon />

      {/* Sticky Scroll Storytelling Section (Comedia, Constructor, Comunidad) */}
      <ScrollStorySection />

      {/* Los Guardianes de Texas — Immersive Parallax & Spring Switcher */}
      <section
        id="guardianes"
        ref={guardiansRef}
        className="surface-guardians border-y border-[#16358A]/10 py-24 lg:py-36"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Parallax Documentary Frame */}
            <div className="lg:col-span-5">
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <motion.img
                      src="/images/comunidad-austin.jpg"
                      alt="Amanecer dorado sobre Austin, Texas"
                      style={{ y: guardiansImgY, scale: 1.15 }}
                      className="h-full w-full object-cover will-change-transform"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1526]/80 via-[#0D1526]/30 to-transparent p-6 sm:p-8">
                      <p className="font-display text-2xl font-bold text-white">
                        Los Guardianes de Texas
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                        Solidaridad activa, testimonios reales y orientación desde Austin
                        para nuestra comunidad.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Chapter Explorer */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#0D1526] sm:text-4xl lg:text-[2.8rem]">
                Cuando la comunidad se informa y se une, nadie camina solo.
              </h2>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#334155] sm:text-lg">
                Impulsamos un espacio de servicio social donde las familias encuentran
                información verificada, orientación migratoria responsable y una red lista
                para escuchar y apoyar.
              </p>

              {/* Fluid Spring Segmented Control */}
              <div className="mt-8 inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#0D1526]/[0.05] p-1.5">
                {GUARDIANS_CHAPTERS.map((item) => {
                  const active = item.id === activeGuardian
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveGuardian(item.id)}
                      className={`relative rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                        active ? 'text-white' : 'text-[#2B374E] hover:text-[#0D1526]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="guardian-pill"
                          transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
                          className="absolute inset-0 rounded-xl bg-[#16358A] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{item.tab}</span>
                    </button>
                  )
                })}
              </div>

              {/* Animated Chapter Surface */}
              <div className="bezel-shell mt-6">
                <div className="bezel-core p-7 sm:p-9">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentGuardian.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                    >
                      <h3 className="font-display text-xl font-bold text-[#0D1526] sm:text-2xl">
                        {currentGuardian.heading}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                        {currentGuardian.description}
                      </p>

                      <div className="mt-6 space-y-3 border-t border-[#0D1526]/8 pt-5">
                        {currentGuardian.details.map((detail) => (
                          <div
                            key={detail}
                            className="flex items-start gap-3 text-sm font-semibold text-[#1E293B]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C99A26]/20 text-[#8A6408]">
                              <Check size={12} weight="bold" />
                            </span>
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#475569]">
                Nota responsable: la orientación migratoria compartida es estrictamente
                informativa y comunitaria; no sustituye la representación de un abogado
                acreditado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento for Sponsors & Local Businesses (No 3-equal-column template) */}
      <section id="alianzas" className="py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.025em] text-[#0D1526] sm:text-4xl lg:text-[2.9rem]">
              Haz que tu negocio suene donde la comunidad de Austin sí está mirando.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#334155] sm:text-lg">
              Colaboraciones naturales, sin comerciales forzados. Llevamos clientes reales a
              comercios locales, contratistas, restaurantes y marcas que apuestan por
              nuestra gente.
            </p>
          </div>

          {/* Asymmetric 7 / 5 Bento Grid */}
          <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* Flagship Local Business Card (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="bezel-shell lg:col-span-7"
            >
              <div className="bezel-core flex h-full flex-col justify-between overflow-hidden">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/images/negocios-austin.jpg"
                    alt="Corredor de comercios locales en Austin bajo el sol de la tarde"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0D1526] sm:text-3xl">
                      Alianza para Negocios Locales en Austin
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[#334155]">
                      Visitamos tu negocio, grabamos contenido auténtico con el estilo de
                      Don Manuel y conectamos tu marca con miles de familias trabajadoras en
                      Austin y alrededores.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0D1526]/8 pt-6">
                    <span className="text-sm font-semibold text-[#16358A]">
                      Presencia en web + video en TikTok y Facebook
                    </span>
                    <a
                      href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
                        'Hola Don Manuel, me interesa una Alianza para mi negocio local en Austin.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full bg-[#16358A] py-2 pr-2 pl-5 text-xs font-bold text-white transition-transform duration-200 active:scale-[0.97] sm:text-sm"
                    >
                      <span>Anunciar mi negocio</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/16 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={15} weight="bold" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Two Stacked Precision Cards (5 cols) */}
            <div className="flex flex-col gap-7 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
                className="bezel-shell flex-1"
              >
                <div className="bezel-core flex h-full flex-col justify-between bg-gradient-to-br from-white via-white to-[#EEF3FC] p-7 sm:p-9">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0D1526] sm:text-2xl">
                      Mención en Comedia y Colaboraciones
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                      Integración natural dentro de sketches, historias del día a día o
                      videos colaborativos que la audiencia comparte por gusto propio.
                    </p>
                  </div>

                  <div className="mt-7 pt-4">
                    <a
                      href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
                        'Hola Don Manuel, quiero cotizar una mención o colaboración en video.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-extrabold text-[#16358A]"
                    >
                      <span>Consultar disponibilidad</span>
                      <ArrowUpRight
                        size={16}
                        weight="bold"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
                className="bezel-shell flex-1"
              >
                <div className="bezel-core flex h-full flex-col justify-between bg-gradient-to-br from-white via-white to-[#FCF5E3] p-7 sm:p-9">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0D1526] sm:text-2xl">
                      Patrocinio Social · Guardianes de Texas
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                      Suma el nombre de tu empresa a jornadas comunitarias, orientación y
                      servicio social directo para familias hispanas en Texas.
                    </p>
                  </div>

                  <div className="mt-7 pt-4">
                    <a
                      href={`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
                        'Hola Don Manuel, queremos patrocinar una iniciativa de Los Guardianes de Texas.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-extrabold text-[#8F680D]"
                    >
                      <span>Apadrinar una iniciativa</span>
                      <ArrowUpRight
                        size={16}
                        weight="bold"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversational Contact Studio */}
      <section
        id="contacto"
        className="surface-warm-wash border-t border-[#16358A]/10 py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#0D1526] sm:text-4xl">
                Trato directo con Manuel Sandoval.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                Para patrocinios, colaboraciones en redes, presupuestos de construcción en
                Austin o temas comunitarios de Los Guardianes de Texas.
              </p>

              <div className="mt-8 space-y-3.5">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_8px_24px_-14px_rgba(22,53,138,0.18)] ring-1 ring-[#0D1526]/8 transition-all hover:ring-[#16358A]/40"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#64748B]">
                      WhatsApp en Austin
                    </p>
                    <p className="mt-0.5 text-base font-extrabold text-[#0D1526]">
                      {CONTACT_INFO.whatsappDisplay}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF3FC] text-[#16358A]">
                    <WhatsappLogo size={20} weight="bold" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full items-center justify-between rounded-2xl bg-white p-4 text-left shadow-[0_8px_24px_-14px_rgba(22,53,138,0.18)] ring-1 ring-[#0D1526]/8 transition-all hover:ring-[#C99A26]/50 active:scale-[0.99]"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-xs font-semibold text-[#64748B]">
                      {copiedEmail ? 'Correo copiado al portapapeles' : 'Correo electrónico'}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-extrabold text-[#0D1526] sm:text-base">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FBF5E6] text-[#8F680D]">
                    {copiedEmail ? (
                      <Check size={18} weight="bold" />
                    ) : (
                      <Copy size={18} weight="bold" />
                    )}
                  </span>
                </button>

                <div className="flex items-center justify-between rounded-2xl bg-white/75 p-4 ring-1 ring-[#0D1526]/6">
                  <div>
                    <p className="text-xs font-semibold text-[#64748B]">Base de trabajo</p>
                    <p className="mt-0.5 text-base font-bold text-[#0D1526]">
                      {CONTACT_INFO.city}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCEEEF] text-[#BE1E2D]">
                    <MapPin size={19} weight="bold" />
                  </span>
                </div>
              </div>
            </div>

            {/* Double-Bezel Interactive WhatsApp Composer */}
            <div className="lg:col-span-7">
              <div className="bezel-shell">
                <form onSubmit={handleWhatsAppSubmit} className="bezel-core p-7 sm:p-10">
                  <h3 className="font-display text-2xl font-bold text-[#0D1526]">
                    Escríbeme en un paso
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Elige el tema y envía tu mensaje directo al WhatsApp oficial.
                  </p>

                  {/* Tactile Topic Selector Pills */}
                  <div className="mt-6">
                    <span className="block text-xs font-bold text-[#334155]">
                      ¿Sobre qué platicamos?
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {CONTACT_TOPICS.map((topic) => {
                        const selected = formState.topic === topic
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setFormState((prev) => ({ ...prev, topic }))
                            }
                            className={`rounded-full px-4 py-2 text-xs font-bold transition-all active:scale-[0.97] ${
                              selected
                                ? 'bg-[#16358A] text-white shadow-xs'
                                : 'bg-[#F2F5FC] text-[#2B374E] hover:bg-[#E6ECF9]'
                            }`}
                          >
                            {topic}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="sender-name"
                        className="block text-xs font-bold text-[#334155]"
                      >
                        Tu nombre o negocio
                      </label>
                      <input
                        id="sender-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Ej. Ramiro Garza / Restaurante El Sol"
                        className="mt-1.5 w-full rounded-xl bg-[#F7F9FD] px-4 py-3.5 text-sm font-medium text-[#0D1526] ring-1 ring-[#0D1526]/10 outline-none transition-all placeholder:text-[#94A3B8] focus:bg-white focus:ring-2 focus:ring-[#16358A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sender-msg"
                        className="block text-xs font-bold text-[#334155]"
                      >
                        Mensaje
                      </label>
                      <textarea
                        id="sender-msg"
                        rows={3}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Cuéntame brevemente qué tienes en mente..."
                        className="mt-1.5 w-full rounded-xl bg-[#F7F9FD] px-4 py-3.5 text-sm font-medium text-[#0D1526] ring-1 ring-[#0D1526]/10 outline-none transition-all placeholder:text-[#94A3B8] focus:bg-white focus:ring-2 focus:ring-[#16358A]"
                      />
                    </div>
                  </div>

                  <div className="mt-7">
                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-between rounded-full bg-gradient-to-r from-[#10266B] to-[#1B41A8] py-2 pr-2 pl-7 text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(22,53,138,0.45)] transition-transform duration-200 active:scale-[0.98] sm:w-auto sm:gap-5"
                    >
                      <span>Abrir conversación en WhatsApp</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/16 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={18} weight="bold" />
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#0D1526]/8 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/don-manuel-rostro.png"
                alt="Don Manuel"
                className="h-11 w-11 rounded-full bg-[#F4F7FD] object-contain p-0.5 ring-1 ring-[#C99A26]/40"
              />
              <div>
                <p className="text-sm font-extrabold text-[#0D1526]">
                  Manuel Sandoval · Don Manuel
                </p>
                <p className="text-xs text-[#64748B]">Austin, Texas</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#475569]">
              {CONTACT_INFO.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#16358A]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-[#0D1526]/6 pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Manuel Sandoval. Todos los derechos reservados.</p>
            <p>
              Sitio web creado por{' '}
              <a
                href="https://ruedalarolamedia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#16358A] transition-colors hover:text-[#8F680D]"
              >
                Rueda la Rola Media
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
