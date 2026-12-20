import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles, Stethoscope, type LucideIcon } from 'lucide-react'

// Illustrations for the service sections, drawn in the site's palette instead of photos

export type ArtName = 'checkup' | 'shade' | 'align' | 'implant'

export function ServiceArt({ name, label, className = '' }: { name: ArtName; label: string; className?: string }) {
  const Scene = { checkup: Checkup, shade: ShadeGuide, align: Alignment, implant: Implant }[name]
  return (
    <div role="img" aria-label={label} className={`relative overflow-hidden ${className}`}>
      <div aria-hidden="true" className="absolute inset-0">
        <Scene />
      </div>
    </div>
  )
}

function Chip({ icon: Icon, children, className = '', dark = false, delay = 0 }: { icon: LucideIcon; children: string; className?: string; dark?: boolean; delay?: number }) {
  return (
    <span
      className={`float-y absolute inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap shadow-[0_10px_30px_-12px_rgb(11_31_58/0.35)] sm:text-sm ${
        dark ? 'bg-ivory/10 text-ivory ring-1 ring-ivory/20 backdrop-blur-md' : 'bg-white/85 text-navy ring-1 ring-navy/10 backdrop-blur-md'
      } ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <Icon size={15} className={dark ? 'text-teal-light' : 'text-teal'} />
      {children}
    </span>
  )
}

const MOLAR =
  'M100 34 C88 22 70 18 56 20 C38 23 28 40 28 70 C28 108 42 128 48 160 C54 198 58 226 73 226 C88 226 88 188 100 172 C112 188 112 226 127 226 C142 226 146 198 152 160 C158 128 172 108 172 70 C172 40 162 23 144 20 C130 18 112 22 100 34 Z'

// General dentistry: a molar under a sweeping scan, ringed by orbits
function Checkup() {
  return (
    <div className="absolute inset-0 bg-navy">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(147_208_204/0.18),transparent_60%)]" />
      <svg viewBox="0 0 400 400" className="absolute top-1/2 left-1/2 aspect-square h-[118%] -translate-x-1/2 -translate-y-1/2 animate-[spin_90s_linear_infinite]">
        {[70, 115, 160, 195].map((r, i) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#f8f5ee" strokeOpacity={0.14 - i * 0.025} strokeDasharray={i % 2 ? '2 8' : undefined} />
        ))}
        <circle cx="200" cy="5" r="4" fill="#93d0cc" />
        <circle cx="45" cy="200" r="3" fill="#93d0cc" opacity="0.6" />
      </svg>
      <svg viewBox="0 0 200 250" className="absolute inset-0 m-auto h-[62%] w-[62%] drop-shadow-[0_30px_40px_rgb(0_0_0/0.35)]">
        <defs>
          <linearGradient id="enamel" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d7e3ea" />
          </linearGradient>
          <clipPath id="molar-clip">
            <path d={MOLAR} />
          </clipPath>
        </defs>
        <path d={MOLAR} fill="url(#enamel)" />
        <path d="M58 40 C48 46 44 60 45 78" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
        <g clipPath="url(#molar-clip)">
          <g className="tooth-scan">
            <rect x="0" y="-14" width="200" height="28" fill="#93d0cc" opacity="0.22" />
            <rect x="0" y="-1.5" width="200" height="3" fill="#2b6f71" />
          </g>
        </g>
      </svg>
      <Chip dark icon={Stethoscope} className="top-[12%] left-[7%]">Check-ups</Chip>
      <Chip dark icon={Sparkles} className="top-[46%] right-[6%]" delay={1.2}>Cleaning</Chip>
      <Chip dark icon={ShieldCheck} className="bottom-[12%] left-[12%]" delay={2.1}>Fillings</Chip>
    </div>
  )
}

const SHADES = [
  { code: 'A4', color: '#d6bd8a' },
  { code: 'A3.5', color: '#ddc596' },
  { code: 'A3', color: '#e4d0a6' },
  { code: 'A2', color: '#ebdcb9' },
  { code: 'A1', color: '#f1e7cd' },
  { code: 'B1', color: '#f5efe0' },
  { code: '0M3', color: '#faf7ef' },
  { code: '0M1', color: '#ffffff' },
]

// Cosmetic dentistry: a shade guide fanning open, ending on the brightest shade
function ShadeGuide() {
  const step = 96 / (SHADES.length - 1)
  return (
    <div className="absolute inset-0 bg-sand">
      <div className="absolute top-1/2 left-1/2 aspect-square w-[95%] -translate-x-1/2 -translate-y-[38%] rounded-full bg-ivory" />
      <svg viewBox="0 0 400 340" className="absolute inset-x-0 bottom-[18%] mx-auto h-[70%] max-w-[92%]">
        <g transform="translate(200 300)">
          {SHADES.map((s, i) => {
            const last = i === SHADES.length - 1
            return (
              <motion.g
                key={s.code}
                style={{ originX: 0.5, originY: 1 }}
                initial={{ rotate: 0 }}
                whileInView={{ rotate: -48 + i * step }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.4, delay: 0.15 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <rect x="-6" y="-170" width="12" height="170" rx="6" fill="#0b1f3a" opacity={0.82 + i * 0.02} />
                <path
                  d="M-17 -186 C-17 -222 -10 -234 0 -234 C10 -234 17 -222 17 -186 C17 -174 9 -168 0 -168 C-9 -168 -17 -174 -17 -186 Z"
                  fill={s.color}
                  stroke={last ? '#2b6f71' : '#0b1f3a'}
                  strokeOpacity={last ? 1 : 0.15}
                  strokeWidth={last ? 2.5 : 1}
                />
                <text x="0" y="-140" fill="#f8f5ee" fontSize="9" fontWeight="600" textAnchor="middle" transform="rotate(-90 0 -140)" dy="3">
                  {s.code}
                </text>
                {last && (
                  <path d="M0 -262 L3 -253 L12 -250 L3 -247 L0 -238 L-3 -247 L-12 -250 L-3 -253 Z" fill="#2b6f71" />
                )}
              </motion.g>
            )
          })}
          <circle r="16" fill="#0b1f3a" />
          <circle r="5" fill="#93d0cc" />
        </g>
      </svg>
      <Chip icon={Sparkles} className="top-[9%] left-[7%]">Matched to your smile</Chip>
      <Chip icon={ShieldCheck} className="right-[6%] bottom-[5%]" delay={1.4}>Veneers · Whitening</Chip>
    </div>
  )
}

// Orthodontics: crooked teeth that settle into line along an archwire
const K = 0.0008
const TEETH = [-14, 10, -7, 12, -11, 8].map((tilt, i) => {
  const x = 60 + i * 56
  return {
    x,
    y: 110 + K * (x - 200) ** 2,
    angle: (Math.atan(2 * K * (x - 200)) * 180) / Math.PI,
    tilt,
    lift: [12, -10, 8, -12, 10, -8][i],
  }
})

function Alignment() {
  const end = TEETH[0].y
  return (
    <div className="absolute inset-0 bg-blue-soft">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(30_90_168/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(30_90_168/0.07)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <svg viewBox="0 0 400 260" className="absolute inset-x-0 top-1/2 mx-auto w-[94%] -translate-y-1/2">
        {TEETH.map((t, i) => (
          <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.angle})`}>
            <motion.g
              initial={{ rotate: t.tilt, y: t.lift }}
              whileInView={{ rotate: 0, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.6, delay: 0.3 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <path
                d="M-22 -30 C-22 -46 -12 -50 0 -50 C12 -50 22 -46 22 -30 L19 22 C17 36 9 42 0 42 C-9 42 -17 36 -19 22 Z"
                fill="#ffffff"
                stroke="#0b1f3a"
                strokeOpacity="0.12"
                strokeWidth="1.5"
              />
              <path d="M-12 -36 C-14 -26 -14 -12 -13 0" fill="none" stroke="#dbe7f5" strokeWidth="4" strokeLinecap="round" />
              <rect x="-8" y="-8" width="16" height="16" rx="3.5" fill="#0b1f3a" />
              <rect x="-8" y="-1" width="16" height="2" fill="#93d0cc" />
            </motion.g>
          </g>
        ))}
        <motion.path
          d={`M${TEETH[0].x - 30} ${end + 6} L${TEETH[0].x} ${end} Q200 ${2 * 110 - end} ${TEETH[5].x} ${end} L${TEETH[5].x + 30} ${end + 6}`}
          fill="none"
          stroke="#1e5aa8"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, delay: 1.3, ease: 'easeInOut' }}
        />
      </svg>
      <Chip icon={Sparkles} className="top-[10%] left-[7%]">Braces & clear aligners</Chip>
      <Chip icon={ShieldCheck} className="right-[6%] bottom-[10%]" delay={1.4}>Bite correction</Chip>
    </div>
  )
}

