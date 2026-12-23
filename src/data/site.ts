// All clinic content lives here. Everything is taken from the existing website.

export const SITE_URL = 'https://dental-syndicate.vercel.app'

export const clinic = {
  brand: 'Dental Syndicate',
  addressLines: ['131-BWD, Fourth Floor, Commercial Broadway', 'DHA Phase 8, Lahore, 54000'],
  phone: '+92 331 4864899',
  phoneHref: 'tel:+923314864899',
  hours: [
    { days: 'Monday – Saturday', time: '5 PM – 9 PM' },
    { days: 'Sunday', time: 'Closed (emergencies only)' },
  ],
  mapEmbed: 'https://maps.google.com/maps?q=31.50253178783494,74.42939149131098&hl=en&z=15&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=31.50253178783494,74.42939149131098',
  reviews: 'https://www.google.com/search?q=dental+syndicate+lahore#lrd=0x39190f4fe88ee09f:0xf233bcb1f16efcef,1,,,',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/behzaddentalclinic' },
    { label: 'Instagram', href: 'https://www.instagram.com/behzaddentalclinic' },
  ],
}

// Opening schedule in Lahore time, used for the live "Open now" status and the booking slots.
// Keep it in step with clinic.hours above. Days: 0 = Sunday … 6 = Saturday.
export const schedule = { timeZone: 'Asia/Karachi', openHour: 17, closeHour: 21, openDays: [1, 2, 3, 4, 5, 6] }

export const FOUNDED_YEAR = 2014

export const whatsappUrl = (text: string) => `https://wa.me/923314864899?text=${encodeURIComponent(text)}`
export const WHATSAPP_BOOKING = whatsappUrl(
  'Hello! I would like to book an appointment at Dental Syndicate. Please let me know your available slots.',
)
export const WHATSAPP_EMERGENCY = whatsappUrl('EMERGENCY: I need urgent dental care. Please respond immediately.')

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export const trustIndicators = ['20+ Years Experience', '5,000+ Happy Patients', 'Licensed & Certified', 'PHC Registered']

export const services = [
  {
    id: 'general-dentistry',
    name: 'General Dentistry',
    summary: 'Comprehensive oral health care including cleanings, fillings, and preventive treatments.',
    treatments: ['Regular Check-ups', 'Dental Fillings', 'Preventive Care', 'Root Canal Treatment', 'Teeth Whitening', 'Crowns and Bridges'],
    art: 'checkup',
    imageAlt: 'Illustration of a tooth being scanned during a check-up',
  },
  {
    id: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    summary: 'Transform your smile with whitening, veneers, and aesthetic dental procedures.',
    treatments: ['Teeth Whitening', 'Porcelain Veneers', 'Smile Makeover', 'Zirconia Crowns', 'E-Max Crowns'],
    art: 'shade',
    imageAlt: 'Illustration of a dental shade guide fanning out to the brightest shade',
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    summary: 'Straighten your teeth with modern braces and clear aligner solutions.',
    treatments: ['Traditional Metal Braces', 'Ceramic Braces', 'Clear Aligners', 'Bite Correction', 'Interceptive Orthodontics'],
    art: 'align',
    imageAlt: 'Illustration of crooked teeth moving into line along a braces wire',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    summary: 'Permanent tooth replacement solutions with titanium implants and natural-looking crowns.',
    treatments: ['Full Mouth Restoration', 'Implant Crowns'],
    art: 'implant',
    imageAlt: 'Illustration of a titanium implant in the jawbone with a crown settling onto it',
  },
]

