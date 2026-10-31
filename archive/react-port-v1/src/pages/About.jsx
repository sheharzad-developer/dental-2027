import { Link } from 'react-router-dom'
import useSeo from '../lib/useSeo'

export default function About() {
  useSeo({
    title: "About Us - Behzad Dental Clinic",
  })

  return (
    <>
      {/* About Hero Section - Revolutionary Design */}
      <section className="about-hero">
        <div className="about-hero-background">
          <div className="about-hero-particles"></div>
          <div className="about-hero-waves">
            <div className="about-wave wave-1"></div>
            <div className="about-wave wave-2"></div>
          </div>
        </div>
        <div className="about-hero-container">
          <div className="about-hero-content">
            <div className="about-hero-badge">
              <span className="badge-icon">
                🏥
              </span>
              {" "}
              <span className="badge-text">
                Excellence in Dental Care
              </span>
              <div className="badge-glow"></div>
            </div>
            <h1 className="about-hero-title">
              <span className="title-line title-line-1">
                About
              </span>
              {" "}
              <span className="title-line title-line-2">
                Dental Syndicate
              </span>
              <div className="title-underline"></div>
            </h1>
            <p className="about-hero-subtitle">
              Where
              {" "}
              <span className="subtitle-highlight">
                Advanced Technology
              </span>
              {" "}
              meets
              {" "}
              <span className="subtitle-highlight">
                Compassionate Specialist Care
              </span>
              {" "}
              to create
              {" "}
              <span className="subtitle-highlight">
                Perfect Smiles
              </span>
            </p>
            <div className="about-hero-achievements">
              <div className="achievement-card">
                <div className="achievement-icon">
                  🔬
                </div>
                <div className="achievement-text">
                  <h3>
                    Advanced Tech
                  </h3>
                  <p>
                    State-of-the-Art Equipment
                  </p>
                </div>
              </div>
              <div className="achievement-card">
                <div className="achievement-icon">
                  ❤️
                </div>
                <div className="achievement-text">
                  <h3>
                    Patient First
                  </h3>
                  <p>
                    Compassionate Care
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-hero-visual">
            <div className="facility-showcase">
              <div className="facility-card card-1">
                <div className="facility-icon">
                  🏥
                </div>
                <h4>
                  Modern Facility
                </h4>
              </div>
              <div className="facility-card card-2">
                <div className="facility-icon">
                  ⚕️
                </div>
                <h4>
                  Expert Team
                </h4>
              </div>
              <div className="facility-card card-3">
                <div className="facility-icon">
                  🦷
                </div>
                <h4>
                  Advanced Care
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Mission & Vision Section */}
      <section className="mission-vision">
        <div className="mission-vision-background">
          <div className="mission-pattern"></div>
        </div>
        <div className="mission-vision-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                🎯
              </span>
              {" "}
              <span className="badge-text">
                Our Foundation
              </span>
            </div>
            <h2 className="section-title">
              {"Mission & Vision"}
            </h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-header">
                <div className="card-icon-container">
                  <div className="card-icon">
                    🎯
                  </div>
                  <div className="icon-glow"></div>
                </div>
                <h3 className="card-title">
                  Our Mission
                </h3>
              </div>
              <div className="card-content">
                <p className="card-description">
                  At Dental Syndictae, our mission is to create healthy, confident smiles through gentle, personalized, and high-quality dental care in a collaborative environment by taking on board seasoned and experienced consultants from various specialities of dentistry. We are committed to:
                </p>
                <div className="card-details" style={{ color: "#b8d4d6" }}>
                  <li>
                    Listening to our patients and understanding their unique needs and concerns.
                  </li>
                  <li>
                    Using the latest technology and proven techniques fo safe and effective treatment.
                  </li>
                  <li>
                    Ensuring every visit is comfortable, reassuring, and built on trust.
                  </li>
                  We don't just treat teeth - we care for the person behind the smile.
                </div>
                <p></p>
                <div className="card-features">
                  <div className="feature-item">
                    ✓ Patient-Centered Approach
                  </div>
                  <div className="feature-item">
                    ✓ Latest Technology Integration
                  </div>
                  <div className="feature-item">
                    ✓ Comprehensive Care Solutions
                  </div>
                  <div className="feature-item">
                    ✓ Speciality-based Dentistry
                  </div>
                </div>
              </div>
            </div>
            <div className="vision-card">
              <div className="card-header">
                <div className="card-icon-container">
                  <div className="card-icon">
                    👁️
                  </div>
                  <div className="icon-glow"></div>
                </div>
                <h3 className="card-title">
                  Our Vision
                </h3>
              </div>
              <div className="card-content">
                <p className="card-description">
                  To be the dental clinic our community trusts for comprehensive, specialist-driven care - where every patient benefits from a collaborative, multidisciplinary approach. At Dental Syndicate, we bring together experts from different dental specialties to ensure each smile is treated with precision, compassion, and the most suitable treatment plan for individual needs. We envision a future where patients receive not just treatment, but complete dental solutions - delivered through teamwork, innovation, and a shared commitment to your health, comfort, and confidence.
                </p>
                <div className="card-features">
                  <div className="feature-item">
                    ✓ Community Health Leadership via collaboration
                  </div>
                  <div className="feature-item">
                    ✓ Innovation in Dental Care
                  </div>
                  <div className="feature-item">
                    ✓ Smile Transformation Experts
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Values Section */}
      <section className="values-section">
        <div className="values-background">
          <div className="values-particles"></div>
        </div>
        <div className="values-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                💎
              </span>
              {" "}
              <span className="badge-text">
                Core Values
              </span>
            </div>
            <h2 className="section-title">
              What We Stand For
            </h2>
            <p className="section-subtitle">
              The values that define our practice and patient relationships
            </p>
          </div>
          <div className="values-grid">
            <div className="value-card value-excellence">
              <div className="value-card-inner">
                <div className="value-icon-container">
                  <div className="value-icon">
                    🏆
                  </div>
                  <div className="value-glow"></div>
                </div>
                <h3 className="value-title">
                  Collaborative Excellence
                </h3>
                <p className="value-description">
                  We strive for the highest standards in all aspects of dental care, continuously improving our skills and techniques.
                </p>
                <div className="value-highlight">
                  Quality First
                </div>
              </div>
            </div>
            <div className="value-card value-compassion">
              <div className="value-card-inner">
                <div className="value-icon-container">
                  <div className="value-icon">
                    ❤️
                  </div>
                  <div className="value-glow"></div>
                </div>
                <h3 className="value-title">
                  Compassion
                </h3>
                <p className="value-description">
                  We treat every patient with kindness and understanding, ensuring comfort throughout their dental journey.
                </p>
                <div className="value-highlight">
                  Care Focused
                </div>
              </div>
            </div>
            <div className="value-card value-innovation">
              <div className="value-card-inner">
                <div className="value-icon-container">
                  <div className="value-icon">
                    🔬
                  </div>
                  <div className="value-glow"></div>
                </div>
                <h3 className="value-title">
                  Innovation
                </h3>
                <p className="value-description">
                  We embrace cutting-edge technology and techniques to provide the most advanced dental treatments available.
                </p>
                <div className="value-highlight">
                  Tech Advanced
                </div>
              </div>
            </div>
            <div className="value-card value-integrity">
              <div className="value-card-inner">
                <div className="value-icon-container">
                  <div className="value-icon">
                    🤝
                  </div>
                  <div className="value-glow"></div>
                </div>
                <h3 className="value-title">
                  Integrity
                </h3>
                <p className="value-description">
                  We maintain honest and transparent relationships with our patients, building trust through ethical practice.
                </p>
                <div className="value-highlight">
                  Trust Built
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Services Overview Section */}
      <section className="services-overview">
        <div className="services-overview-background">
          <div className="services-overview-pattern"></div>
          <div className="services-overview-particles"></div>
        </div>
        <div className="services-overview-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                ⚕️
              </span>
              {" "}
              <span className="badge-text">
                Our Expertise
              </span>
            </div>
            <h2 className="section-title">
              Comprehensive Dental Services
            </h2>
            <p className="section-subtitle">
              Your complete oral health solution under one roof
            </p>
          </div>
          <div className="services-overview-grid">
            <div className="service-overview-card">
              <div className="service-overview-icon-container">
                <div className="service-overview-icon">
                  <div className="service-icon">
                    🦷
                  </div>
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                General Dentistry
              </h3>
              <p>
                Complete oral health care including cleanings, fillings, and preventive treatments
              </p>
              <ul className="service-features">
                <li>
                  Regular Check-ups
                </li>
                <li>
                  Dental Fillings
                </li>
                <li>
                  Preventive Care
                </li>
                <li>
                  Root Canal Treatment
                </li>
                <li>
                  Teeth Whitening
                </li>
                <li>
                  Crown and Bridgework
                </li>
                <li>
                  {"Simple & Surgical tooth removal"}
                </li>
              </ul>
            </div>
            <div className="service-overview-card featured">
              <div className="service-overview-icon-container">
                <div className="service-overview-icon">
                  <div className="service-icon">
                    ✨
                  </div>
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                Cosmetic Dentistry
              </h3>
              <p>
                Transform your smile with whitening, veneers, and aesthetic procedures
              </p>
              <ul className="service-features">
                <li>
                  Teeth Whitening
                </li>
                <li>
                  Porcelain Veneers
                </li>
                <li>
                  Smile Makeover
                </li>
                <li>
                  Zirconia Crwons
                </li>
                <li>
                  E-Max Crowns
                </li>
              </ul>
            </div>
            <div className="service-overview-card">
              <div className="service-overview-icon-container">
                <div className="service-overview-icon">
                  <img
                    src="/static/images/dental-implants.png"
                    alt="Dental Implants"
                    className="service-icon"
                    style={{ width: "48px", height: "48px" }}
                   />
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                Orthodontics
              </h3>
              <p>
                Straighten your teeth with modern braces and clear aligner solutions
              </p>
              <ul className="service-features">
                <li>
                  Traditional Metal Braces
                </li>
                <li>
                  Ceramic Braces
                </li>
                <li>
                  Clear Aligners
                </li>
                <li>
                  Bite Correction
                </li>
                <li>
                  Interceptive Orthodontics
                </li>
                <li>
                  {"Functional & Habit-breaking Appliances"}
                </li>
              </ul>
            </div>
            <div className="service-overview-card">
              <div className="service-overview-icon-container">
                <div className="service-overview-icon">
                  <img
                    src="/static/images/dental-implants2.png"
                    alt="Dental Implants"
                    className="service-icon"
                    style={{ width: "48px", height: "48px" }}
                   />
                </div>
                <div className="icon-glow"></div>
              </div>
              <h3>
                Dental Implants
              </h3>
              <p>
                Permanent tooth replacement with titanium implants and natural-looking crowns
              </p>
              <ul className="service-features">
                <li>
                  {"Single & Multiple Implants"}
                </li>
                <li>
                  Full Mouth Restoration
                </li>
                <li>
                  Implant Crowns
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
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
      {/* Enhanced Statistics Section */}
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
              Proven Excellence
            </h2>
            <p className="section-subtitle">
              Numbers that reflect our commitment to outstanding dental care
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
                  Dedicated service to the Lahore dental community since 2014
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
                  Smiles transformed and oral health improved across Pakistan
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
                  Outstanding treatment outcomes with advanced dental technology
                </div>
              </div>
              <div className="stat-progress">
                <div className="progress-bar" data-width="99%"></div>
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
      {/* Patient Reviews Highlight */}
      <section className="about-reviews-highlight">
        <div className="about-reviews-background">
          <div className="about-reviews-particles"></div>
        </div>
        <div className="about-reviews-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                ⭐
              </span>
              {" "}
              <span className="badge-text">
                Patient Feedback
              </span>
            </div>
            <h2 className="section-title">
              Trusted by Patients
            </h2>
            <p className="section-subtitle">
              Real experiences from real patients who chose Dental Syndicate
            </p>
          </div>
          <div className="about-reviews-summary">
            <div className="google-rating-compact">
              <div className="google-logo-small">
                <div className="google-icon-small">
                  G
                </div>
                <span className="google-text-small">
                  Google
                </span>
              </div>
              <div className="rating-display-compact">
                <div className="stars-compact">
                  ⭐⭐⭐⭐⭐
                </div>
                <div className="rating-info-compact">
                  <span className="rating-number-small">
                    4.9
                  </span>
                  {" "}
                  <span className="rating-text-small">
                    127 reviews
                  </span>
                </div>
              </div>
            </div>
            <div className="featured-review-compact">
              <div className="review-quote">
                <p className="review-text-compact">
                  "Outstanding dental care! Dr. Behzad Salahuddin is exceptional and the clinic maintains the highest standards. Highly recommend Dental Syndicate."
                </p>
                <div className="review-author-compact">
                  <span className="author-name">
                    Ahmad Hassan
                  </span>
                  <div className="review-stars-small">
                    ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="about-reviews-cta">
            <a
              href="https://www.google.com/search?q=dental+syndicate+lahore#lrd=0x39190f4fe88ee09f:0xf233bcb1f16efcef,1,,,"
              target="_blank"
              className="view-reviews-btn"
            >
              <span className="btn-text">
                View All Reviews
              </span>
              {" "}
              <span className="btn-icon">
                ⭐
              </span>
            </a>
          </div>
        </div>
      </section>
      {/* Call to Action Section */}
      <section className="about-cta">
        <div className="about-cta-background">
          <div className="about-cta-particles"></div>
        </div>
        <div className="about-cta-container">
          <div className="about-cta-content">
            <h2>
              Ready to Experience Excellence?
            </h2>
            <p>
              Join thousands of satisfied patients who have trusted Dental Syndicate with their smiles
            </p>
            <div className="about-cta-buttons">
              <Link to="/appointment" className="cta-btn primary">
                <span className="btn-text">
                  Book Appointment
                </span>
                {" "}
                <span className="btn-icon">
                  📅
                </span>
                <div className="btn-glow"></div>
              </Link>
              {" "}
              <Link to="/contact" className="cta-btn secondary">
                <span className="btn-text">
                  Contact Us
                </span>
                {" "}
                <span className="btn-icon">
                  📞
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
