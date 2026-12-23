import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import {
  AboutSplit,
  BookingSection,
  ContactSection,
  DoctorCard,
  EmergencyBanner,
  Hero,
  Services,
  Stats,
  Team,
  Technology,
  Testimonials,
  VisitNotes,
} from '../components/sections'
import { Button, Container, Eyebrow, Img, JsonLd, PageHero, ParallaxImg, Reveal, type ImageName } from '../components/ui'
import { clinic, doctors, faqs, gallery, galleryCategories, mission, SITE_URL, teamReasons, values, vision } from '../data/site'

export function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Team />
      <AboutSplit />
      <Stats />
      <Technology />
      <Testimonials />
      <BookingSection />
      <ContactSection />
    </>
  )
}

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Dental Syndicate"
        title={<>Where advanced technology meets <span className="accent text-blue">compassionate specialist care.</span></>}
      />
      <Container>
        <ParallaxImg name="waitingroom1" alt="The patient lounge at Dental Syndicate" sizes="100vw" priority wrapperClassName="aspect-[16/10] rounded-5xl lg:aspect-[21/10]" />
      </Container>
      <AboutSplitless />
      <section className="bg-white py-20 lg:py-32">
        <Container>
          <Reveal><Eyebrow>Core Values</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="headline mt-5">What we <span className="accent">stand for.</span></h2></Reveal>
          <ol className="mt-14">
            {values.map((v, i) => (
              <li key={v.name} className="border-t border-line">
                <Reveal className="grid gap-3 py-8 lg:grid-cols-12 lg:items-baseline">
                  <span className="accent text-3xl text-teal lg:col-span-1">0{i + 1}</span>
                  <h3 className="text-[clamp(1.7rem,3vw,2.75rem)] lg:col-span-5">{v.name}</h3>
                  <p className="max-w-xl text-lg leading-relaxed text-ink lg:col-span-5 lg:col-start-8">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <AboutSplit />
      <Stats />
      <Technology />
      <EndCta />
    </>
  )
}

function AboutSplitless() {
  return (
    <section className="py-20 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="text-[clamp(2.2rem,4vw,3.75rem)]">Our <span className="accent text-blue">Mission</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-ink">{mission.intro}</p>
          <ul className="mt-6 border-t border-line">
            {mission.commitments.map((c) => <li key={c} className="border-b border-line py-4 leading-relaxed">{c}</li>)}
          </ul>
          <p className="accent mt-7 text-3xl leading-tight">{mission.closing}</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:mt-32">
          <h2 className="text-[clamp(2.2rem,4vw,3.75rem)]">Our <span className="accent text-blue">Vision</span></h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink">
            {vision.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function EndCta() {
  return (
    <section className="py-20 lg:py-32">
      <Container className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="headline max-w-3xl">Ready to experience <span className="accent text-blue">excellence?</span></h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/appointment" variant="blue">Book Appointment</Button>
          <Button to="/contact" variant="outline">Contact Us</Button>
        </div>
      </Container>
    </section>
  )
}

export function Doctors() {
  return (
    <>
      <PageHero
        eyebrow="Our Specialists"
        title={<>Exceptional dental <span className="accent text-blue">professionals.</span></>}
        intro="Meet the experienced doctors who will take care of your oral health with precision and compassion."
      />
      <Container className="grid gap-6 pb-20 md:grid-cols-2 lg:grid-cols-3 lg:pb-32">
        {doctors.map((doctor, i) => (
          <Reveal
            key={doctor.slug}
            delay={i * 0.08}
            // On tablets (2 columns), center an odd last card instead of leaving a gap beside it
            className={i === doctors.length - 1 && doctors.length % 2 === 1 ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:mx-0 lg:w-auto' : ''}
          >
            <DoctorCard doctor={doctor} headingLevel={2} sizes="(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw" />
          </Reveal>
        ))}
      </Container>
      <section className="bg-navy py-20 text-ivory lg:py-28">
        <Container>
          <Eyebrow light>Team Excellence</Eyebrow>
          <h2 className="headline mt-5">Why choose <span className="accent text-teal-light">our team?</span></h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {teamReasons.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.06} className="border-t border-ivory/20 pt-5">
                <h3 className="text-2xl">{r.name}</h3>
                <p className="mt-3 leading-relaxed text-ivory/75">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <EndCta />
    </>
  )
}

export function DoctorProfile() {
  const { slug } = useParams()
  const doctor = doctors.find((d) => d.slug === slug)
  if (!doctor) return <NotFound />
  const others = doctors.filter((d) => d !== doctor)
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Person',
              name: doctor.name,
              jobTitle: doctor.role,
              description: doctor.bio,
              url: `${SITE_URL}/doctors/${doctor.slug}`,
              image: `${SITE_URL}/images/${doctor.image}-480.webp`,
              honorificSuffix: doctor.credentials.join(', '),
              knowsAbout: doctor.specialties,
              worksFor: { '@id': `${SITE_URL}/#clinic`, '@type': 'Dentist', name: clinic.brand, telephone: clinic.phone },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Doctors', item: `${SITE_URL}/doctors` },
                { '@type': 'ListItem', position: 3, name: doctor.shortName, item: `${SITE_URL}/doctors/${doctor.slug}` },
              ],
            },
          ],
        }}
      />
      <Container className="pt-32 pb-20 sm:pt-40 lg:pb-32">
        <Link to="/doctors" className="group inline-flex items-center gap-2 text-ink">
          <ArrowLeft aria-hidden="true" size={18} className="transition-transform group-hover:-translate-x-1" /> All doctors
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="aspect-[4/5] overflow-hidden rounded-5xl bg-mist">
              <Img name={doctor.image as ImageName} alt={`Portrait of ${doctor.name}`} sizes="(min-width: 1024px) 42vw, 100vw" priority className="object-top" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>{doctor.role}</Eyebrow>
            <h1 className="headline mt-5 !text-[clamp(2.5rem,5vw,4.5rem)]">{doctor.name}</h1>
            <ul className="mt-7 flex flex-wrap gap-2">
              {doctor.credentials.map((c) => <li key={c} className="rounded-full border border-navy/20 px-4 py-1.5 text-sm">{c}</li>)}
            </ul>
            <p className="mt-4 font-medium text-teal">{doctor.experience}</p>
            <p className="mt-8 text-lg leading-relaxed text-ink">{doctor.bio}</p>
            <h2 className="mt-12 text-3xl">Specializations</h2>
            <ul className="mt-4 border-t border-line">
              {doctor.specialties.map((s) => <li key={s} className="border-b border-line py-3">{s}</li>)}
            </ul>
            <h2 className="mt-12 text-3xl">Education</h2>
            <ul className="mt-4 border-t border-line">
              {doctor.education.map((s) => <li key={s} className="border-b border-line py-3">{s}</li>)}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button to="/appointment" variant="blue">Book Consultation</Button>
              <Button href={clinic.phoneHref} variant="outline">{clinic.phone}</Button>
            </div>
          </div>
        </div>
      </Container>
      <section className="bg-white py-20">
        <Container>
          <h2 className="text-4xl">Also on the team</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:max-w-4xl">
            {others.map((d) => <DoctorCard key={d.slug} doctor={d} sizes="(min-width: 768px) 40vw, 100vw" />)}
          </div>
        </Container>
      </section>
    </>
  )
}

