import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import manifest from '../data/imageManifest.json'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-medium ${light ? 'text-teal-light' : 'text-teal'}`}>
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  // Visitors who ask their device for less motion get no slide or fade. Only the timing
  // changes, so the markup still matches the prerendered HTML
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={reduced ? { duration: 0 } : { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

type ImgProps = {
  name: keyof typeof manifest
  alt: string
  sizes: string
  priority?: boolean
  className?: string
}

export function Img({ name, alt, sizes, priority = false, className = '' }: ImgProps) {
  const { width, height, widths } = manifest[name]
  const url = (w: number) => `/images/${name}-${w}.webp`
  return (
    <img
      src={url(widths[Math.min(1, widths.length - 1)])}
      srcSet={widths.map((w) => `${url(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
export type ImageName = keyof typeof manifest

export function ParallaxImg({ wrapperClassName = '', amount = 40, ...img }: ImgProps & { wrapperClassName?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-amount, amount])
  return (
    <div ref={ref} className={`overflow-hidden ${wrapperClassName}`}>
      <motion.div style={{ y }} className="-my-[8%] h-[116%] will-change-transform">
        <Img {...img} />
      </motion.div>
    </div>
  )
}

type ButtonProps = {
  to?: string
  href?: string
  children: ReactNode
  variant?: 'primary' | 'blue' | 'outline' | 'light' | 'outline-light'
  className?: string
  icon?: ReactNode
}

const VARIANTS = {
  primary: 'bg-navy text-ivory hover:bg-navy-soft',
  blue: 'bg-blue text-white hover:bg-navy',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory',
  light: 'bg-ivory text-navy hover:bg-white',
  'outline-light': 'border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-navy',
}

export function Button({ to, href, children, variant = 'primary', className = '', icon }: ButtonProps) {
  const classes = `group inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap rounded-full py-2 pr-2 pl-6 text-[0.95rem] font-medium transition-colors duration-300 ${VARIANTS[variant]} ${className}`
  const content = (
    <>
      {children}
      <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-current/12">
        <span className="transition-transform duration-500 ease-out-expo group-hover:rotate-45">
          {icon ?? <ArrowUpRight aria-hidden="true" size={18} />}
        </span>
      </span>
    </>
  )
  if (to) return <Link to={to} className={classes}>{content}</Link>
  const external = href?.startsWith('http')
  return (
    <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {content}
    </a>
  )
}

export function Stars({ className = '' }: { className?: string }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className={`inline-flex gap-0.5 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} aria-hidden="true" size={15} className="fill-current" />
      ))}
    </span>
  )
}

// Renders the real figure on the server and without motion, so a zero is never shown.
export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView || reduced || !ref.current) return undefined
    const node = ref.current
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = `${Math.round(v).toLocaleString('en-US')}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduced, value, suffix])

  return <span ref={ref} className="tabular-nums">{`${value.toLocaleString('en-US')}${suffix}`}</span>
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <section className="pt-36 pb-14 sm:pt-44 lg:pb-20">
      <Container>
        <div className="fade-up">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="headline fade-up mt-6 max-w-5xl !text-[clamp(2.9rem,7vw,6.5rem)] !leading-[0.98]" style={{ animationDelay: '80ms' }}>
          {title}
        </h1>
        {intro && (
          <p className="fade-up mt-7 max-w-2xl text-lg leading-relaxed text-ink" style={{ animationDelay: '160ms' }}>
            {intro}
          </p>
        )}
        {children}
      </Container>
    </section>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