export const doctors = [
  {
    slug: 'muhammad-behzad-salahuddin',
    name: 'Professor Dr. Muhammad Behzad Salahuddin',
    shortName: 'Dr. Behzad Salahuddin',
    role: 'Consultant Dental Surgeon',
    credentials: ['BDS', 'MSc (London)', 'FICD (USA)', 'CMT (UHS/Liverpool)'],
    experience: 'Over 22 years of clinical experience',
    image: 'behzad',
    bio: 'Professor Dr. Muhammad Behzad Salahuddin is a Consultant Dental Surgeon at Dental Syndicate, bringing over 22 years of exceptional clinical experience in comprehensive dental care. With advanced international qualifications, he specializes in routine dental procedures like fillings, cleanings, routine endodontics, crown and bridge work and dental implants. He is a certified Fellow of the prestigious International College of Dentists, USA.',
    specialties: ['Dental Implants', 'Restorative Dentistry', 'Full Mouth Rehabilitation', 'Routine Endodontics', 'Painless Tooth Cleanings', 'General Dentistry', 'Oral Pathology'],
    education: ['BDS, University of Health Sciences, Lahore', 'MSc Oral Pathology, University of London', 'FICD, International College of Dentists, USA', 'CMT, UHS / University of Liverpool, UK'],
  },
  {
    slug: 'ehsan-rathore',
    name: 'Dr. Ehsan Rathore',
    shortName: 'Dr. Ehsan Rathore',
    role: 'Associate Professor & Oral Surgeon',
    credentials: ['BDS', 'MCPS (Oral Surgery)', 'FICD (USA)', 'CHPE'],
    experience: '20 years of experience',
    image: 'ehsan',
    bio: 'Dr. Ehsan Rathore is currently serving as an Associate Professor and Head of Department at a dental college in Lahore. He has 20 years of experience and is dedicated to mastering oral diseases through precise diagnosis, effective treatment planning, and skilled intervention. He is a skilled oral surgeon and has performed numerous oral surgical procedures under local anesthesia, which include wisdom tooth surgeries, cyst removal, abscess drainage, implant surgeries and biopsies.',
    specialties: ['Oral Surgery', 'Wisdom Tooth Surgery', 'Implant Surgery', 'Cyst Removal', 'TMJ Disorders', 'Oral Medicine'],
    education: ['BDS, Baqai Medical University, Karachi', 'MCPS Oral Surgery, College of Physicians and Surgeons', 'CHPE, National University of Medical Sciences', 'FICD, International College of Dentists'],
  },
  {
    slug: 'ahmed-kamal-dogar',
    name: 'Dr. Ahmed Kamal Dogar',
    shortName: 'Dr. Ahmed Kamal Dogar',
    role: 'Specialist Orthodontist',
    credentials: ['MSc', 'IMOrth RCS ENG', 'MDPH'],
    experience: '15 years of experience',
    image: 'ahmed',
    bio: 'Dr. Ahmed Kamal Dogar is a Specialist Orthodontist with 15 years of experience. He graduated from The University of Dundee, Scotland UK and pursued his Membership from the Royal College of Surgeons of England, UK. He is well experienced with all kinds of braces, especially ceramic braces and clear aligners/Invisalign. He is particularly focused on treating the patient, not just the teeth, with expertise in correction of malpositioned teeth, treating crooked teeth, correcting the smile line, and matching the smile with facial aesthetics.',
    specialties: ['Orthodontics', 'Ceramic Braces', 'Clear Aligners / Invisalign', 'Hollywood Smile', 'Facial Aesthetics'],
    education: ['Dental Degree, University of Dundee, Scotland UK', 'MSc Orthodontics, University of Dundee, UK', 'IMOrth RCS ENG, Royal College of Surgeons of England', 'MDPH, University of Dundee, UK'],
  },
]
export type Doctor = (typeof doctors)[number]

export const aboutStory = [
  'Welcome to Dental Syndicate, where we are committed to providing exceptional dental care in a comfortable and friendly environment. Equipped with state-of-the-art technology and staffed by experienced dental professionals, we offer comprehensive services to meet all your oral health needs.',
  'Historically, dentistry has been practiced in isolation, where one professional is expected to meet all the patient requirements and expectations. We bring the concept of specialized dental care to Lahore with a panel of full-time and visiting specialists to cater to all types of patient needs.',
  'Our mission is to create beautiful, healthy smiles while ensuring every patient receives personalized attention and care.',
]

export const aboutHighlights = [
  'Specialized dental care',
  'Full-time and visiting specialists',
  'Personalized patient attention',
  'Modern dental facilities',
  'Comprehensive dental treatments',
]

export const mission = {
  intro: 'At Dental Syndicate, our mission is to create healthy, confident smiles through gentle, personalized, and high-quality dental care in a collaborative environment, by taking on board seasoned and experienced consultants from various specialties of dentistry. We are committed to:',
  commitments: [
    'Listening to our patients and understanding their unique needs and concerns.',
    'Using the latest technology and proven techniques for safe and effective treatment.',
    'Ensuring every visit is comfortable, reassuring, and built on trust.',
  ],
  closing: "We don't just treat teeth. We care for the person behind the smile.",
}

export const vision = [
  'To be the dental clinic our community trusts for comprehensive, specialist-driven care, where every patient benefits from a collaborative, multidisciplinary approach. At Dental Syndicate, we bring together experts from different dental specialties to ensure each smile is treated with precision, compassion, and the most suitable treatment plan for individual needs.',
  'We envision a future where patients receive not just treatment, but complete dental solutions, delivered through teamwork, innovation, and a shared commitment to your health, comfort, and confidence.',
]