export function Gallery() {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>('All')
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const items = gallery.filter((g) => category === 'All' || g.category === category)
  const open = index !== null

  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (open && !node.open) node.showModal()
    if (!open && node.open) node.close()
  }, [open])

  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length))
  const current = index !== null ? items[index] : null

  return (
    <>
      <PageHero
        eyebrow="Our Gallery"
        title={<>Inside <span className="accent text-blue">Dental Syndicate.</span></>}
        intro="A look at patient care and our modern facility in DHA Phase 8."
      >
        <div role="group" aria-label="Filter gallery" className="mt-9 flex flex-wrap gap-2">
          {galleryCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
              className={`min-h-11 rounded-full px-5 transition-colors ${c === category ? 'bg-navy text-ivory' : 'border border-navy/20 hover:border-navy'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </PageHero>

      <Container className="pb-20 lg:pb-32">
        <motion.ul layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence initial={false}>
            {items.map((item, i) => (
              <motion.li key={item.image} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-4 break-inside-avoid">
                <button type="button" onClick={() => setIndex(i)} className="group relative block w-full overflow-hidden rounded-4xl">
                  <Img
                    name={item.image as ImageName}
                    alt={item.caption}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    className="!h-auto transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]"
                  />
                  <span aria-hidden="true" className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between rounded-full bg-white/95 py-2 pr-2 pl-4 text-sm font-medium opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {item.caption}
                    <Plus aria-hidden="true" size={16} />
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Container>

      <dialog
        ref={dialog}
        aria-label="Image viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === dialog.current) setIndex(null)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-3 text-ivory sm:p-6"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between">
              <p aria-live="polite" className="text-sm">{index! + 1} / {items.length}: {current.caption}</p>
              <button type="button" aria-label="Close image viewer" onClick={() => setIndex(null)} className="flex size-12 items-center justify-center rounded-full bg-ivory/15 hover:bg-ivory/25">
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            <div className="relative mt-3 min-h-0 flex-1">
              {/* Img picks from the sizes that exist for each photo, so no image asks for a missing file */}
              <div key={current.image} className="fade-up h-full" style={{ animationDuration: '.5s' }}>
                <Img name={current.image as ImageName} alt={current.caption} sizes="100vw" priority className="mx-auto rounded-3xl !object-contain" />
              </div>
              <button type="button" aria-label="Previous image" onClick={() => step(-1)} className="absolute top-1/2 left-0 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-navy">
                <ArrowLeft aria-hidden="true" size={20} />
              </button>
              <button type="button" aria-label="Next image" onClick={() => step(1)} className="absolute top-1/2 right-0 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-navy">
                <ArrowRight aria-hidden="true" size={20} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <PageHero
        eyebrow="Let's Connect"
        title={<>Get in touch <span className="accent text-blue">with excellence.</span></>}
        intro="Ready to transform your smile? Connect with our expert team and begin your journey to exceptional dental care."
      />
      <div className="-mt-20 lg:-mt-24"><ContactSection /></div>
      <VisitNotes />
      <EmergencyBanner />
      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-12">
          <h2 className="headline lg:col-span-5">Common <span className="accent">questions.</span></h2>
          <ul className="border-t border-line lg:col-span-6 lg:col-start-7">
            {faqs.map((f, i) => (
              <li key={f.q} className="border-b border-line">
                <h3 style={{ letterSpacing: 0, lineHeight: 1.3 }}>
                  <button
                    type="button"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium"
                  >
                    {f.q}
                    <Plus aria-hidden="true" size={20} className={`shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`} />
                  </button>
                </h3>
                <div className={`grid transition-[grid-template-rows] duration-300 ${openFaq === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className={`overflow-hidden leading-relaxed text-ink ${openFaq === i ? 'pb-5' : 'invisible'}`}>{f.a}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}

export function Appointment() {
  return (
    <>
      <PageHero
        eyebrow="Book Your Appointment"
        title={<>Schedule your <span className="accent text-blue">visit.</span></>}
        intro="We're here to help you achieve your best smile. Message us on WhatsApp or call, and our team will arrange a time with you."
      />
      <BookingSection />
      <div className="pt-20 lg:pt-32"><EmergencyBanner /></div>
    </>
  )
}

function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow={clinic.brand} title={title} />
      <Container className="pb-24">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink [&_h2]:mt-10 [&_h2]:text-3xl [&_h2]:text-navy">{children}</div>
      </Container>
    </>
  )
}

export function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <h2>What we collect</h2>
      <p>This website doesn't collect personal details through forms. When you contact us on WhatsApp or by phone to book an appointment, we receive the details you choose to share, such as your name, phone number and preferred time.</p>
      <h2>How we use it</h2>
      <p>We use these details only to respond to you and arrange your care.</p>
      <h2>AI assistant</h2>
      <p>The website assistant is powered by Anthropic's Claude. What you type is sent to Anthropic to generate a reply, and the clinic doesn't save your chat. Please don't enter personal or medical details.</p>
      <h2>Third-party services</h2>
      <p>The contact page shows an embedded Google Map. Links to WhatsApp, Google and social media take you to those services, whose own privacy policies apply.</p>
      <h2>Your choices</h2>
      <p>To ask about, correct or remove your details, call us on {clinic.phone} or visit the clinic.</p>
    </LegalPage>
  )
}

export function Terms() {
  return (
    <LegalPage title="Terms of Service">
      <h2>General information</h2>
      <p>This website provides general information about {clinic.brand} and is not a substitute for a professional dental examination or advice.</p>
      <h2>Appointments</h2>
      <p>Appointments are booked on WhatsApp or by phone. An appointment is confirmed only when our team confirms it with you.</p>
      <h2>AI assistant</h2>
      <p>The website assistant is an AI that gives general information. It can make mistakes and isn't dental advice, so please confirm important details with the clinic.</p>
      <h2>Emergencies</h2>
      <p>For urgent care, call {clinic.phone} directly rather than sending a message.</p>
      <h2>Website content</h2>
      <p>The text and images on this website belong to {clinic.brand} and may not be reused without permission.</p>
    </LegalPage>
  )
}

export function NotFound() {
  return (
    <PageHero eyebrow="404" title={<>This page <span className="accent text-blue">isn't here.</span></>} intro="The page may have moved. Let's get you back on track.">
      <Button to="/" variant="primary" className="mt-9">Return home</Button>
    </PageHero>
  )
}
