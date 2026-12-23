import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, MapPin, MessageCircle, Phone, Siren } from 'lucide-react'
import {
  aboutHighlights,
  aboutStory,
  clinic,
  doctors,
  reviewSummary,
  services,
  stats,
  technologies,
  testimonials,
  trustIndicators,
  visitNotes,
  WHATSAPP_BOOKING,
  WHATSAPP_EMERGENCY,
  whatsappUrl,
  type Doctor,
} from '../data/site'
import { OpenStatus } from './OpenStatus'
import { ServiceArt, type ArtName } from './ServiceArt'
import { Button, Container, Counter, Eyebrow, Img, Reveal, Stars, type ImageName } from './ui'

export function Hero() {
  const lines = [
    <>Your Smile,</>,
    <>Our <span className="accent text-blue">Priority.</span></>,
  ]
  return (
    <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 lg:pb-20">
      <div aria-hidden="true" className="absolute -top-40 -right-40 size-[44rem] rounded-full bg-blue-soft/60 blur-3xl" />
      <Container className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <h1 className="display" aria-label="Your Smile, Our Priority.">
            {lines.map((line, i) => (
              <span key={i} aria-hidden="true" className="block overflow-hidden pb-[0.14em]">
                <span className="line-rise" style={{ animationDelay: `${i * 110}ms` }}>{line}</span>
              </span>
            ))}
          </h1>
          <div className="fade-up mt-6 lg:mt-10" style={{ animationDelay: '320ms' }}>
            <p className="max-w-md text-lg leading-relaxed text-ink sm:text-xl">
              Expert Care <span aria-hidden="true" className="text-teal">•</span> Advanced Technology{' '}
              <span aria-hidden="true" className="text-teal">•</span> Healthy Smiles for Life
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/appointment" variant="blue">Book Appointment</Button>
              <Button to="/#services" variant="outline">Explore Services</Button>
            </div>
            {/* Space is reserved so the page doesn't move when the status appears */}
            <div className="mt-6 h-8"><OpenStatus /></div>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          {/* Photo and insets share this box, so the insets line up with the photo even when the badges sit below it */}
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-5xl lg:aspect-auto lg:h-[min(76vh,46rem)]">
              <Img
                name="surgeryroom2"
                alt="A modern treatment room at Dental Syndicate with a dental chair and instruments"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>
            {/* Two inset photos, hidden on phones and tablets: a column in the top corner on small laptops,
                and a column centred on the photo's left edge on large screens */}
            <div className="absolute top-5 left-5 hidden flex-col gap-3 lg:flex xl:top-[7%] xl:left-0 xl:-translate-x-1/2 xl:gap-4">
              <div className="fade-up aspect-square w-28 overflow-hidden xl:w-40 rounded-3xl border-4 border-ivory xl:rounded-4xl xl:border-[6px] shadow-[0_20px_40px_-20px_rgb(11_31_58/0.35)]" style={{ animationDelay: '420ms' }}>
                <Img name="waitingroom2" alt="The patient lounge at Dental Syndicate" sizes="(min-width: 1280px) 160px, 112px" />
              </div>
              <div className="fade-up aspect-[4/5] w-28 overflow-hidden xl:w-40 rounded-3xl border-4 border-ivory xl:rounded-4xl xl:border-[6px] shadow-[0_20px_40px_-20px_rgb(11_31_58/0.35)]" style={{ animationDelay: '500ms' }}>
                <Img name="surgeryroom3" alt="A second treatment room at Dental Syndicate with modern equipment" sizes="(min-width: 1280px) 160px, 112px" className="object-[50%_75%]" />
              </div>
            </div>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-2 lg:absolute lg:inset-x-5 lg:bottom-5 lg:mt-0 lg:flex lg:flex-wrap lg:justify-center">
            {trustIndicators.map((item, i) => (
              <li
                key={item}
                className="fade-up flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-sm font-medium shadow-[0_10px_30px_rgb(11_31_58/0.12)] lg:rounded-full"
                style={{ animationDelay: `${480 + i * 80}ms` }}
              >
                <BadgeCheck aria-hidden="true" size={16} className="shrink-0 text-teal" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>Our Expertise</Eyebrow></Reveal>
            <Reveal delay={0.05}><h2 className="headline mt-5">Comprehensive <span className="accent">dental solutions.</span></h2></Reveal>
          </div>
          <Reveal delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-ink">Advanced treatments tailored to your unique needs with state-of-the-art technology.</p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-32">
          {services.map((service, i) => {
            const flipped = i % 2 === 1
            const frame = `rounded-5xl ${i % 3 === 0 ? 'aspect-[5/4]' : 'aspect-[4/5] max-lg:aspect-[5/4] lg:max-w-[85%]'} ${flipped ? 'lg:ml-auto' : ''}`
            return (
              <article id={service.id} key={service.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
                <Reveal className={`lg:col-span-6 ${flipped ? 'lg:order-2 lg:col-start-7' : ''}`}>
                  <ServiceArt name={service.art as ArtName} label={service.imageAlt} className={frame} />
                </Reveal>
                <Reveal delay={0.08} className={`lg:col-span-5 ${flipped ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}>
                  <span className="accent text-5xl text-teal">0{i + 1}</span>
                  <h3 className="mt-3 text-[clamp(2rem,3.6vw,3.25rem)]">{service.name}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink">{service.summary}</p>
                  <ul className="mt-7 border-t border-line">
                    {service.treatments.map((t) => (
                      <li key={t} className="flex items-center justify-between border-b border-line py-3">{t}</li>
                    ))}
                  </ul>
                  <a
                    href={whatsappUrl(`Hello! I would like to book an appointment for ${service.name.toLowerCase()} at Dental Syndicate. Please let me know your available slots.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center gap-2 font-medium text-blue"
                  >
                    Book {service.name.toLowerCase()} on WhatsApp
                    <ArrowRight aria-hidden="true" size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Reveal>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

const yearsOf = (experience: string) => Number(experience.match(/\d+/)?.[0] ?? 0)

export function DoctorCard({ doctor, sizes, headingLevel = 3 }: { doctor: Doctor; sizes: string; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const
  return (
    <Link
      to={`/doctors/${doctor.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-4xl bg-ivory ring-1 ring-line transition duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(11_31_58/0.35)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <Img
          name={doctor.image as ImageName}
          alt={`Portrait of ${doctor.name}`}
          sizes={sizes}
          className="object-top transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/50 to-transparent" />
        <p className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-medium text-navy backdrop-blur-md">{doctor.role}</p>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <Heading className="text-[clamp(1.4rem,1.9vw,1.75rem)] !leading-[1.1]">{doctor.name}</Heading>
        <ul className="mt-4 mb-6 flex flex-wrap gap-1.5" aria-label="Qualifications">
          {doctor.credentials.map((c) => (
            <li key={c} className="rounded-full border border-line px-2.5 py-1 text-xs text-ink">{c}</li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
          <span className="flex items-center gap-2 text-sm text-ink">
            <BadgeCheck aria-hidden="true" size={17} className="text-teal" />
            {yearsOf(doctor.experience)}+ years experience
          </span>
          <span className="flex items-center gap-1.5 text-sm font-medium text-blue">
            View profile
            <ArrowUpRight aria-hidden="true" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function Team() {
  const combinedYears = doctors.reduce((sum, d) => sum + yearsOf(d.experience), 0)
  const facts = [
    { value: `${combinedYears}+`, label: 'Years of combined clinical experience' },
    { value: 'UK · USA', label: 'International qualifications and fellowships' },
    { value: 'PHC', label: 'Registered with the Punjab Healthcare Commission' },
  ]
  return (
    <section id="team" className="rounded-t-5xl bg-white py-20 lg:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>Meet Our Expert Team</Eyebrow></Reveal>
            <Reveal delay={0.05}><h2 className="headline mt-5">Exceptional <span className="accent">dental care.</span></h2></Reveal>
          </div>
          <Reveal delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-ink">
              Experience world-class dental treatment with our highly qualified and dedicated professionals.
            </p>
            <Button to="/doctors" variant="outline" className="mt-6">Meet all doctors</Button>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {doctors.map((doctor, i) => (
            <li
              key={doctor.slug}
              className={i === doctors.length - 1 && doctors.length % 2 === 1 ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:mx-0 lg:w-auto' : ''}
            >
              <Reveal delay={i * 0.08} className="h-full"><DoctorCard doctor={doctor} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw" /></Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-6">
          <dl className="grid gap-px overflow-hidden rounded-4xl bg-ivory/10 text-ivory sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse bg-navy px-7 py-7 sm:py-8">
                <dt className="mt-2 text-sm leading-relaxed text-ivory/70">{f.label}</dt>
                <dd className="text-3xl font-medium tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}

export function AboutSplit() {
  return (
    <section id="about" className="grid bg-white lg:grid-cols-2">
      <div className="relative min-h-[60vw] lg:min-h-full">
        <div className="absolute inset-0 overflow-hidden lg:rounded-r-5xl">
          <Img name="reception1" alt="The reception area at Dental Syndicate" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
      <div className="px-5 py-16 sm:px-8 lg:px-20 lg:py-28">
        <Reveal><Eyebrow>About Dental Syndicate</Eyebrow></Reveal>
        <Reveal delay={0.05}><h2 className="headline mt-5">Specialists, <span className="accent">together.</span></h2></Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-[1.05rem] leading-relaxed text-ink">
          {aboutStory.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.12}>
          <ul className="mt-9 max-w-xl border-t border-line">
            {aboutHighlights.map((h) => (
              <li key={h} className="flex items-center gap-3 border-b border-line py-3 font-medium">
                <BadgeCheck aria-hidden="true" size={18} className="shrink-0 text-teal" />
                {h}
              </li>
            ))}
          </ul>
          <Button to="/about" variant="primary" className="mt-9">Our story</Button>
        </Reveal>
      </div>
    </section>
  )
}

export function Stats() {
  return (
    <section aria-label="Clinic statistics" className="bg-navy py-20 text-ivory lg:py-28">
      <Container>
        <Reveal><Eyebrow light>Our Impact</Eyebrow></Reveal>
        <Reveal delay={0.05}><h2 className="headline mt-5 max-w-3xl">Trusted by <span className="accent text-teal-light">thousands.</span></h2></Reveal>
        <dl className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="border-t border-ivory/20 pt-5">
              <dt className="font-medium">{s.label}</dt>
              <dd className="mt-8 text-[clamp(3rem,5.4vw,5.25rem)] leading-none tracking-[-0.05em]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">{s.note}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}

function TechOverlay({ id }: { id: string }) {
  if (id === 'scan') {
    return <span className="scan-line absolute inset-x-0 h-0.5 bg-teal-light shadow-[0_0_24px_6px_rgb(147_208_204/0.7)]" />
  }
  if (id === 'cad') {
    return (
      <span
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgb(255 255 255 / 0.22) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.22) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
    )
  }
  if (id === 'smile') {
    return (
      <svg viewBox="0 0 200 100" className="absolute inset-x-[15%] top-1/2 w-[70%] -translate-y-1/2" aria-hidden="true">
        <motion.path
          d="M10 25 Q100 125 190 25"
          fill="none"
          stroke="#f8f5ee"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
      </svg>
    )
  }
  return (
    <span className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2">
      <span className="pulse-ring absolute inset-0 rounded-full border-2 border-teal-light" />
      <span className="pulse-ring absolute inset-0 rounded-full border-2 border-teal-light" style={{ animationDelay: '1.2s' }} />
      <span className="absolute inset-[42%] rounded-full bg-teal-light" />
    </span>
  )
}

export function Technology() {
  const [active, setActive] = useState(0)
  const tech = technologies[active]
  return (
    <section className="bg-mist py-20 lg:py-32">
      <Container>
        <Reveal><Eyebrow>Advanced Dental Technology</Eyebrow></Reveal>
        <Reveal delay={0.05}><h2 className="headline mt-5 max-w-4xl">Cutting-edge <span className="accent">dental solutions.</span></h2></Reveal>
        <div className="mt-12 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <div className="relative aspect-[5/4] overflow-hidden rounded-5xl bg-navy lg:order-2 lg:col-span-7 lg:col-start-6">
            <AnimatePresence initial={false}>
              <motion.div
                key={tech.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Img name={tech.image as ImageName} alt="" sizes="(min-width: 1024px) 56vw, 100vw" className="brightness-[0.62] saturate-[0.8]" />
                <span aria-hidden="true"><TechOverlay id={tech.id} /></span>
              </motion.div>
            </AnimatePresence>
            <p className="absolute bottom-5 left-5 rounded-full bg-ivory px-4 py-2 text-sm font-medium" aria-live="polite">{tech.tag}</p>
          </div>
          <ul className="lg:order-1 lg:col-span-5">
            {technologies.map((t, i) => (
              <li key={t.id} className="border-t border-navy/15 last:border-b">
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="w-full py-6 text-left"
                >
                  <span className={`block text-[clamp(1.5rem,2.5vw,2.25rem)] tracking-[-0.03em] transition-colors duration-300 ${i === active ? 'text-blue' : 'text-navy'}`}>
                    {t.name}
                  </span>
                  <span className="mt-2 block max-w-md leading-relaxed text-ink">{t.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

export function Testimonials() {
  const rail = useRef<HTMLUListElement>(null)
  const move = (dir: number) => {
    const node = rail.current
    if (node) node.scrollBy({ left: dir * (node.clientWidth * 0.8), behavior: 'smooth' })
  }
  return (
    <section className="overflow-hidden py-20 lg:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>Patient Reviews</Eyebrow></Reveal>
            <Reveal delay={0.05}><h2 className="headline mt-5">What our patients <span className="accent">say.</span></h2></Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <a href={clinic.reviews} target="_blank" rel="noopener noreferrer" className="group flex flex-wrap items-center gap-x-5 gap-y-2 lg:justify-end">
              <span className="text-5xl tracking-tight">{reviewSummary.rating}</span>
              <span>
                <Stars className="text-[#b98a1f]" />
                <span className="block text-sm text-ink underline underline-offset-4 group-hover:text-blue">
                  {reviewSummary.count} reviews on Google
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </Container>
      <ul
        ref={rail}
        tabIndex={0}
        aria-label="Patient testimonials"
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 lg:px-[max(3rem,calc((100vw-1500px)/2+3rem))]"
      >
        {testimonials.map((t, i) => (
          <li
            key={t.name}
            className={`flex w-[86vw] shrink-0 snap-center flex-col justify-between rounded-4xl p-7 sm:w-[30rem] sm:p-9 ${i % 3 === 0 ? 'bg-navy text-ivory' : i % 3 === 1 ? 'bg-sand' : 'bg-blue-soft'}`}
          >
            <blockquote className="text-xl leading-snug tracking-[-0.015em]">“{t.quote}”</blockquote>
            <div className="mt-8 flex items-end justify-between gap-3">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-sm opacity-75">Posted on Google</p>
              </div>
              <Stars />
            </div>
          </li>
        ))}
      </ul>
      <Container className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {[{ d: -1, l: 'Previous reviews', I: ArrowLeft }, { d: 1, l: 'Next reviews', I: ArrowRight }].map(({ d, l, I }) => (
            <button key={l} type="button" aria-label={l} onClick={() => move(d)} className="flex size-12 items-center justify-center rounded-full border border-navy/20 transition-colors hover:bg-navy hover:text-ivory">
              <I aria-hidden="true" size={18} />
            </button>
          ))}
        </div>
        <a href={clinic.reviews} target="_blank" rel="noopener noreferrer" className="font-medium text-blue underline underline-offset-4">
          Leave a Google review
        </a>
      </Container>
    </section>
  )
}

// Online booking form is switched off for now; patients book on WhatsApp or by phone.
// To bring it back, render <BookingForm /> (src/components/BookingForm.tsx) in the right column again.
export function BookingSection() {
  const options = [
    {
      href: WHATSAPP_BOOKING,
      external: true,
      icon: MessageCircle,
      title: 'Book on WhatsApp',
      detail: 'Message us your preferred day and time. Our reception will reply to confirm.',
      action: 'Open WhatsApp',
    },
    {
      href: clinic.phoneHref,
      external: false,
      icon: Phone,
      title: 'Call the clinic',
      detail: clinic.phone,
      action: 'Call now',
    },
  ]
  return (
    <section id="book" className="scroll-mt-4 px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="rounded-5xl bg-navy py-16 text-ivory lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <Eyebrow light>Book an Appointment</Eyebrow>
            <h2 className="headline mt-5">Begin with a <span className="accent text-teal-light">conversation.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">
              Send us a message on WhatsApp or give us a call. Our team will find a time that suits you and confirm your appointment.
            </p>
            <div className="mt-10 h-8"><OpenStatus light /></div>
            <dl className="mt-5 max-w-md border-t border-ivory/15">
              {clinic.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-ivory/15 py-4">
                  <dt className="text-ivory/75">{h.days}</dt>
                  <dd className="text-right">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="grid gap-4 self-center lg:col-span-6 lg:col-start-7">
            {options.map(({ href, external, icon: Icon, title, detail, action }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-5 rounded-4xl bg-ivory/[0.06] p-6 ring-1 ring-ivory/15 transition-colors duration-300 hover:bg-ivory/[0.1] sm:p-8"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-teal-light text-navy">
                    <Icon aria-hidden="true" size={24} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-2xl">{title}</span>
                    <span className="mt-1 block leading-relaxed text-ivory/75">{detail}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-teal-light">
                      {action}
                      <ArrowUpRight aria-hidden="true" size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-32">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Reveal><Eyebrow>Visit Our Clinic</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="headline mt-5">In the heart of <span className="accent">DHA Phase 8.</span></h2></Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 border-t border-line">
              <div className="border-b border-line py-5">
                <dt className="text-sm text-teal">Address</dt>
                <dd className="mt-2 text-lg">
                  <address className="not-italic">{clinic.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="text-sm text-teal">Phone</dt>
                <dd className="mt-2 text-lg"><a href={clinic.phoneHref} className="underline-offset-4 hover:underline">{clinic.phone}</a></dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="flex flex-wrap items-center justify-between gap-3 text-sm text-teal">Opening hours <span className="h-8"><OpenStatus /></span></dt>
                <dd className="mt-2 space-y-1">
                  {clinic.hours.map((h) => (
                    <span key={h.days} className="flex justify-between gap-4"><span>{h.days}</span><span className="text-right text-ink">{h.time}</span></span>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={clinic.directions} variant="primary" icon={<MapPin aria-hidden="true" size={18} />}>Get Directions</Button>
              <Button href={WHATSAPP_BOOKING} variant="outline" icon={<MessageCircle aria-hidden="true" size={18} />}>WhatsApp</Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div id="map" className="h-[26rem] overflow-hidden rounded-5xl bg-mist lg:h-full lg:min-h-[36rem]">
            <iframe
              src={clinic.mapEmbed}
              title="Dental Syndicate location on Google Maps"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function VisitNotes() {
  return (
    <Container className="grid gap-8 pb-20 md:grid-cols-3 lg:pb-32">
      {visitNotes.map((n, i) => (
        <Reveal key={n.name} delay={i * 0.06} className="border-t border-navy/20 pt-5">
          <h3 className="text-2xl">{n.name}</h3>
          <p className="mt-3 leading-relaxed text-ink">{n.text}</p>
        </Reveal>
      ))}
    </Container>
  )
}

export function EmergencyBanner() {
  return (
    <Container className="pb-20 lg:pb-32">
      <Reveal className="flex flex-col gap-8 rounded-5xl bg-blue p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-5">
          <Siren aria-hidden="true" size={32} className="mt-1 shrink-0" />
          <div>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.25rem)]">Dental emergency?</h2>
            <p className="mt-3 text-lg text-white/85">Don't wait. Contact us immediately for urgent dental care.</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button href={clinic.phoneHref} variant="light" icon={<Phone aria-hidden="true" size={18} />}>Call Now</Button>
          <Button href={WHATSAPP_EMERGENCY} variant="outline-light" icon={<MessageCircle aria-hidden="true" size={18} />}>WhatsApp Emergency</Button>
        </div>
      </Reveal>
    </Container>
  )
}
