import useSeo from '../lib/useSeo'

export default function Appointment() {
  useSeo({
    title: "Book Appointment - Behzad Dental Clinic",
  })

  return (
    <>
      <section className="page-header">
        <div className="page-header-container">
          <h1>
            Book Your Appointment
          </h1>
          <p>
            Schedule a visit with our expert dental team
          </p>
        </div>
      </section>
      <section className="appointment-form-section">
        <div className="appointment-container">
          <div className="appointment-info">
            <h2>
              Schedule Your Visit
            </h2>
            <p>
              We're here to help you achieve your best smile. Book an appointment with our experienced dental team.
            </p>
            <div className="contact-info">
              <h3>
                Contact Information
              </h3>
              <div className="contact-item">
                <span className="contact-icon">
                  📞
                </span>
                {" "}
                <span>
                  +92 331 4864899
                </span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">
                  📍
                </span>
                {" "}
                <span>
                  Address: 131-BWD, Fourth Floor، Commercial Broadway, DHA Phase 8, Lahore, 54000
                </span>
              </div>
            </div>
            <div className="office-hours">
              <h3>
                Office Hours
              </h3>
              <div className="hours-list">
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
