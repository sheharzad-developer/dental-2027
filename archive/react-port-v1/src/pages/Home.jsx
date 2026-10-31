import { Link } from 'react-router-dom'
import useSeo from '../lib/useSeo'
import ImageZoom from '../components/ImageZoom'
import homeSchemas from './homeSchemas.json'
import pageCss from '../styles/pages/home.css?inline'

export default function Home() {
  useSeo({
    title: "Behzad Dental Clinic - Best Dentist in Lahore | Dental Implants, Orthodontics, Cosmetic Dentistry",
    description: "Leading dental clinic in Lahore offering dental implants, orthodontics, cosmetic dentistry, and comprehensive oral care. Expert dentists with 20+ years experience. Book appointment today.",
    keywords: "best dentist Lahore, dental implants Lahore, orthodontics Lahore, cosmetic dentistry Lahore, dental clinic Lahore, teeth whitening, dental checkup, emergency dentist Lahore",
  })

  return (
    <>
      <style>{pageCss}</style>
      {homeSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ImageZoom />
      {/* Hero Section - Revolutionary Design */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-particles"></div>
          <div className="hero-waves">
            <div className="wave wave-1"></div>
            <div className="wave wave-2"></div>
            <div className="wave wave-3"></div>
          </div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-icon">
                🏥
              </span>
              {" "}
              <span className="badge-text">
                Premium Dental Care
              </span>
              <div className="badge-glow"></div>
            </div>
            <h1 className="hero-title">
              <span className="title-line title-line-1">
                Your Smile,
              </span>
              {" "}
              <span className="title-line title-line-2">
                Our Priority
              </span>
              <div className="title-underline"></div>
            </h1>
            <p className="hero-subtitle">
              <span className="subtitle-highlight">
                Expert Care
              </span>
              {" "}
              •
              {" "}
              <span className="subtitle-highlight">
                Advanced Technology
              </span>
              {" "}
              •
              {" "}
              <span className="subtitle-highlight">
                Healthy Smiles for Life
              </span>
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="stat-number">
                  20+
                </div>
                <div className="stat-label">
                  Years Experience
                </div>
              </div>
              <div className="hero-stat">
                <div className="stat-number">
                  5000+
                </div>
                <div className="stat-label">
                  Happy Patients
                </div>
              </div>
              <div className="hero-stat">
                <div className="stat-number">
                  100%
                </div>
                <div className="stat-label">
                  Success Rate
                </div>
              </div>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <span className="trust-icon">
                  ✓
                </span>
                {" "}
                <span className="trust-text">
                  {"Licensed & Certified"}
                </span>
              </div>
              <div className="trust-item">
                <span className="trust-icon">
                  ✓
                </span>
                {" "}
                <span className="trust-text">
                  Latest Technology
                </span>
              </div>
              <div className="trust-item">
                <span className="trust-icon">
                  ✓
                </span>
                {" "}
                <span className="trust-text">
                  PHC Registered
                </span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-container">
              <div className="hero-image-container">
                <div className="image-glow"></div>
                {/* <img src="/static/images/dr-behzad-large.jpg" alt="Dr. Behzad Salahuddin" class="hero-image"> */}
                <div className="circular-badge badge-1">
                  <div className="badge-icon-circle">
                    🦷
                  </div>
                  <div className="badge-label">
                    Professional Care
                  </div>
                </div>
                <div className="circular-badge badge-2">
                  <div className="badge-icon-circle">
                    ⭐
                  </div>
                  <div className="badge-label">
                    5-Star Rating
                  </div>
                </div>
                <div className="circular-badge badge-3">
                  <div className="badge-icon-circle">
                    🏆
                  </div>
                  <div className="badge-label">
                    Award Winning
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Services Section - Next Level Design */}
      <section className="services">
        <div className="services-background">
          <div className="services-pattern"></div>
        </div>
        <div className="services-header">
          <div className="section-badge">
            <span className="badge-icon">
              ⚡
            </span>
            {" "}
            <span className="badge-text">
              Our Expertise
            </span>
          </div>
          <h2 className="section-title">
            Comprehensive Dental Solutions
          </h2>
          <p className="section-subtitle">
            Advanced treatments tailored to your unique needs with state-of-the-art technology
          </p>
        </div>
        <div className="services-grid full-width">
          <div className="service-card card-premium">
            <div className="service-card-inner">
              <div className="service-header">
                <div className="service-icon-container">
                  <div className="service-icon">
                    🦷
                  </div>
                  <div className="icon-glow"></div>
                </div>
                <div className="service-badge">
                  Most Popular
                </div>
              </div>
              <div className="service-content">
                <h3 className="service-title">
                  General Dentistry
                </h3>
                <p className="service-description">
                  Comprehensive oral health care including cleanings, fillings, and preventive treatments
                </p>
                <div className="service-features">
                  <div className="feature-item">
                    ✓ Regular Check-ups
                  </div>
                  <div className="feature-item">
                    ✓ Dental Fillings
                  </div>
                  <div className="feature-item">
                    ✓ Preventive Care
                  </div>
                  <div className="feature-item">
                    ✓ Root Canal Treatment
                  </div>
                  <div className="feature-item">
                    ✓ Teeth Whitening
                  </div>
                  <div className="feature-item">
                    ✓ Crown and Bridgework
                  </div>
                  <div className="feature-item">
                    {"✓ Simple & Surgical tooth removal"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="service-card">
            <div className="service-card-inner">
              <div className="service-header">
                <div className="service-icon-container">
                  <div className="service-icon">
                    ✨
                  </div>
                  <div className="icon-glow"></div>
                </div>
              </div>
              <div className="service-content">
                <h3 className="service-title">
                  Cosmetic Dentistry
                </h3>
                <p className="service-description">
                  Transform your smile with whitening, veneers, and aesthetic dental procedures
                </p>
                <div className="service-features">
                  <div className="feature-item">
                    ✓ Teeth Whitening
                  </div>
                  <div className="feature-item">
                    ✓ Porcelain Veneers
                  </div>
                  <div className="feature-item">
                    ✓ Smile Makeover
                  </div>
                  <div className="feature-item">
                    ✓ Zirconia Crowns
                  </div>
                  <div className="feature-item">
                    ✓ E-Max Crowns
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="service-card">
            <div className="service-card-inner">
              <div className="service-header">
                <div className="service-icon-container">
                  <img
                    src="/static/images/dental-implants.png"
                    alt="Dental Implants"
                    className="service-icon"
                    style={{ width: "48px", height: "48px" }}
                   />
                  <div className="icon-glow"></div>
                </div>
              </div>
              <div className="service-content">
                <h3 className="service-title">
                  Orthodontics
                </h3>
                <p className="service-description">
                  Straighten your teeth with modern braces and clear aligner solutions
                </p>
                <div className="service-features">
                  <div className="feature-item">
                    ✓ Traditional Metal Braces
                  </div>
                  <div className="feature-item">
                    ✓ Ceramic Braces
                  </div>
                  <div className="feature-item">
                    ✓ Clear Aligners
                  </div>
                  <div className="feature-item">
                    ✓ Bite Correction
                  </div>
                  <div className="feature-item">
                    ✓ Interceptive Orthodontics
                  </div>
                  <div className="feature-item">
                    {"✓ Functional & Habit-breaking Appliances"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="service-card card-featured">
            <div className="service-card-inner">
              <div className="service-header">
                <div className="service-icon-container">
                  <img
                    src="/static/images/dental-implants2.png"
                    alt="Dental Implants"
                    className="service-icon"
                    style={{ width: "48px", height: "48px" }}
                   />
                  <div className="icon-glow"></div>
                </div>
                <div className="service-badge">
                  Specialty
                </div>
              </div>
              <div className="service-content">
                <h3 className="service-title">
                  Dental Implants
                </h3>
                <p className="service-description">
                  Permanent tooth replacement solutions with titanium implants and natural-looking crowns
                </p>
                <div className="service-features">
                  <div className="feature-item">
                    {"✓ Single & Multiple Implants"}
                  </div>
                  <div className="feature-item">
                    ✓ Full Mouth Restoration
                  </div>
                  <div className="feature-item">
                    ✓ Implant Crowns
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Doctors Section */}
      <section className="doctors">
        <div className="doctors-hero">
          <div className="doctors-hero-content">
            <div className="hero-text">
              <span className="hero-badge">
                ✨ Meet Our Expert Team
              </span>
              <h2>
                Exceptional Dental Care
              </h2>
              <p>
                Experience world-class dental treatment with our highly qualified and dedicated professionals
              </p>
            </div>
          </div>
        </div>
        <div className="doctors-showcase">
          {/* Featured Doctor - Large Card */}
          <div className="featured-doctor-card">
            <div className="featured-doctor-overlay"></div>
            <div className="featured-doctor-image">
              <img src="/static/images/DrBehzad.jpeg" alt="Dr. Behzad Salahuddin" />
              <div className="image-overlay"></div>
            </div>
            <div className="featured-doctor-content">
              <div className="featured-badge">
                Consultant Dental Surgeon
              </div>
              <h3>
                Professor Dr. Muhammad Behzad Salahuddin
              </h3>
              <div className="credentials-badge">
                BDS
              </div>
              <div className="credentials-badge">
                MSc (London)
              </div>
              <div className="credentials-badge">
                FICD (USA)
              </div>
              <div className="credentials-badge">
                CMT (UHS/Liverpool)
              </div>
              <p className="featured-description">
                {"Leading Consultant Dental Surgeon with a clinical experience of over 22 years in the field of dentistry. Expertise in Routine Dental Cleanings, Dental Fillings, Routine Endodontics, Implants, Crowns & Bridges, and Full Mouth Rehabilitation. Committed to providing exceptional dental care with advanced qualifications."}
              </p>
              <ul className="specialties-preview">
                <li className="specialty-tag">
                  🦷 Dental Implants
                </li>
                <li className="specialty-tag">
                  {"👑 Crowns & Bridges"}
                </li>
                <li className="specialty-tag">
                  🛠️ Restorative Dentistry
                </li>
                <li className="specialty-tag">
                  🦷 Full Mouth Rehabilitation
                </li>
                <li className="specialty-tag">
                  🩺 Routine Endodontics
                </li>
                <li className="specialty-tag">
                  ✨ Painless tooth cleanings
                </li>
                <li className="specialty-tag">
                  ⚕️ General Dentistry
                </li>
                <li className="specialty-tag">
                  🔬 Oral Pathology
                </li>
              </ul>
              <div className="featured-actions">
                <Link to="/doctors" className="primary-btn">
                  View Full Profile →
                </Link>
                {/* <a href="/appointment" class="secondary-btn">Book Appointment</a> */}
              </div>
            </div>
          </div>
          {/* Secondary Doctor Card */}
          <div className="secondary-doctor-card">
            <div className="card-glow"></div>
            <div className="secondary-doctor-image">
              <img src="/static/images/Dr.Eshan.png" alt="Dr. Ehsan Rathore" />
            </div>
            <div className="secondary-doctor-content">
              <div className="featured-badge">
                {"Associate Professor & Oral Surgeon"}
              </div>
              <div className="doctor-header">
                <h4>
                  Dr. Ehsan Rathore
                </h4>
                <h3>
                  Associate Professor
                </h3>
                <div className="credentials-badge">
                  BDS
                </div>
                <div className="credentials-badge">
                  MCPS (Oral Surgery)
                </div>
                <div className="credentials-badge">
                  FICD (USA)
                </div>
                <div className="credentials-badge">
                  CHPE
                </div>
              </div>
              <p className="secondary-description">
                Dedicated Consultant Oral Surgeon with an experience of over 20 years, providing comprehensive surgical dental care with advanced qualifications.
              </p>
              <ul className="specialties-preview">
                <li className="specialty-tag">
                  ⚕️ Oral Surgery
                </li>
                <li className="specialty-tag">
                  🦷 Wisdom Tooth Surgery
                </li>
                <li className="specialty-tag">
                  🔧 Implant Surgery
                </li>
                <li className="specialty-tag">
                  {"👑 Crowns & Bridges"}
                </li>
                <li className="specialty-tag">
                  🩺 Cyst Removal
                </li>
                <li className="specialty-tag">
                  💊 Oral Medicine
                </li>
              </ul>
              <Link to="/doctors" className="primary-btn">
                View Full Profile →
              </Link>
            </div>
          </div>
          {/* Third Doctor Card */}
          <div className="secondary-doctor-card">
            <div className="card-glow"></div>
            <div className="secondary-doctor-image">
              <img src="/static/images/dr_ahmad.jpeg" alt="Dr. Ahmed Kamal Dogar" />
            </div>
            <div className="secondary-doctor-content">
              <div className="featured-badge">
                Specialist Orthodontist
              </div>
              <div className="doctor-header">
                <h4>
                  Dr. Ahmed Kamal Dogar
                </h4>
                <h3>
                  Specialist Orthodontist
                </h3>
                <div className="credentials-badge">
                  BDS
                </div>
                <div className="credentials-badge">
                  FCPS (Oral Surgery)
                </div>
              </div>
              <p className="secondary-description">
                Experienced Specialist Orthodontist specializing in Orthodontics, providing comprehensive dental care with a blend of traditional and modern techniques like Braces, Invisalign, Clear Aligners. He also possesses an interest and international experience in providing Esthetic Dental Treatments.
              </p>
              <ul className="specialties-preview">
                <li className="specialty-tag">
                  🦷 Orthodontics
                </li>
                <li className="specialty-tag">
                  ✨ Ceramic Braces
                </li>
                <li className="specialty-tag">
                  💎 Clear Aligners/Invisalign
                </li>
                <li className="specialty-tag">
                  🌟 Hollywood Smile
                </li>
                <li className="specialty-tag">
                  🔄 Crooked Teeth Correction
                </li>
                <li className="specialty-tag">
                  😊 Smile Line Correction
                </li>
                <li className="specialty-tag">
                  💫 Facial Aesthetics
                </li>
                <li className="specialty-tag">
                  🎯 Invisalign
                </li>
              </ul>
              <Link to="/doctors" className="primary-btn">
                View Full Profile →
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Quick Actions Section - Full Width */}
      <section className="quick-actions-section">
        <div className="quick-actions-section-content">
          <div className="quick-actions-section-header">
            <h3>
              Get Started Today
            </h3>
            <p>
              Choose your path to a healthier, more beautiful smile with our comprehensive dental care options
            </p>
          </div>
          <div className="quick-actions-grid">
            <Link to="/appointment" className="quick-action-card">
              <span className="quick-action-icon">
                🚨
              </span>
              <h4 className="quick-action-title">
                Emergency Care
              </h4>
              <p className="quick-action-description">
                Urgent dental issues requiring immediate attention. We're here when you need us most.
              </p>
              <span className="quick-action-btn">
                Get Emergency Care →
              </span>
            </Link>
            {" "}
            <Link to="/appointment" className="quick-action-card">
              <span className="quick-action-icon">
                💬
              </span>
              <h4 className="quick-action-title">
                Book Consultation
              </h4>
              <p className="quick-action-description">
                Schedule a comprehensive dental check-up and consultation with our expert team.
              </p>
              <span className="quick-action-btn">
                Book Consultation →
              </span>
            </Link>
            {" "}
            <Link to="/contact" className="quick-action-card">
              <span className="quick-action-icon">
                📍
              </span>
              <h4 className="quick-action-title">
                Visit Our Clinic
              </h4>
              <p className="quick-action-description">
                Experience our state-of-the-art facility at Dental Syndicate, Broadway Commercial.
              </p>
              <span className="quick-action-btn">
                Get Directions →
              </span>
            </Link>
            {" "}
            <Link to="/doctors" className="quick-action-card">
              <span className="quick-action-icon">
                👨‍⚕️
              </span>
              <h4 className="quick-action-title">
                Meet Our Team
              </h4>
              <p className="quick-action-description">
                Learn more about our highly qualified and experienced dental professionals.
              </p>
              <span className="quick-action-btn">
                View Team →
              </span>
            </Link>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="about">
        <div className="about-container">
          <h2>
            About Dental Syndicate
          </h2>
          <p className="about-text">
            Welcome to Dental Syndicate, where we are committed to providing exceptional dental care in a comfortable and friendly environment. Equipped with state-of-the-art technology and staffed by experienced dental professionals, we offer comprehensive services to meet all your oral health needs. Historically, Dentistry has been practiced in isolation where one professional is expected to meet all the patient requirements and expectations. We bring the concept of specialized dental care to Lahore with a panel of full-time and visiting specialists to cater to all types of patient needs. Our mission is to create beautiful, healthy smiles while ensuring every patient receives personalized attention and care.
          </p>
        </div>
      </section>
      {/* Statistics Section - Spectacular Upgrade */}
      <section className="statistics">
        <div className="stats-background">
          <div className="stats-particles"></div>
          <div className="stats-waves">
            <div className="stat-wave wave-1"></div>
            <div className="stat-wave wave-2"></div>
          </div>
        </div>
        <div className="stats-content">
          <div className="stats-header">
            <div className="section-badge">
              <span className="badge-icon">
                📊
              </span>
              {" "}
              <span className="badge-text">
                Our Impact
              </span>
            </div>
            <h2 className="section-title">
              Trusted by Thousands
            </h2>
            <p className="section-subtitle">
              Numbers that speak for our commitment to excellence in dental care
            </p>
          </div>
          <div className="stats-grid">
            <div className="stat-card stat-primary">
              <div className="stat-card-inner">
                <div className="stat-icon-container">
                  <div className="stat-icon">
                    🏆
                  </div>
                  <div className="stat-glow"></div>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-target="11">
                    0
                  </h3>
                  <div className="stat-suffix">
                    +
                  </div>
                </div>
                <p className="stat-label">
                  Years of Excellence
                </p>
                <div className="stat-description">
                  Serving the Lahore community with dedicated dental care since 2014
                </div>
              </div>
              <div className="stat-progress">
                <div className="progress-bar" data-width="95%"></div>
              </div>
            </div>
            <div className="stat-card stat-featured">
              <div className="stat-card-inner">
                <div className="stat-icon-container">
                  <div className="stat-icon">
                    😊
                  </div>
                  <div className="stat-glow"></div>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-target="5000">
                    0
                  </h3>
                  <div className="stat-suffix">
                    +
                  </div>
                </div>
                <p className="stat-label">
                  Happy Patients
                </p>
                <div className="stat-description">
                  Transformed smiles and improved oral health across Pakistan
                </div>
              </div>
              <div className="stat-progress">
                <div className="progress-bar" data-width="100%"></div>
              </div>
            </div>
            <div className="stat-card stat-success">
              <div className="stat-card-inner">
                <div className="stat-icon-container">
                  <div className="stat-icon">
                    ✅
                  </div>
                  <div className="stat-glow"></div>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-target="99">
                    0
                  </h3>
                  <div className="stat-suffix">
                    %
                  </div>
                </div>
                <p className="stat-label">
                  Success Rate
                </p>
                <div className="stat-description">
                  Exceptional treatment outcomes with the latest dental technology
                </div>
              </div>
              <div className="stat-progress">
                <div className="progress-bar" data-width="99%"></div>
              </div>
            </div>
            <div className="stat-card stat-expertise">
              <div className="stat-card-inner">
                <div className="stat-icon-container">
                  <div className="stat-icon">
                    🦷
                  </div>
                  <div className="stat-glow"></div>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-target="20000">
                    0
                  </h3>
                  <div className="stat-suffix">
                    +
                  </div>
                </div>
                <p className="stat-label">
                  Procedures Completed
                </p>
                <div className="stat-description">
                  From routine care to complex dental implants and reconstructions
                </div>
              </div>
              <div className="stat-progress">
                <div className="progress-bar" data-width="90%"></div>
              </div>
            </div>
          </div>
          <div className="stats-achievements">
            <div className="achievement-item">
              <div className="achievement-icon">
                🏅
              </div>
              <div className="achievement-text">
                PHC Certified
              </div>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">
                ⭐
              </div>
              <div className="achievement-text">
                5-Star Rated
              </div>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">
                🔬
              </div>
              <div className="achievement-text">
                Advanced Technology
              </div>
            </div>
            <div className="achievement-item">
              <div className="achievement-icon">
                ❤️
              </div>
              <div className="achievement-text">
                Patient Focused
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Patient Testimonials Section */}
      {/* Advanced Features Section */}
      <section className="advanced-features">
        <div className="advanced-features-background">
          <div className="advanced-particles"></div>
          <div className="advanced-pattern"></div>
        </div>
        <div className="advanced-features-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                🚀
              </span>
              {" "}
              <span className="badge-text">
                Advanced Technology
              </span>
            </div>
            <h2 className="section-title">
              Cutting-Edge Dental Solutions
            </h2>
            <p className="section-subtitle">
              Experience the future of dental care with our state-of-the-art technology and innovative treatments
            </p>
          </div>
          <div className="advanced-features-grid">
            <div className="feature-card advanced-card">
              <div className="feature-icon-container">
                <div className="feature-icon">
                  🔬
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                3D Digital Scanning
              </h3>
              <p>
                Advanced intraoral scanners for precise digital impressions and treatment planning
              </p>
              <div className="feature-highlight">
                99.9% Accuracy
              </div>
            </div>
            <div className="feature-card advanced-card">
              <div className="feature-icon-container">
                <div className="feature-icon">
                  💎
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                CAD/CAM Technology
              </h3>
              <p>
                Computer-aided design and manufacturing for same-day crowns and restorations
              </p>
              <div className="feature-highlight">
                Same Day Results
              </div>
            </div>
            <div className="feature-card advanced-card">
              <div className="feature-icon-container">
                <div className="feature-icon">
                  📱
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                Digital Smile Design
              </h3>
              <p>
                Visualize your perfect smile before treatment with advanced simulation software
              </p>
              <div className="feature-highlight">
                Preview Results
              </div>
            </div>
            <div className="feature-card advanced-card">
              <div className="feature-icon-container">
                <div className="feature-icon">
                  🦷
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                Laser Dentistry
              </h3>
              <p>
                Minimally invasive treatments with precision laser technology for faster healing
              </p>
              <div className="feature-highlight">
                Pain-Free Treatment
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Google Reviews Section */}
      <section className="google-reviews">
        <div className="reviews-background">
          <div className="reviews-particles"></div>
          <div className="reviews-pattern"></div>
        </div>
        <div className="google-reviews-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                ⭐
              </span>
              {" "}
              <span className="badge-text">
                Patient Reviews
              </span>
            </div>
            <h2 className="section-title">
              What Our Patients Say
            </h2>
            <p className="section-subtitle">
              Real reviews from real patients who trust Dental Syndicate with their smiles
            </p>
            <div className="google-rating-summary">
              <div className="google-logo">
                <div className="google-icon">
                  G
                </div>
                <span className="google-text">
                  Google
                </span>
              </div>
              <div className="rating-display">
                <div className="stars-large">
                  ⭐⭐⭐⭐⭐
                </div>
                <div className="rating-info">
                  <span className="rating-number">
                    4.9
                  </span>
                  {" "}
                  <span className="rating-text">
                    out of 5 based on 127 reviews
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="reviews-grid">
            <div className="review-card featured">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    <span className="avatar-initial">
                      A
                    </span>
                  </div>
                  <div className="reviewer-details">
                    <h4 className="reviewer-name">
                      Ahmad Hassan
                    </h4>
                    <p className="review-date">
                      2 weeks ago
                    </p>
                  </div>
                </div>
                <div className="review-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <div className="review-content">
                <p className="review-text">
                  "Exceptional service! Dr. Behzad Salahuddin is incredibly skilled and made my dental implant procedure completely painless. The clinic is modern, clean, and the staff is very professional. Highly recommend Dental Syndicate for anyone looking for quality dental care in Lahore."
                </p>
              </div>
              <div className="review-footer">
                <span className="google-badge">
                  Posted on Google
                </span>
              </div>
            </div>
            <div className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    <span className="avatar-initial">
                      S
                    </span>
                  </div>
                  <div className="reviewer-details">
                    <h4 className="reviewer-name">
                      Sarah Khan
                    </h4>
                    <p className="review-date">
                      1 month ago
                    </p>
                  </div>
                </div>
                <div className="review-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <div className="review-content">
                <p className="review-text">
                  "Best dental clinic in DHA! The doctors are highly qualified and use the latest technology. My family has been coming here for years and we've always received excellent treatment. The clinic is beautifully designed and very hygienic."
                </p>
              </div>
              <div className="review-footer">
                <span className="google-badge">
                  Posted on Google
                </span>
              </div>
            </div>
            <div className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    <span className="avatar-initial">
                      M
                    </span>
                  </div>
                  <div className="reviewer-details">
                    <h4 className="reviewer-name">
                      Muhammad Ali
                    </h4>
                    <p className="review-date">
                      3 weeks ago
                    </p>
                  </div>
                </div>
                <div className="review-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <div className="review-content">
                <p className="review-text">
                  "Outstanding experience! Dr. Ehsan Rathore provided excellent care for my dental treatment. The clinic's location in Broadway Commercial is convenient and the appointment system is very efficient. Definitely the best dental care in Lahore."
                </p>
              </div>
              <div className="review-footer">
                <span className="google-badge">
                  Posted on Google
                </span>
              </div>
            </div>
            <div className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    <span className="avatar-initial">
                      F
                    </span>
                  </div>
                  <div className="reviewer-details">
                    <h4 className="reviewer-name">
                      Fatima Ahmed
                    </h4>
                    <p className="review-date">
                      2 months ago
                    </p>
                  </div>
                </div>
                <div className="review-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <div className="review-content">
                <p className="review-text">
                  "Highly professional dental clinic with state-of-the-art equipment. The doctors explain everything clearly and make sure you're comfortable throughout the procedure. The results exceeded my expectations. Thank you Dental Syndicate!"
                </p>
              </div>
              <div className="review-footer">
                <span className="google-badge">
                  Posted on Google
                </span>
              </div>
            </div>
            <div className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    <span className="avatar-initial">
                      R
                    </span>
                  </div>
                  <div className="reviewer-details">
                    <h4 className="reviewer-name">
                      Rizwan Sheikh
                    </h4>
                    <p className="review-date">
                      1 month ago
                    </p>
                  </div>
                </div>
                <div className="review-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <div className="review-content">
                <p className="review-text">
                  "Exceptional dental care! The clinic is beautifully designed and very clean. Both doctors are highly skilled and gentle. I had my crowns done here and the quality is outstanding. Strongly recommend for anyone seeking premium dental treatment."
                </p>
              </div>
              <div className="review-footer">
                <span className="google-badge">
                  Posted on Google
                </span>
              </div>
            </div>
            <div className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    <span className="avatar-initial">
                      N
                    </span>
                  </div>
                  <div className="reviewer-details">
                    <h4 className="reviewer-name">
                      Nida Malik
                    </h4>
                    <p className="review-date">
                      2 weeks ago
                    </p>
                  </div>
                </div>
                <div className="review-stars">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <div className="review-content">
                <p className="review-text">
                  "Amazing experience at Dental Syndicate! The staff is very friendly and professional. Dr. Behzad's expertise in prosthodontics is remarkable. The clinic uses advanced technology and maintains high hygiene standards. Five stars!"
                </p>
              </div>
              <div className="review-footer">
                <span className="google-badge">
                  Posted on Google
                </span>
              </div>
            </div>
          </div>
          <div className="reviews-cta">
            <div className="reviews-cta-content">
              <h3>
                Share Your Experience
              </h3>
              <p>
                Help others discover quality dental care by leaving a review
              </p>
              <div className="reviews-cta-buttons">
                <a
                  href="https://www.google.com/search?q=dental+syndicate+lahore#lrd=0x39190f4fe88ee09f:0xf233bcb1f16efcef,1,,,"
                  target="_blank"
                  className="google-review-btn"
                >
                  <span className="btn-icon">
                    ⭐
                  </span>
                  {" "}
                  <span className="btn-text">
                    Leave a Google Review
                  </span>
                </a>
                {" "}
                <Link to="/appointment" className="appointment-btn">
                  <span className="btn-text">
                    Book Appointment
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
      </section>
      {/* Modal Styles */}
      {/* Modal JavaScript */}
      {/* SEO Structured Data */}
    </>
  )
}
