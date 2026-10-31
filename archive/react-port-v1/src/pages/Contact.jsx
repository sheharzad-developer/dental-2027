import useSeo from '../lib/useSeo'

export default function Contact() {
  useSeo({
    title: "Contact Us - Behzad Dental Clinic",
  })

  return (
    <>
      {/* Contact Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-background">
          <div className="contact-hero-particles"></div>
          <div className="contact-hero-waves">
            <div className="contact-wave wave-1"></div>
            <div className="contact-wave wave-2"></div>
            <div className="contact-wave wave-3"></div>
          </div>
        </div>
        <div className="contact-hero-container">
          <div className="contact-hero-content">
            <div className="contact-hero-badge">
              <div className="badge-glow"></div>
              <span className="badge-icon">
                ✨
              </span>
              {" "}
              <span className="badge-text">
                Let's Connect
              </span>
            </div>
            <h1 className="contact-hero-title">
              <span className="title-line title-line-1">
                Get In Touch
              </span>
              {" "}
              <span className="title-line title-line-2">
                With Excellence
              </span>
              <div className="title-underline"></div>
            </h1>
            <p className="contact-hero-subtitle">
              Ready to transform your smile?
              {" "}
              <span className="subtitle-highlight">
                Connect with our expert team
              </span>
              {" "}
              and begin your journey to exceptional dental care.
            </p>
            <div className="contact-hero-stats">
              <div className="hero-stat">
                <span className="stat-number">
                  5★
                </span>
                {" "}
                <span className="stat-label">
                  Rating
                </span>
              </div>
              <div className="hero-stat">
                <span className="stat-number">
                  Fast
                </span>
                {" "}
                <span className="stat-label">
                  Response
                </span>
              </div>
            </div>
          </div>
          <div className="contact-hero-visual">
            <div className="floating-contact-elements">
              <div className="floating-element element-1">
                <div className="element-icon">
                  📞
                </div>
                <div className="element-text">
                  Quick Call
                </div>
              </div>
              <div className="floating-element element-2">
                <div className="element-icon">
                  💬
                </div>
                <div className="element-text">
                  Live Chat
                </div>
              </div>
              <div className="floating-element element-3">
                <div className="element-icon">
                  📍
                </div>
                <div className="element-text">
                  Visit Us
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Information Section */}
      <section className="contact-showcase">
        <div className="showcase-background">
          <div className="showcase-pattern"></div>
          <div className="showcase-particles"></div>
        </div>
        <div className="contact-showcase-container">
          <div className="contact-info-cards">
            <div className="info-card card-location">
              <div className="card-glow-effect"></div>
              <div className="card-icon-container">
                <div className="card-icon">
                  📍
                </div>
                <div className="icon-pulse"></div>
              </div>
              <div className="card-content">
                <h3>
                  Visit Our Clinic
                </h3>
                <p>
                  131-BWD, Fourth Floor
                  <br />
                  Commercial Broadway, D.H.A.
                  <br />
                  Phase 8, Lahore, 54000
                </p>
                <div className="card-action">
                  <a href="#map" className="action-link">
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
            <div className="info-card card-phone">
              <div className="card-glow-effect"></div>
              <div className="card-icon-container">
                <div className="card-icon">
                  📞
                </div>
                <div className="icon-pulse"></div>
              </div>
              <div className="card-content">
                <h3>
                  Call Us Now
                </h3>
                <p className="phone-number">
                  +92 331 4864899
                </p>
                <div className="card-action">
                  <a href="tel:+923314864899" className="action-link">
                    Call Now
                  </a>
                </div>
              </div>
            </div>
            <div className="info-card card-hours">
              <div className="card-glow-effect"></div>
              <div className="card-icon-container">
                <div className="card-icon">
                  🕒
                </div>
                <div className="icon-pulse"></div>
              </div>
              <div className="card-content">
                <h3>
                  Office Hours
                </h3>
                <div className="hours-display">
                  <div className="hour-item">
                    <span>
                      Mon - Sat:
                    </span>
                    {" "}
                    <span>
                      4:00 PM - 9:00 PM
                    </span>
                  </div>
                  <div className="hour-item">
                    <span>
                      Sunday:
                    </span>
                    {" "}
                    <span>
                      Closed (Emergencies only)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Form Section */}
      {/* Google Maps Section */}
      <section className="spectacular-map-section" id="map">
        <div className="map-background">
          <div className="map-particles"></div>
        </div>
        <div className="map-container">
          <div className="map-header">
            <div className="section-badge">
              <span className="badge-icon">
                🗺️
              </span>
              {" "}
              <span className="badge-text">
                Find Us
              </span>
            </div>
            <h2 className="section-title">
              Visit Our Modern Facility
            </h2>
            <p className="section-subtitle">
              Located in the heart of DHA Phase 8, our state-of-the-art clinic is easily accessible with ample parking.
            </p>
          </div>
          <div className="map-content">
            <div className="map-wrapper">
              <div className="map-frame">
                <iframe
                  src={"https://maps.google.com/maps?q=31.50253178783494,74.42939149131098&hl=en&z=15&output=embed"}
                  width="100%"
                  height="500"
                  style={{ border: "0" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Behzad Dental Clinic Location"
                ></iframe>
                <div className="map-overlay">
                  <div className="clinic-marker">
                    <div className="marker-pulse"></div>
                    <div className="marker-icon">
                      🏥
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="location-details">
              <div className="detail-card">
                <div className="detail-icon">
                  🚗
                </div>
                <div className="detail-content">
                  <h4>
                    Easy Parking
                  </h4>
                  <p>
                    Dedicated parking spaces available for all patients
                  </p>
                </div>
              </div>
              <div className="detail-card">
                <div className="detail-icon">
                  🚌
                </div>
                <div className="detail-content">
                  <h4>
                    Public Transport
                  </h4>
                  <p>
                    Accessible via multiple bus routes and ride-sharing services
                  </p>
                </div>
              </div>
              <div className="detail-card">
                <div className="detail-icon">
                  ♿
                </div>
                <div className="detail-content">
                  <h4>
                    Accessibility
                  </h4>
                  <p>
                    Wheelchair accessible with elevator access to 4th floor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* WhatsApp Booking Section */}
      <section className="whatsapp-booking">
        <div className="whatsapp-background">
          <div className="whatsapp-particles"></div>
          <div className="whatsapp-waves">
            <div className="whatsapp-wave wave-1"></div>
            <div className="whatsapp-wave wave-2"></div>
          </div>
        </div>
        <div className="whatsapp-container">
          <div className="whatsapp-content">
            <div className="whatsapp-icon-large">
              💬
            </div>
            <h2>
              Book Your Appointment on WhatsApp
            </h2>
            <p>
              Quick, easy, and convenient! Chat with us directly to schedule your dental appointment.
            </p>
            <div className="whatsapp-features">
              <div className="feature-item">
                <span className="feature-icon">
                  ⚡
                </span>
                {" "}
                <span className="feature-text">
                  Instant Response
                </span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">
                  📅
                </span>
                {" "}
                <span className="feature-text">
                  Easy Scheduling
                </span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">
                  🔒
                </span>
                {" "}
                <span className="feature-text">
                  Secure Chat
                </span>
              </div>
            </div>
            <div className="whatsapp-action">
              <a
                href="https://wa.me/923314864899?text=Hello! I would like to book an appointment at Behzad Dental Clinic. Please let me know your available slots."
                className="whatsapp-btn"
              >
                <span className="btn-icon">
                  📱
                </span>
                {" "}
                <span className="btn-text">
                  Book on WhatsApp
                </span>
                <div className="btn-glow"></div>
              </a>
            </div>
            <p className="whatsapp-note">
              Available during office hours: Mon-Sat 4:00 PM - 9:00 PM
            </p>
          </div>
        </div>
      </section>
      {/* Emergency Contact Section */}
      <section className="emergency-contact">
        <div className="emergency-background">
          <div className="emergency-particles"></div>
        </div>
        <div className="emergency-container">
          <div className="emergency-content">
            <div className="emergency-icon">
              🚨
            </div>
            <h2>
              Dental Emergency?
            </h2>
            <p>
              Don't wait! Contact us immediately for urgent dental care.
            </p>
            <div className="emergency-actions">
              <a href="tel:+923314864899" className="emergency-btn primary">
                <span className="btn-icon">
                  📞
                </span>
                {" "}
                <span className="btn-text">
                  Call Now
                </span>
              </a>
              {" "}
              <a
                href="https://wa.me/923314864899?text=EMERGENCY: I need urgent dental care. Please respond immediately."
                className="emergency-btn secondary"
              >
                <span className="btn-icon">
                  💬
                </span>
                {" "}
                <span className="btn-text">
                  WhatsApp Emergency
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