export const values = [
  { name: 'Collaborative Excellence', text: 'We strive for the highest standards in all aspects of dental care, continuously improving our skills and techniques.' },
  { name: 'Compassion', text: 'We treat every patient with kindness and understanding, ensuring comfort throughout their dental journey.' },
  { name: 'Innovation', text: 'We embrace cutting-edge technology and techniques to provide the most advanced dental treatments available.' },
  { name: 'Integrity', text: 'We maintain honest and transparent relationships with our patients, building trust through ethical practice.' },
]

export const stats = [
  { value: new Date().getFullYear() - FOUNDED_YEAR, suffix: '+', label: 'Years of Excellence', note: `Serving the Lahore community with dedicated dental care since ${FOUNDED_YEAR}` },
  { value: 5000, suffix: '+', label: 'Happy Patients', note: 'Transformed smiles and improved oral health across Pakistan' },
  { value: 99, suffix: '%', label: 'Treatment Success', note: 'Exceptional treatment outcomes with the latest dental technology' },
  { value: 20000, suffix: '+', label: 'Procedures Completed', note: 'From routine care to complex dental implants and reconstructions' },
]

export const technologies = [
  { id: 'scan', name: '3D Digital Scanning', text: 'Advanced intraoral scanners for precise digital impressions and treatment planning.', tag: 'Digital impressions', image: 'surgeryroom1' },
  { id: 'cad', name: 'CAD/CAM Technology', text: 'Computer-aided design and manufacturing for same-day crowns and restorations.', tag: 'Same-day results', image: 'surgeryroom4' },
  { id: 'smile', name: 'Digital Smile Design', text: 'Visualize your perfect smile before treatment with advanced simulation software.', tag: 'Preview results', image: 'surgeryroom2' },
  { id: 'laser', name: 'Laser Dentistry', text: 'Minimally invasive treatments with precision laser technology for faster healing.', tag: 'Minimally invasive', image: 'surgeryroom3' },
]

export const reviewSummary = { rating: 4.9, count: 127 }

export const testimonials = [
  { name: 'Ahmad Hassan', quote: 'Exceptional service! Dr. Behzad Salahuddin is incredibly skilled and made my dental implant procedure completely painless. The clinic is modern, clean, and the staff is very professional. Highly recommend Dental Syndicate for anyone looking for quality dental care in Lahore.' },
  { name: 'Sarah Khan', quote: "Best dental clinic in DHA! The doctors are highly qualified and use the latest technology. My family has been coming here for years and we've always received excellent treatment. The clinic is beautifully designed and very hygienic." },
  { name: 'Muhammad Ali', quote: "Outstanding experience! Dr. Ehsan Rathore provided excellent care for my dental treatment. The clinic's location in Broadway Commercial is convenient and the appointment system is very efficient. Definitely the best dental care in Lahore." },
  { name: 'Fatima Ahmed', quote: "Highly professional dental clinic with state-of-the-art equipment. The doctors explain everything clearly and make sure you're comfortable throughout the procedure. The results exceeded my expectations. Thank you Dental Syndicate!" },
  { name: 'Rizwan Sheikh', quote: 'Exceptional dental care! The clinic is beautifully designed and very clean. Both doctors are highly skilled and gentle. I had my crowns done here and the quality is outstanding. Strongly recommend for anyone seeking premium dental treatment.' },
  { name: 'Nida Malik', quote: "Amazing experience at Dental Syndicate! The staff is very friendly and professional. Dr. Behzad's expertise in prosthodontics is remarkable. The clinic uses advanced technology and maintains high hygiene standards. Five stars!" },
]

export const teamReasons = [
  { name: 'Advanced Training', text: 'Our doctors hold advanced degrees and certifications, ensuring you receive the most current and effective dental treatments available.' },
  { name: 'Technology Integration', text: 'We utilize state-of-the-art dental technology and equipment to provide precise, comfortable, and efficient treatments for all our patients.' },
  { name: 'Patient-Centered Care', text: 'Every treatment plan is personalized to meet your unique needs, ensuring comfortable and effective dental care in a welcoming environment.' },
]

export const visitNotes = [
  { name: 'Easy Parking', text: 'Dedicated parking spaces available for all patients.' },
  { name: 'Public Transport', text: 'Accessible via multiple bus routes and ride-sharing services.' },
  { name: 'Accessibility', text: 'Wheelchair accessible with elevator access to the 4th floor.' },
]

