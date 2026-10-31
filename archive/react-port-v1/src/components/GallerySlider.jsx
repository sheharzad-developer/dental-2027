import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Keyboard, Mousewheel, Navigation, Pagination } from 'swiper/modules'

const AUTO_SLIDE_MS = 4000

function Lightbox({ slides, startIndex, onClose }) {
  const [index, setIndex] = useState(startIndex)
  const [shown, setShown] = useState(startIndex)
  const [fading, setFading] = useState(false)
  const [active, setActive] = useState(false)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const timers = useRef([])
  const count = slides.length

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  const goTo = useCallback((next) => {
    setIndex(next)
    setProgress(0)
    setFading(true)
    timers.current.push(
      setTimeout(() => {
        setShown(next)
        setFading(false)
      }, 200),
    )
  }, [])

  const close = useCallback(() => {
    setActive(false)
    timers.current.push(setTimeout(onClose, 300))
  }, [onClose])

  useEffect(() => {
    const pending = timers.current
    later(() => setActive(true), 10)
    return () => pending.forEach(clearTimeout)
  }, [])

  // Auto-advance with a progress bar, restarted by every navigation
  useEffect(() => {
    if (paused) return undefined
    let elapsed = 0
    const id = setInterval(() => {
      elapsed += 1
      setProgress(elapsed)
      if (elapsed >= 100) goTo((index + 1) % count)
    }, AUTO_SLIDE_MS / 100)
    return () => clearInterval(id)
  }, [paused, index, count, goTo])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goTo((index - 1 + count) % count)
      else if (e.key === 'ArrowRight') goTo((index + 1) % count)
      else if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [index, count, goTo, close])

  const slide = slides[shown]

  return createPortal(
    <div
      className={`image-modal${active ? ' active' : ''}`}
      onMouseEnter={() => {
        setPaused(true)
        setProgress(0)
      }}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="modal-backdrop" onClick={close}></div>
      <div className="modal-content">
        <button className="modal-close" onClick={close}>
          &times;
        </button>
        <button className="modal-prev" aria-label="Previous image" onClick={() => goTo((index - 1 + count) % count)}>
          &#10094;
        </button>
        <button className="modal-next" aria-label="Next image" onClick={() => goTo((index + 1) % count)}>
          &#10095;
        </button>
        <div className="image-counter">
          {shown + 1} / {count}
        </div>
        <img
          src={slide.src}
          alt={slide.alt}
          className={`modal-image${fading ? '' : ' fade-in'}`}
          style={
            fading
              ? { opacity: 0, transform: 'scale(0.95) translateY(10px)' }
              : { opacity: 1, transform: 'scale(1) translateY(0)' }
          }
        />
        <div className="modal-caption">{slide.alt}</div>
        <div className="modal-progress" style={{ width: `${progress}%` }}></div>
        <div className="modal-pagination">
          {slides.map((s, i) => (
            <div
              key={s.src}
              className={`pagination-dot${i === index ? ' active' : ''}`}
              aria-label={`Go to image ${i + 1}`}
              onClick={() => goTo(i)}
            ></div>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function GallerySlider({ name, slides }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  return (
    <div className="slider" data-slider={name}>
      <div className="slider-viewport">
        <Swiper
          modules={[Autoplay, EffectFade, Keyboard, Mousewheel, Navigation, Pagination]}
          slidesPerView={1}
          spaceBetween={0}
          loop
          autoplay={{ delay: 8000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true, dynamicBullets: true, dynamicMainBullets: 3 }}
          navigation
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1500}
          grabCursor
          keyboard={{ enabled: true }}
          mousewheel={{ enabled: true }}
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={slide.src}>
              <img
                src={slide.src}
                alt={slide.alt}
                style={{ cursor: 'pointer' }}
                onClick={() => setLightboxIndex(i)}
              />
              <div className="slide-caption">{slide.caption}</div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {lightboxIndex !== null && <Lightbox slides={slides} startIndex={lightboxIndex} onClose={closeLightbox} />}
    </div>
  )
}