// Dental implants: a cross-section where the titanium post settles into the bone and the crown lowers onto it
const CROWN = 'M-50 50 C-50 14 -38 0 -24 0 C-12 0 -6 8 0 8 C6 8 12 0 24 0 C38 0 50 14 50 50 C50 82 42 106 30 112 L-30 112 C-42 106 -50 82 -50 50 Z'
const ROOTS = 'M-30 108 C-28 150 -24 196 -12 196 C-4 196 -4 160 0 140 C4 160 4 196 12 196 C24 196 28 150 30 108 Z'
const settle = (delay: number, from: number) => ({
  initial: { y: from, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] as const },
})

function Implant() {
  const threads = Array.from({ length: 7 }, (_, i) => 222 + i * 12)
  return (
    <div className="absolute inset-0 bg-mist">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#ffffff,transparent_65%)]" />
      <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id="bone" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="4" r="1.6" fill="#d8c7a5" />
            <circle cx="10" cy="10" r="1.1" fill="#d8c7a5" />
          </pattern>
          <linearGradient id="titanium" x1="0" x2="1">
            <stop offset="0" stopColor="#7d8a98" />
            <stop offset="0.45" stopColor="#e3e8ed" />
            <stop offset="1" stopColor="#8794a2" />
          </linearGradient>
          <linearGradient id="crown" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e3ebf1" />
          </linearGradient>
        </defs>

        <rect x="0" y="196" width="400" height="134" fill="#ecdfc6" />
        <rect x="0" y="196" width="400" height="134" fill="url(#bone)" />

        {[70, 330].map((x) => (
          <g key={x} transform={`translate(${x} 70)`}>
            <path d={ROOTS} fill="#f4efe4" stroke="#0b1f3a" strokeOpacity="0.1" />
            <path d={CROWN} fill="url(#crown)" stroke="#0b1f3a" strokeOpacity="0.1" />
          </g>
        ))}

        <motion.g {...settle(0.2, -40)}>
          <path d="M182 206 L218 206 L212 300 C210 310 190 310 188 300 Z" fill="url(#titanium)" />
          {threads.map((y) => (
            <path key={y} d={`M${183 + (y - 206) * 0.06} ${y} L${217 - (y - 206) * 0.06} ${y - 6}`} stroke="#5f6c7a" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          ))}
        </motion.g>

        <path d="M0 186 C30 176 50 192 70 188 C110 180 130 200 160 196 C180 193 190 190 200 190 C210 190 220 193 240 196 C270 200 290 180 330 188 C350 192 370 176 400 186 L400 206 L0 206 Z" fill="#e2aea8" />
        <path d="M0 186 C30 176 50 192 70 188 C110 180 130 200 160 196 C180 193 190 190 200 190 C210 190 220 193 240 196 C270 200 290 180 330 188 C350 192 370 176 400 186" fill="none" stroke="#c98d87" strokeWidth="1.5" />

        <motion.path {...settle(0.6, -30)} d="M189 210 L189 176 C189 170 211 170 211 176 L211 210 Z" fill="url(#titanium)" />

        <motion.g {...settle(1.0, -70)}>
          <g transform="translate(200 70)">
            <path d={CROWN} fill="url(#crown)" stroke="#2b6f71" strokeWidth="2" />
            <path d="M-34 22 C-40 38 -40 58 -36 74" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
          </g>
        </motion.g>
      </svg>
      <Chip icon={Sparkles} className="top-[9%] left-[7%]">Natural-looking crown</Chip>
      <Chip icon={ShieldCheck} className="right-[6%] bottom-[7%]" delay={1.4}>Titanium implant</Chip>
    </div>
  )
}