export const faqs = [
  { q: 'What dental services does the clinic offer?', a: 'We offer comprehensive dental services including dental implants, orthodontics, cosmetic dentistry, general dentistry, teeth whitening, dental checkups, emergency dental care, and more.' },
  { q: 'How much do dental implants cost in Lahore?', a: 'Dental implant costs vary based on the number of implants and complexity. Contact us for a personalized consultation and pricing.' },
  { q: 'Do you offer emergency dental services?', a: 'Yes, we provide emergency dental services for urgent dental issues. Contact us immediately for emergency appointments.' },
  { q: 'What are your clinic hours?', a: 'We are open Monday to Saturday, 5 PM – 9 PM. Closed on Sundays, except for emergencies.' },
  { q: 'Do you accept insurance?', a: 'We accept various payment methods including cash, credit cards, and bank transfers. Contact us to discuss insurance options.' },
]

export const galleryCategories = ['All', 'Patient Care', 'Our Facility'] as const
export const gallery = [
  { image: 'doctors-patient1', caption: 'Doctor-Patient Consultation', category: 'Patient Care' },
  { image: 'reception1', caption: 'Reception Area', category: 'Our Facility' },
  { image: 'doctors-patient2', caption: 'Dental Examination', category: 'Patient Care' },
  { image: 'surgeryroom1', caption: 'Surgery Room', category: 'Our Facility' },
  { image: 'doctors-patient3', caption: 'Treatment Session', category: 'Patient Care' },
  { image: 'waitingroom1', caption: 'Waiting Lounge', category: 'Our Facility' },
  { image: 'doctors-patient4', caption: 'Patient Consultation', category: 'Patient Care' },
  { image: 'surgeryroom2', caption: 'Surgical Suite', category: 'Our Facility' },
  { image: 'doctors-patient5', caption: 'Comprehensive Care', category: 'Patient Care' },
  { image: 'reception3', caption: 'Reception Lobby', category: 'Our Facility' },
  { image: 'doctors-patient6', caption: 'Follow-up Care', category: 'Patient Care' },
  { image: 'surgeryroom3', caption: 'Advanced Equipment', category: 'Our Facility' },
  { image: 'doctors-patient7', caption: 'Personalized Care', category: 'Patient Care' },
  { image: 'doctors-patient8', caption: 'Personalized Care', category: 'Patient Care' },
  { image: 'doctors-patient9', caption: 'Personalized Care', category: 'Patient Care' },
]

const DEFAULT_DESCRIPTION =
  'Dental Syndicate, DHA Phase 8, Lahore. Specialist dental implants, orthodontics, cosmetic and general dentistry. Book your appointment today.'

export const seo: Record<string, { title: string; description: string; noindex?: boolean }> = {
  '/': { title: 'Dental Syndicate | Specialist Dental Care in DHA Phase 8, Lahore', description: DEFAULT_DESCRIPTION },
  '/about': { title: 'About | Dental Syndicate, Lahore', description: 'Dental Syndicate brings specialized dental care to Lahore with a panel of full-time and visiting specialists. Our mission, vision and values.' },
  '/doctors': { title: 'Our Doctors | Dental Syndicate, Lahore', description: 'Meet the consultant dental surgeon, oral surgeon and specialist orthodontist at Dental Syndicate, DHA Phase 8, Lahore.' },
  '/gallery': { title: 'Gallery | Dental Syndicate, Lahore', description: 'See patient care and the modern treatment rooms, reception and lounge at Dental Syndicate in DHA Phase 8, Lahore.' },
  '/contact': { title: 'Contact | Dental Syndicate, Lahore', description: 'Visit Dental Syndicate at 131-BWD, Commercial Broadway, DHA Phase 8, Lahore. Call or WhatsApp +92 331 4864899.' },
  '/appointment': { title: 'Book an Appointment | Dental Syndicate, Lahore', description: 'Book a dental appointment at Dental Syndicate, DHA Phase 8, Lahore, on WhatsApp or by phone.' },
  '/privacy': { title: 'Privacy Policy | Dental Syndicate', description: 'How Dental Syndicate handles the information you share through this website.' },
  '/terms': { title: 'Terms of Service | Dental Syndicate', description: 'The terms for using the Dental Syndicate website.' },
  ...Object.fromEntries(
    doctors.map((d) => [
      `/doctors/${d.slug}`,
      { title: `${d.name} | Dental Syndicate`, description: `${d.name}, ${d.role} at Dental Syndicate, Lahore. ${d.credentials.join(', ')}.` },
    ]),
  ),
}

export const notFoundSeo = { title: 'Page Not Found | Dental Syndicate', description: DEFAULT_DESCRIPTION, noindex: true }

export function seoFor(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  return seo[path] ?? notFoundSeo
}
