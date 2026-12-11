import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  EnvelopeSimple,
  FacebookLogo,
  Globe,
  InstagramLogo,
  MapPin,
  ShareNetwork,
  TiktokLogo,
  UserPlus,
  WhatsappLogo,
  YoutubeLogo,
} from '@phosphor-icons/react'
import { CONTACT_INFO } from '../data/platformData'

const EASE_OUT = [0.22, 1, 0.36, 1]

const SOCIAL_TILES = [
  {
    id: 'facebook',
    title: 'Facebook',
    handle: 'Manuel Sandoval',
    url: 'https://www.facebook.com/share/18tTiJRRdy/?mibextid=wwXIfr',
    icon: FacebookLogo,
    accentBg: 'bg-[#EEF3FC] text-[#16358A]',
  },
  {
    id: 'tiktok',
    title: 'TikTok',
    handle: '@donmanuelsandoval',
    url: 'https://www.tiktok.com/@donmanuelsandoval',
    icon: TiktokLogo,
    accentBg: 'bg-[#EEF3FC] text-[#16358A]',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    handle: '@donmanuel45',
    url: 'https://www.instagram.com/donmanuel45/',
    icon: InstagramLogo,
    accentBg: 'bg-[#FBF5E6] text-[#8F680D]',
  },
  {
    id: 'youtube',
    title: 'YouTube',
    handle: '@Manuelsandoval-83',
    url: 'https://www.youtube.com/@Manuelsandoval-83',
    icon: YoutubeLogo,
    accentBg: 'bg-[#FCEEEF] text-[#BE1E2D]',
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
        // Native share dismissed
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl)
      setSharedFeedback(true)
      setTimeout(() => setSharedFeedback(false), 2200)
    } catch {
      // Clipboard fallback ignored
    }
  }

  const whatsappQrUrl = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hola Don Manuel, escaneé tu código QR y me gustaría ponerme en contacto.'
  )}`

  return (
    <div className="surface-hero relative flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-4 py-3 sm:py-5">
      {/* Ambient Light Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[300px] w-[340px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#C99A26]/18 via-[#16358A]/10 to-transparent blur-3xl"
      />

      {/* Top Spacer for Vertical Balance */}
      <div aria-hidden="true" className="h-1 shrink-0" />

      <main className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col gap-3 sm:gap-3.5">
        {/* Compact Editorial Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#16358A]/20 via-[#C99A26]/35 to-white blur-sm"
            />
            <div className="relative h-[4.5rem] w-[4.5rem] overflow-hidden rounded-full bg-gradient-to-b from-white via-[#F4F7FD] to-[#FBF5E6] p-1 shadow-[0_12px_28px_-10px_rgba(22,53,138,0.25)] ring-2 ring-[#C99A26]/55 sm:h-20 sm:w-20">
              <img
                src="/images/don-manuel-rostro.png"
                alt="Don Manuel Sandoval"
                className="h-full w-full object-contain select-none"
              />
            </div>
          </div>

          <h1 className="font-display mt-2.5 text-2xl leading-tight font-bold tracking-[-0.025em] text-[#0D1526] sm:text-[1.65rem]">
            Don Manuel Sandoval
          </h1>

          <p className="mt-1 text-xs leading-snug font-medium text-[#334155] sm:text-[0.82rem]">
            Comedia · Construcción · Los Guardianes de Texas
          </p>

          <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B]">
            <MapPin size={12} weight="fill" className="text-[#BE1E2D]" />
            <span>Austin, Texas</span>
          </div>

          {/* Utility Action Pills */}
          <div className="mt-3 grid w-full grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownloadVCard}
              className="flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#0D1526] shadow-[0_6px_16px_-10px_rgba(13,21,38,0.18)] ring-1 ring-[#0D1526]/10 transition-all hover:ring-[#C99A26]/60 active:scale-[0.97]"
            >
              {savedVcard ? (
                <>
                  <Check size={14} weight="bold" className="text-[#16358A]" />
                  <span>Contacto listo</span>
                </>
              ) : (
                <>
                  <UserPlus size={14} weight="bold" className="text-[#16358A]" />
                  <span>Guardar contacto</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#0D1526] shadow-[0_6px_16px_-10px_rgba(13,21,38,0.18)] ring-1 ring-[#0D1526]/10 transition-all hover:ring-[#16358A]/45 active:scale-[0.97]"
            >
              {sharedFeedback ? (
                <>
                  <Check size={14} weight="bold" className="text-[#8F680D]" />
                  <span>Enlace copiado</span>
                </>
              ) : (
                <>
                  <ShareNetwork size={14} weight="bold" className="text-[#8F680D]" />
                  <span>Compartir perfil</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Primary CTA: WhatsApp Directo */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
        >
          <a
            href={whatsappQrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#10266B] via-[#16358A] to-[#1E44B0] p-3 text-white shadow-[0_16px_30px_-12px_rgba(22,53,138,0.48)] transition-transform duration-200 ease-out active:scale-[0.98]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/16 text-white">
                <WhatsappLogo size={23} weight="bold" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold tracking-[-0.01em] text-white sm:text-[0.95rem]">
                  WhatsApp Directo
                </p>
                <p className="truncate text-xs font-medium text-white/80">
                  Platica conmigo · {CONTACT_INFO.whatsappDisplay}
                </p>
              </div>
            </div>

            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/16 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={15} weight="bold" />
            </span>
          </a>
        </motion.div>

        {/* 2x2 Tactile Bento Grid for All 4 Verified Social Networks */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT }}
          className="grid grid-cols-2 gap-2.5"
        >
          {SOCIAL_TILES.map((tile) => {
            const Icon = tile.icon
            return (
              <div
                key={tile.id}
                className="rounded-2xl bg-[#0D1526]/[0.035] p-[3px] ring-1 ring-[#0D1526]/[0.055]"
              >
                <a
                  href={tile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-[calc(1rem-3px)] bg-white p-3 shadow-[0_8px_20px_-14px_rgba(22,53,138,0.18)] transition-all duration-200 ease-out hover:bg-[#FCFDFE] active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${tile.accentBg}`}
                    >
                      <Icon size={19} weight="bold" />
                    </span>
                    <ArrowUpRight
                      size={14}
                      weight="bold"
                      className="text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#16358A]"
                    />
                  </div>

                  <div className="mt-2.5 min-w-0">
                    <p className="text-xs font-extrabold text-[#0D1526] sm:text-[0.84rem]">
                      {tile.title}
                    </p>
                    <p className="truncate text-[11px] font-medium text-[#64748B]">
                      {tile.handle}
                    </p>
                  </div>
                </a>
              </div>
            )
          })}
        </motion.div>

        {/* Bottom Dual Row: Official Website & Direct Email */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT }}
          className="grid grid-cols-2 gap-2.5"
        >
          <div className="rounded-2xl bg-[#0D1526]/[0.035] p-[3px] ring-1 ring-[#0D1526]/[0.055]">
            <a
              href="/"
              className="group flex items-center justify-between gap-2 rounded-[calc(1rem-3px)] bg-white p-2.5 shadow-[0_8px_20px_-14px_rgba(22,53,138,0.18)] transition-all duration-200 ease-out hover:bg-[#FCFDFE] active:scale-[0.98]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FBF5E6] text-[#8F680D]">
                  <Globe size={18} weight="bold" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#0D1526]">
                    Sitio Web
                  </p>
                  <p className="truncate text-[10.5px] font-medium text-[#64748B]">
                    Plataforma oficial
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={13}
                weight="bold"
                className="shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#16358A]"
              />
            </a>
          </div>

          <div className="rounded-2xl bg-[#0D1526]/[0.035] p-[3px] ring-1 ring-[#0D1526]/[0.055]">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group flex items-center justify-between gap-2 rounded-[calc(1rem-3px)] bg-white p-2.5 shadow-[0_8px_20px_-14px_rgba(22,53,138,0.18)] transition-all duration-200 ease-out hover:bg-[#FCFDFE] active:scale-[0.98]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FC] text-[#16358A]">
                  <EnvelopeSimple size={18} weight="bold" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#0D1526]">
                    Correo
                  </p>
                  <p className="truncate text-[10.5px] font-medium text-[#64748B]">
                    Escribir mensaje
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={13}
                weight="bold"
                className="shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#16358A]"
              />
            </a>
          </div>
        </motion.div>
      </main>

      {/* Compact Single-Line Footer */}
      <footer className="relative z-10 shrink-0 text-center">
        <p className="text-[10.5px] font-medium text-[#64748B]">
          © {new Date().getFullYear()} Manuel Sandoval · Creado por{' '}
          <a
            href="https://ruedalarolamedia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#16358A] transition-colors hover:text-[#8F680D]"
          >
            Rueda la Rola Media
          </a>
        </p>
      </footer>
    </div>
  )
}
