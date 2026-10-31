import { Link } from 'react-router-dom'
import useSeo from '../lib/useSeo'
import GallerySlider from '../components/GallerySlider'
import pageCss from '../styles/pages/gallery.css?inline'

export default function Gallery() {
  useSeo({
    title: "Gallery - Behzad Dental Clinic",
  })

  return (
    <>
      <style>{pageCss}</style>
      {/* Gallery Hero Section */}
      {/* Gallery Grid Section */}
      <section className="gallery-grid-section">
        <div className="gallery-container">
          <div className="section-header">
            <div className="section-badge">
              <span className="badge-icon">
                🎨
              </span>
              {" "}
              <span className="badge-text">
                Our Gallery
              </span>
            </div>
            <h2 className="section-title">
              Transformative Results
            </h2>
            <p className="section-subtitle">
              Witness the excellence of our dental treatments through these remarkable transformations
            </p>
          </div>
          {/* Transformations Slider */}
          <div className="gallery-category">
            <h3 className="category-title">
              <span className="category-icon">
                ✨
              </span>
              {" "}
              Patient Care Gallery
            </h3>
            <GallerySlider
              name="transformations"
              slides={[
                {
                  "src": "/static/images/images/doctors-patient1.jpeg",
                  "alt": "Doctor-Patient Consultation",
                  "caption": "Doctor-Patient Consultation"
                },
                {
                  "src": "/static/images/images/doctors-patient2.jpeg",
                  "alt": "Dental Examination",
                  "caption": "Dental Examination"
                },
                {
                  "src": "/static/images/images/doctors-patient3.jpeg",
                  "alt": "Treatment Session",
                  "caption": "Treatment Session"
                },
                {
                  "src": "/static/images/images/doctors-patient4.jpeg",
                  "alt": "Patient Consultation",
                  "caption": "Patient Consultation"
                },
                {
                  "src": "/static/images/images/doctors-patient5.jpeg",
                  "alt": "Comprehensive Care",
                  "caption": "Comprehensive Care"
                },
                {
                  "src": "/static/images/images/doctors-patient6.jpeg",
                  "alt": "Follow-up Care",
                  "caption": "Follow-up Care"
                },
                {
                  "src": "/static/images/images/doctors-patient7.jpeg",
                  "alt": "Patient Care",
                  "caption": "Personalized Care"
                },
                {
                  "src": "/static/images/images/doctors-patient8.jpeg",
                  "alt": "Patient Care",
                  "caption": "Personalized Care"
                },
                {
                  "src": "/static/images/images/doctors-patient9.jpeg",
                  "alt": "Patient Care",
                  "caption": "Personalized Care"
                }
              ]}
            />
          </div>
          {/* Facilities Slider */}
          <div className="gallery-category">
            <h3 className="category-title">
              <span className="category-icon">
                🏥
              </span>
              {" "}
              Our Modern Facility
            </h3>
            <GallerySlider
              name="facilities"
              slides={[
                {
                  "src": "/static/images/images/reception1.jpeg",
                  "alt": "Reception Area",
                  "caption": "Reception Area"
                },
                {
                  "src": "/static/images/images/reception3.jpeg",
                  "alt": "Reception Lobby",
                  "caption": "Reception Lobby"
                },
                {
                  "src": "/static/images/images/surgeryroom1.jpeg",
                  "alt": "Surgery Room",
                  "caption": "Surgery Room"
                },
                {
                  "src": "/static/images/images/surgeryroom2.jpeg",
                  "alt": "Surgical Suite",
                  "caption": "Surgical Suite"
                },
                {
                  "src": "/static/images/images/surgeryroom3.jpeg",
                  "alt": "Advanced Equipment",
                  "caption": "Advanced Equipment"
                },
                {
                  "src": "/static/images/images/waitingroom1.jpeg",
                  "alt": "Waiting Lounge",
                  "caption": "Waiting Lounge"
                }
              ]}
            />
          </div>
        </div>
      </section>
      {/* Call to Action Section */}
      <section className="gallery-cta">
        <div className="gallery-cta-background">
          <div className="gallery-cta-particles"></div>
          <div className="gallery-cta-waves">
            <div className="cta-wave wave-1"></div>
            <div className="cta-wave wave-2"></div>
          </div>
        </div>
        <div className="gallery-cta-container">
          <div className="gallery-cta-content">
            <h2>
              Ready for Your Transformation?
            </h2>
            <p>
              Join our gallery of success stories with a personalized treatment plan
            </p>
            <div className="gallery-cta-buttons">
              <Link to="/appointment" className="cta-btn primary">
                <span className="btn-text">
                  Book Consultation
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
