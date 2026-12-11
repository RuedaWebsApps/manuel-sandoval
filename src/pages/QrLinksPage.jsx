import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  EnvelopeSimple,
  FacebookLogo,
  Globe,
  MapPin,
  ShareNetwork,
  TiktokLogo,
  UserPlus,
  WhatsappLogo,
  YoutubeLogo,
} from '@phosphor-icons/react'
import { CONTACT_INFO } from '../data/platformData'

const EASE_OUT = [0.22, 1, 0.36, 1]

const LINK_ITEMS = [
  {
    id: 'whatsapp',
    title: 'WhatsApp Directo',
    subtitle: 'Platica conmigo · +1 (512) 949-1803',
    url: `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
      'Hola Don Manuel, escaneé tu código QR y me gustaría ponerme en contacto.'
    )}`,
    icon: WhatsappLogo,
    primary: true,
    accentBg: 'bg-white/16 text-white',
  },
  {
    id: 'tiktok',
    title: 'TikTok',
    subtitle: '@donmanuelsandoval · Comedia y día a día',
    url: 'https://www.tiktok.com/@donmanuelsandoval',
    icon: TiktokLogo,
    accentBg: 'bg-[#EEF3FC] text-[#16358A]',
  },
  {
    id: 'facebook',
    title: 'Facebook',
    subtitle: 'Manuel Sandoval · Videos y comunidad',
    url: 'https://www.facebook.com/share/18tTiJRRdy/?mibextid=wwXIfr',
    icon: FacebookLogo,
    accentBg: 'bg-[#EEF3FC] text-[#16358A]',
  },
  {
    id: 'youtube',
    title: 'YouTube',
    subtitle: '@Manuelsandoval-83 · Canal oficial',
    url: 'https://www.youtube.com/@Manuelsandoval-83',
    icon: YoutubeLogo,
    accentBg: 'bg-[#FCEEEF] text-[#BE1E2D]',
  },
  {
    id: 'email',
    title: 'Correo Electrónico',
    subtitle: CONTACT_INFO.email,
    url: `mailto:${CONTACT_INFO.email}`,
    icon: EnvelopeSimple,
    accentBg: 'bg-[#FBF5E6] text-[#8F680D]',
  },
  {
    id: 'website',
    title: 'Sitio Web Oficial',
    subtitle: 'Plataforma completa y Los Guardianes de Texas',
    url: '/',
    internal: true,
    icon: Globe,
    accentBg: 'bg-[#FBF5E6] text-[#8F680D]',
  },
]

