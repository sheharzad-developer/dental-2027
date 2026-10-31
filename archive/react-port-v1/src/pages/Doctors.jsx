import { Link } from 'react-router-dom'
import useSeo from '../lib/useSeo'

export default function Doctors() {
  useSeo({
    title: "Our Doctors - Behzad Dental Clinic",
  })

  return (
    <>
      {/* Doctors Hero Section - Revolutionary Design */}
      <section className="doctors-hero">
        <div className="doctors-hero-background">
          <div className="doctors-hero-particles"></div>
          <div className="doctors-hero-waves">
            <div className="doctors-wave wave-1"></div>
            <div className="doctors-wave wave-2"></div>
            <div className="doctors-wave wave-3"></div>
          </div>
        </div>
        <div className="doctors-hero-container">
          <div className="doctors-hero-content">
            <div className="doctors-hero-badge">
              <span className="badge-icon">
                👥
              </span>
              {" "}
              <span className="badge-text">
                Expert Medical Team
              </span>
              <div className="badge-glow"></div>
            </div>
            <h1 className="doctors-hero-title">
              <span className="title-line title-line-1">
                Meet Our
              </span>
              {" "}
              <span className="title-line title-line-2">
                Expert Team
              </span>
              <div className="title-underline"></div>
            </h1>
            <p className="doctors-hero-subtitle">
              <span className="subtitle-highlight">
                Experienced Professionals
              </span>
              {" "}
              •
              {" "}
              <span className="subtitle-highlight">
                Advanced Expertise
              </span>
              {" "}
              •
              {" "}
              <span className="subtitle-highlight">
                Compassionate Care
              </span>
            </p>
            <div className="doctors-hero-stats">
              <div className="hero-stat-item">
                <div className="stat-number">
                  3+
                </div>
                <div className="stat-label">
                  Full-time Doctors
                </div>
              </div>
              <div className="hero-stat-item">
                <div className="stat-number">
                  11+
                </div>
                <div className="stat-label">
                  Years Experience
                </div>
              </div>
              <div className="hero-stat-item">
                <div className="stat-number">
                  5000+
                </div>
                <div className="stat-label">
                  Patients Treated
                </div>
              </div>
              <div className="hero-stat-item">
                <div className="stat-number">
                  3
                </div>
                <div className="stat-label">
                  Visiting Consultants
                </div>
              </div>
            </div>
          </div>
          <div className="doctors-hero-visual">
            <div className="team-showcase">
              <div className="team-card card-1">
                <div className="team-icon">
                  🏥
                </div>
                <h4>
                  Board Certified
                </h4>
              </div>
              <div className="team-card card-2">
                <div className="team-icon">
                  🎓
                </div>
                <h4>
                  Advanced Training
                </h4>
              </div>
              <div className="team-card card-3">
                <div className="team-icon">
                  ⭐
                </div>
                <h4>
                  Patient Rated
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Doctors Profiles Section */}
      <section className="doctors-profiles">
        <div className="doctors-profiles-background">
          <div className="profiles-pattern"></div>
        </div>
        <div className="doctors-profiles-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                ⚕️
              </span>
              {" "}
              <span className="badge-text">
                Our Specialists
              </span>
            </div>
            <h2 className="section-title">
              Exceptional Dental Professionals
            </h2>
            <p className="section-subtitle">
              Meet the experienced doctors who will take care of your oral health with precision and compassion
            </p>
          </div>
          {/* Dr. Behzad Salahuddin - Lead Specialist */}
          <div className="doctor-profile-card featured">
            <div className="doctor-card-background">
              <div className="card-glow"></div>
              <div className="card-particles"></div>
            </div>
            <div className="doctor-profile-content">
              <div className="doctor-image-section">
                <div className="doctor-image-container">
                  <div className="doctor-image-glow"></div>
                  <img
                    src="/static/images/DrBehzad.jpeg"
                    alt="Dr. Behzad Salahuddin"
                    className="doctor-image"
                   />
                  <div className="doctor-experience-badge">
                    22+ Years
                  </div>
                </div>
                <div className="doctor-badge">
                  Consultant Dental Surgeon
                </div>
              </div>
              <div className="doctor-info">
                <div className="doctor-header">
                  <div className="doctor-name-section">
                    <h2 className="doctor-name">
                      Professor Dr. Muhammad Behzad Salahuddin
                    </h2>
                    <div className="doctor-credentials">
                      <span className="credential-badge">
                        BDS
                      </span>
                      {" "}
                      <span className="credential-badge">
                        MSc (London)
                      </span>
                      {" "}
                      <span className="credential-badge">
                        FICD (USA)
                      </span>
                      {" "}
                      <span className="credential-badge">
                        CMT (UHS/Liverpool)
                      </span>
                    </div>
                  </div>
                  <div className="doctor-rating">
                    <div className="stars">
                      ⭐⭐⭐⭐⭐
                    </div>
                    <span className="rating-text">
                      5.0 Patient Rating
                    </span>
                  </div>
                </div>
                <p className="doctor-bio">
                  Professor Dr. Muhammad Behzad Salahuddin is a Consultant Dental Surgeon at Dental Syndicate, bringing over 22 years of exceptional clinical experience in comprehensive dental care. With advanced international qualifications, he specializes in routine dental procedures like fillings, cleanings, routine endodontics, crown and bridge work and dental implants. He is a certified Fellow of the prestigious International College of Dentists, USA.
                </p>
                <div className="doctor-highlights">
                  <div className="highlight-section">
                    <h4 className="highlight-title">
                      <span className="highlight-icon">
                        🦷
                      </span>
                      {" "}
                      Specializations
                    </h4>
                    <div className="specialty-tags">
                      <span className="specialty-tag featured">
                        Dental Implants
                      </span>
                      {" "}
                      <span className="specialty-tag featured">
                        {"Crowns & Bridges"}
                      </span>
                      {" "}
                      <span className="specialty-tag featured">
                        Full Mouth Rehabilitation
                      </span>
                      {" "}
                      <span className="specialty-tag">
                        Routine Endodontics
                      </span>
                      {" "}
                      <span className="specialty-tag">
                        Painless Cleanings
                      </span>
                    </div>
                  </div>
                  <div className="highlight-section">
                    <h4 className="highlight-title">
                      <span className="highlight-icon">
                        🎓
                      </span>
                      {" "}
                      Education
                    </h4>
                    <div className="education-summary">
                      <div className="education-item">
                        BDS - University of Health Sciences, Lahore
                      </div>
                      <div className="education-item">
                        MSc Oral Pathology - University of London
                      </div>
                      <div className="education-item">
                        FICD - International College of Dentists, USA
                      </div>
                      <div className="education-item">
                        CMT - UHS/Uni of Liverpool, UK
                      </div>
                    </div>
                  </div>
                </div>
                <div className="doctor-contact-section">
                  <div className="contact-info">
                    <div className="contact-item">
                      <span className="contact-icon">
                        📞
                      </span>
                      {" "}
                      <span className="contact-text">
                        +92 331 4864899
                      </span>
                    </div>
                    <div className="contact-item">
                      <span className="contact-icon">
                        🏥
                      </span>
                      {" "}
                      <span className="contact-text">
                        Dental Syndicate
                      </span>
                    </div>
                  </div>
                  <Link to="/appointment" className="doctor-appointment-btn">
                    <span className="btn-text">
                      Book Consultation
                    </span>
                    {" "}
                    <span className="btn-icon">
                      📅
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {/* Dr. Ehsan Rathore - Dental Specialist */}
          <div className="doctor-profile-card">
            <div className="doctor-card-background">
              <div className="card-glow"></div>
              <div className="card-particles"></div>
            </div>
            <div className="doctor-profile-content">
              <div className="doctor-image-section">
                <div className="doctor-image-container">
                  <div className="doctor-image-glow"></div>
                  <img
                    src="/static/images/Dr.Eshan.png"
                    alt="Dr. Ehsan Rathore"
                    className="doctor-image"
                   />
                  <div className="doctor-experience-badge">
                    20+ Years
                  </div>
                </div>
                <div className="doctor-badge">
                  {"Associate Professor & Oral Surgeon"}
                </div>
              </div>
              <div className="doctor-info">
                <div className="doctor-header">
                  <div className="doctor-name-section">
                    <h2 className="doctor-name">
                      Dr. Ehsan Rathore
                    </h2>
                    <div className="doctor-credentials">
                      <span className="credential-badge">
                        BDS
                      </span>
                      {" "}
                      <span className="credential-badge">
                        MCPS
                      </span>
                      {" "}
                      <span className="credential-badge">
                        CHPE
                      </span>
                      {" "}
                      <span className="credential-badge">
                        FICD
                      </span>
                    </div>
                  </div>
                  <div className="doctor-rating">
                    <div className="stars">
                      ⭐⭐⭐⭐⭐
                    </div>
                    <span className="rating-text">
                      5.0 Patient Rating
                    </span>
                  </div>
                </div>
                <p className="doctor-bio">
                  Dr. Ehsan Rathore, BDS, MCPS, CHPE, FICD, is currently serving as an Associate Professor and Head of Department at a dental college in Lahore. He has 20 years of experience and is dedicated to mastering oral diseases through precise diagnosis, effective treatment planning, and skilled intervention. He is a skilled oral surgeon and has performed numerous oral surgical procedures under local anesthesia which include wisdom tooth surgeries, cyst removal, abscess drainage, implant surgeries, biopsies etc.
                </p>
                <div className="doctor-highlights">
                  <div className="highlight-section">
                    <h4 className="highlight-title">
                      <span className="highlight-icon">
                        🦷
                      </span>
                      {" "}
                      Specializations
                    </h4>
                    <div className="specialty-tags">
                      <span className="specialty-tag featured">
                        Oral Surgery
                      </span>
                      {" "}
                      <span className="specialty-tag featured">
                        Wisdom Tooth Surgery
                      </span>
                      {" "}
                      <span className="specialty-tag featured">
                        Implant Surgery
                      </span>
                      {" "}
                      <span className="specialty-tag">
                        TMJ Disorders
                      </span>
                      {" "}
                      <span className="specialty-tag">
                        Oral Medicine
                      </span>
                    </div>
                  </div>
                  <div className="highlight-section">
                    <h4 className="highlight-title">
                      <span className="highlight-icon">
                        🎓
                      </span>
                      {" "}
                      Education
                    </h4>
                    <div className="education-summary">
                      <div className="education-item">
                        BDS - Baqai Medical University, Karachi
                      </div>
                      <div className="education-item">
                        MCPS Oral Surgery - College of Physicians and Surgeons
                      </div>
                      <div className="education-item">
                        CHPE - National University of Medical Sciences
                      </div>
                      <div className="education-item">
                        FICD - International College of Dentists
                      </div>
                    </div>
                  </div>
                </div>
                <div className="doctor-contact-section">
                  <div className="contact-info">
                    <div className="contact-item">
                      <span className="contact-icon">
                        📞
                      </span>
                      {" "}
                      <span className="contact-text">
                        +92 331 4864899
                      </span>
                    </div>
                    <div className="contact-item">
                      <span className="contact-icon">
                        🏥
                      </span>
                      {" "}
                      <span className="contact-text">
                        Dental Syndicate
                      </span>
                    </div>
                  </div>
                  <Link to="/appointment" className="doctor-appointment-btn">
                    <span className="btn-text">
                      Book Consultation
                    </span>
                    {" "}
                    <span className="btn-icon">
                      📅
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {/* Dr. Ahmed Kamal Dogar - Specialist Orthodontist */}
          <div className="doctor-profile-card">
            <div className="doctor-card-background">
              <div className="card-glow"></div>
              <div className="card-particles"></div>
            </div>
            <div className="doctor-profile-content">
              <div className="doctor-image-section">
                <div className="doctor-image-container">
                  <div className="doctor-image-glow"></div>
                  <img
                    src="/static/images/dr_ahmad.jpeg"
                    alt="Dr. Ahmed Kamal Dogar"
                    className="doctor-image"
                   />
                  <div className="doctor-experience-badge">
                    15+ Years
                  </div>
                </div>
                <div className="doctor-badge">
                  Specialist Orthodontist
                </div>
              </div>
              <div className="doctor-info">
                <div className="doctor-header">
                  <div className="doctor-name-section">
                    <h2 className="doctor-name">
                      Dr. Ahmed Kamal Dogar
                    </h2>
                    <div className="doctor-credentials">
                      <span className="credential-badge">
                        MSc
                      </span>
                      {" "}
                      <span className="credential-badge">
                        IMOrth RCS ENG
                      </span>
                      {" "}
                      <span className="credential-badge">
                        MDPH
                      </span>
                    </div>
                  </div>
                  <div className="doctor-rating">
                    <div className="stars">
                      ⭐⭐⭐⭐⭐
                    </div>
                    <span className="rating-text">
                      5.0 Patient Rating
                    </span>
                  </div>
                </div>
                <p className="doctor-bio">
                  Dr. Ahmed Kamal Dogar is a Specialist Orthodontist with 15 years of immense experience. He graduated from The University of Dundee, Scotland UK and pursued his Membership from the Royal College of Surgeons of England, UK. He is well experienced with all kinds of braces especially ceramic braces and Clear aligners/Invisalign for good smile. He is particularly focused on treating the patients not just the teeth, with expertise in correction of malpositioned teeth, treating crooked teeth, correcting the smile line, and matching smile with facial aesthetics.
                </p>
                <div className="doctor-highlights">
                  <div className="highlight-section">
                    <h4 className="highlight-title">
                      <span className="highlight-icon">
                        🦷
                      </span>
                      {" "}
                      Specializations
                    </h4>
                    <div className="specialty-tags">
                      <span className="specialty-tag featured">
                        Orthodontics
                      </span>
                      {" "}
                      <span className="specialty-tag featured">
                        Ceramic Braces
                      </span>
                      {" "}
                      <span className="specialty-tag featured">
                        Clear Aligners/Invisalign
                      </span>
                      {" "}
                      <span className="specialty-tag featured">
                        Hollywood Smile
                      </span>
                      {" "}
                      <span className="specialty-tag">
                        Facial Aesthetics
                      </span>
                    </div>
                  </div>
                  <div className="highlight-section">
                    <h4 className="highlight-title">
                      <span className="highlight-icon">
                        🎓
                      </span>
                      {" "}
                      Education
                    </h4>
                    <div className="education-summary">
                      <div className="education-item">
                        Dental Degree - University of Dundee, Scotland UK
                      </div>
                      <div className="education-item">
                        MSc Orthodontics - University of Dundee, UK
                      </div>
                      <div className="education-item">
                        IMOrth RCS ENG - Royal College of Surgeons of England
                      </div>
                      <div className="education-item">
                        MDPH - University of Dundee, UK
                      </div>
                    </div>
                  </div>
                </div>
                <div className="doctor-contact-section">
                  <div className="contact-info">
                    <div className="contact-item">
                      <span className="contact-icon">
                        📞
                      </span>
                      {" "}
                      <span className="contact-text">
                        +92 331 4864899
                      </span>
                    </div>
                    <div className="contact-item">
                      <span className="contact-icon">
                        🏥
                      </span>
                      {" "}
                      <span className="contact-text">
                        Dental Syndicate
                      </span>
                    </div>
                  </div>
                  <Link to="/appointment" className="doctor-appointment-btn">
                    <span className="btn-text">
                      Book Consultation
                    </span>
                    {" "}
                    <span className="btn-icon">
                      📅
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Team Excellence Section */}
      <section className="team-excellence">
        <div className="team-excellence-background">
          <div className="excellence-pattern"></div>
          <div className="excellence-particles"></div>
        </div>
        <div className="team-excellence-container full-width">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                🏆
              </span>
              {" "}
              <span className="badge-text">
                Team Excellence
              </span>
            </div>
            <h2 className="section-title">
              Why Choose Our Team?
            </h2>
            <p className="section-subtitle">
              Our doctors combine advanced medical expertise with compassionate patient care
            </p>
          </div>
          <div className="excellence-grid">
            <div className="excellence-card">
              <div className="excellence-icon-container">
                <div className="excellence-icon">
                  🎓
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3 className="excellence-title">
                Advanced Training
              </h3>
              <p className="excellence-description">
                Our doctors hold advanced degrees and certifications, ensuring you receive the most current and effective dental treatments available.
              </p>
              <div className="excellence-features">
                <div className="feature-item">
                  ✓ Board Certified
                </div>
                <div className="feature-item">
                  ✓ Continuing Education
                </div>
                <div className="feature-item">
                  ✓ Latest Techniques
                </div>
              </div>
            </div>
            <div className="excellence-card featured">
              <div className="excellence-icon-container">
                <div className="excellence-icon">
                  🔬
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3 className="excellence-title">
                Technology Integration
              </h3>
              <p className="excellence-description">
                We utilize state-of-the-art dental technology and equipment to provide precise, comfortable, and efficient treatments for all our patients.
              </p>
              <div className="excellence-features">
                <div className="feature-item">
                  ✓ Digital Imaging
                </div>
                <div className="feature-item">
                  ✓ Laser Dentistry
                </div>
                <div className="feature-item">
                  ✓ 3D Planning
                </div>
              </div>
            </div>
            <div className="excellence-card">
              <div className="excellence-icon-container">
                <div className="excellence-icon">
                  ❤️
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3 className="excellence-title">
                Patient-Centered Care
              </h3>
              <p className="excellence-description">
                Every treatment plan is personalized to meet your unique needs, ensuring comfortable and effective dental care in a welcoming environment.
              </p>
              <div className="excellence-features">
                <div className="feature-item">
                  ✓ Personalized Plans
                </div>
                <div className="feature-item">
                  ✓ Comfort Focus
                </div>
                <div className="feature-item">
                  ✓ Clear Communication
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Schedule Consultation Section */}
      <section className="schedule-consultation">
        <div className="consultation-background">
          <div className="consultation-particles">
            <div className="particle particle-1"></div>
            <div className="particle particle-2"></div>
            <div className="particle particle-3"></div>
            <div className="particle particle-4"></div>
            <div className="particle particle-5"></div>
            <div className="particle particle-6"></div>
          </div>
        </div>
        <div className="consultation-container">
          <div className="consultation-content">
            <div className="consultation-header">
              <div className="header-decoration">
                <span className="decoration-line"></span>
                {" "}
                <span className="decoration-dot"></span>
                {" "}
                <span className="decoration-line"></span>
              </div>
              <h2 className="consultation-title">
                <span className="title-line">
                  Ready to Meet Our
                </span>
                {" "}
                <span className="title-highlight">
                  Expert Team?
                </span>
              </h2>
              <p className="consultation-subtitle">
                Schedule a consultation with our experienced dental professionals and discover personalized care that transforms smiles
              </p>
            </div>
            <div className="consultation-benefits">
              <div className="benefit-item" data-aos="fade-up" data-aos-delay="100">
                <div className="benefit-icon-wrapper">
                  <span className="benefit-icon">
                    ✓
                  </span>
                  <div className="icon-glow"></div>
                </div>
                <span className="benefit-text">
                  Comprehensive Consultation
                </span>
                <div className="benefit-hover-effect"></div>
              </div>
              <div className="benefit-item" data-aos="fade-up" data-aos-delay="200">
                <div className="benefit-icon-wrapper">
                  <span className="benefit-icon">
                    ✓
                  </span>
                  <div className="icon-glow"></div>
                </div>
                <span className="benefit-text">
                  Personalized Treatment Plan
                </span>
                <div className="benefit-hover-effect"></div>
              </div>
              <div className="benefit-item" data-aos="fade-up" data-aos-delay="300">
                <div className="benefit-icon-wrapper">
                  <span className="benefit-icon">
                    ✓
                  </span>
                  <div className="icon-glow"></div>
                </div>
                <span className="benefit-text">
                  Expert Recommendations
                </span>
                <div className="benefit-hover-effect"></div>
              </div>
            </div>
            <div className="consultation-actions">
              <Link
                to="/appointment"
                className="consultation-btn primary"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                <div className="btn-background"></div>
                <span className="btn-text">
                  Schedule Appointment
                </span>
                {" "}
                <span className="btn-icon">
                  📅
                </span>
                <div className="btn-glow"></div>
                <div className="btn-ripple"></div>
              </Link>
              {" "}
              <Link
                to="/contact"
                className="consultation-btn secondary"
                data-aos="zoom-in"
                data-aos-delay="500"
              >
                <div className="btn-background"></div>
                <span className="btn-text">
                  Contact Us
                </span>
                {" "}
                <span className="btn-icon">
                  📞
                </span>
                <div className="btn-ripple"></div>
              </Link>
            </div>
            <div className="consultation-stats">
              <div className="stat-item" data-aos="fade-up" data-aos-delay="600">
                <div className="stat-number">
                  500+
                </div>
                <div className="stat-label">
                  Happy Patients
                </div>
              </div>
              <div className="stat-item" data-aos="fade-up" data-aos-delay="700">
                <div className="stat-number">
                  20+
                </div>
                <div className="stat-label">
                  Years Experience
                </div>
              </div>
              <div className="stat-item" data-aos="fade-up" data-aos-delay="800">
                <div className="stat-number">
                  98%
                </div>
                <div className="stat-label">
                  Success Rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