export default function QrLinksPage() {
  const [sharedFeedback, setSharedFeedback] = useState(false)
  const [savedVcard, setSavedVcard] = useState(false)

  useEffect(() => {
    document.title = 'Conecta con Don Manuel Sandoval | Austin, TX'
  }, [])

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Sandoval;Manuel;;;',
      'FN:Manuel Sandoval (Don Manuel)',
      'ORG:Don Manuel · Marca Personal y Plataforma Comunitaria',
      'TEL;TYPE=CELL,VOICE:+15129491803',
      `EMAIL;TYPE=INTERNET:${CONTACT_INFO.email}`,
      'ADR;TYPE=WORK:;;Austin;TX;;USA',
      `URL:${window.location.origin}`,
      'END:VCARD',
    ].join('\r\n')

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Don-Manuel-Sandoval.vcf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    setSavedVcard(true)
    setTimeout(() => setSavedVcard(false), 2400)
  }

  const handleShare = async () => {
    const shareUrl = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Don Manuel Sandoval — Enlaces Oficiales',
          text: 'Conecta con Manuel Sandoval (Don Manuel) en WhatsApp y redes oficiales.',
          url: shareUrl,
        })
        return
      } catch {
        // User cancelled native share sheet; fall through softly
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl)
      setSharedFeedback(true)
      setTimeout(() => setSharedFeedback(false), 2200)
    } catch {
      // Ignore clipboard fallback error
    }
  }

  return (
    <div className="surface-hero relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-4 py-10 sm:py-14">
      {/* Subtle Ambient Architectural Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#C99A26]/18 via-[#16358A]/10 to-transparent blur-3xl"
      />

      <main className="relative z-10 mx-auto w-full max-w-[440px]">
        {/* Profile Crest & Identity */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-[#16358A]/20 via-[#C99A26]/35 to-white blur-md"
            />
            <div className="relative h-28 w-28 overflow-hidden rounded-full bg-gradient-to-b from-white via-[#F4F7FD] to-[#FBF5E6] p-1.5 shadow-[0_16px_36px_-12px_rgba(22,53,138,0.25)] ring-2 ring-[#C99A26]/55 sm:h-32 sm:w-32">
              <img
                src="/images/don-manuel-rostro.png"
                alt="Don Manuel Sandoval"
                className="h-full w-full object-contain select-none"
              />
            </div>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-[#0D1526] sm:text-[2.1rem]">
            Don Manuel Sandoval
          </h1>

          <p className="mt-2 max-w-[34ch] text-sm leading-relaxed font-medium text-[#334155] sm:text-[0.95rem]">
            Comedia, construcción, negocios locales y respaldo comunitario con Los
            Guardianes de Texas.
          </p>

          <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
            <MapPin size={14} weight="fill" className="text-[#BE1E2D]" />
            <span>Austin, Texas</span>
          </div>

          {/* Quick Utility Actions: Save Contact (.vcf) & Share */}
          <div className="mt-6 grid w-full grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleDownloadVCard}
              className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#0D1526] shadow-[0_8px_20px_-12px_rgba(13,21,38,0.18)] ring-1 ring-[#0D1526]/10 transition-all hover:ring-[#C99A26]/60 active:scale-[0.97]"
            >
              {savedVcard ? (
                <>
                  <Check size={15} weight="bold" className="text-[#16358A]" />
                  <span>Contacto listo</span>
                </>
              ) : (
                <>
                  <UserPlus size={15} weight="bold" className="text-[#16358A]" />
                  <span>Guardar contacto</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#0D1526] shadow-[0_8px_20px_-12px_rgba(13,21,38,0.18)] ring-1 ring-[#0D1526]/10 transition-all hover:ring-[#16358A]/45 active:scale-[0.97]"
            >
              {sharedFeedback ? (
                <>
                  <Check size={15} weight="bold" className="text-[#8F680D]" />
                  <span>Enlace copiado</span>
                </>
              ) : (
                <>
                  <ShareNetwork size={15} weight="bold" className="text-[#8F680D]" />
                  <span>Compartir perfil</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Linktree-Style Tactile Stack */}
        <div className="mt-7 space-y-3.5">
          {LINK_ITEMS.map((item, idx) => {
            const Icon = item.icon

            if (item.primary) {
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.055,
                    ease: EASE_OUT,
                  }}
                >
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3.5 rounded-[1.35rem] bg-gradient-to-r from-[#10266B] via-[#16358A] to-[#1E44B0] p-3.5 text-white shadow-[0_18px_34px_-12px_rgba(22,53,138,0.48)] transition-transform duration-200 ease-out active:scale-[0.98]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.accentBg}`}
                      >
                        <Icon size={24} weight="bold" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.98rem] font-extrabold tracking-[-0.01em] text-white">
                          {item.title}
                        </p>
                        <p className="truncate text-xs font-medium text-white/80">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/16 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={16} weight="bold" />
                    </span>
                  </a>
                </motion.div>
              )
            }

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 + idx * 0.055,
                  ease: EASE_OUT,
                }}
                className="rounded-[1.45rem] bg-[#0D1526]/[0.035] p-1 ring-1 ring-[#0D1526]/[0.055]"
              >
                <a
                  href={item.url}
                  target={item.internal ? undefined : '_blank'}
                  rel={item.internal ? undefined : 'noopener noreferrer'}
                  className="group flex items-center justify-between gap-3.5 rounded-[1.15rem] bg-white p-3 transition-all duration-200 ease-out hover:bg-[#FCFDFE] shadow-[0_10px_24px_-16px_rgba(22,53,138,0.18)] active:scale-[0.985]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.accentBg}`}
                    >
                      <Icon size={22} weight="bold" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold tracking-[-0.01em] text-[#0D1526] sm:text-[0.95rem]">
                        {item.title}
                      </p>
                      <p className="truncate text-xs font-medium text-[#64748B]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F7FD] text-[#16358A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#EEF3FC]">
                    <ArrowUpRight size={15} weight="bold" />
                  </span>
                </a>
              </motion.div>
            )
          })}
        </div>
      </main>

      {/* Discrete Signature Footer */}
      <footer className="relative z-10 mt-10 text-center">
        <p className="text-[11px] font-semibold text-[#94A3B8]">
          © {new Date().getFullYear()} Manuel Sandoval · Austin, TX
        </p>
      </footer>
    </div>
  )
}
