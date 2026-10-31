// DOM behaviours ported from static/js/main.js and static/js/enhanced.js.
// Runs once per route; everything it starts is undone by the returned cleanup.

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
const validatePhone = (phone) => /^[+]?[1-9][\d]{0,15}$/.test(phone.replace(/[\s\-()]/g, ''))

const ANIMATED_SELECTOR =
  '.stat-card, .service-card, .featured-doctor-card, .secondary-doctor-card, .quick-actions-card, .testimonial-card, .hero-stats, .floating-card, .achievement-card, .facility-card, .mission-card, .vision-card, .value-card, .service-overview-card, .about-cta-content, .doctor-profile-card, .team-card, .excellence-card, .consultation-content, .hero-stat-item, .review-card, .google-rating-summary, .reviews-cta-content, .google-rating-compact, .featured-review-compact, .about-reviews-cta'

export function initPageEffects() {
  const controller = new AbortController()
  const timeouts = new Set()
  const intervals = new Set()
  const observers = new Set()
  const created = new Set()
  let audioContext = null

  const on = (target, type, handler, options = {}) =>
    target.addEventListener(type, handler, { ...options, signal: controller.signal })
  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timeouts.delete(id)
      fn()
    }, ms)
    timeouts.add(id)
  }
  const every = (fn, ms) => {
    const id = setInterval(fn, ms)
    intervals.add(id)
    return () => {
      clearInterval(id)
      intervals.delete(id)
    }
  }
  const observe = (callback, options) => {
    const observer = new IntersectionObserver(callback, options)
    observers.add(observer)
    return observer
  }
  const append = (parent, element) => {
    parent.appendChild(element)
    created.add(element)
    return element
  }
  const all = (selector) => document.querySelectorAll(selector)

  function animateCounter(element, target) {
    let current = 0
    const duration = target <= 50 ? 800 : 2000
    const increment = target / (duration / 20)
    const originalText = element.dataset.originalText || element.textContent
    const suffix =
      (originalText.includes('+') ? '+' : '') +
      (originalText.includes('%') ? '%' : '') +
      (originalText.includes('★') ? '★' : '')
    const stop = every(() => {
      current += increment
      if (current >= target) {
        current = target
        stop()
      }
      element.textContent = Math.floor(current) + suffix
    }, 20)
  }

  function animateRating(element, target) {
    let current = 0
    const increment = target / 100
    const stop = every(() => {
      current += increment
      if (current >= target) {
        current = target
        stop()
      }
      element.textContent = current.toFixed(1)
    }, 20)
  }

  function animateProgressBar(element, targetWidth) {
    element.style.width = '0%'
    element.style.transition = 'width 2s ease-out'
    later(() => {
      element.style.width = targetWidth
    }, 100)
  }

  function revealOnScroll(selector, hidden, shown, transition, stagger, threshold = 0.1) {
    const elements = all(selector)
    if (!elements.length) return
    const observer = observe(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            later(() => {
              entry.target.style.opacity = '1'
              entry.target.style.transform = shown
            }, index * stagger)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold },
    )
    elements.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = hidden
      el.style.transition = transition
      observer.observe(el)
    })
  }

  function staggerIn(selector, offset, transition, baseDelay, stagger) {
    all(selector).forEach((el, index) => {
      el.style.opacity = '0'
      el.style.transform = `translateY(${offset}px)`
      later(() => {
        el.style.transition = transition
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, baseDelay + index * stagger)
    })
  }

  function countUpFromText(selector, delay, stagger, parse) {
    later(() => {
      all(selector).forEach((stat, index) => {
        const originalText = stat.textContent
        const target = parse(originalText)
        if (target !== null && !Number.isNaN(target)) {
          stat.textContent = '0'
          later(() => {
            stat.dataset.originalText = originalText
            animateCounter(stat, target)
          }, index * stagger)
        }
      })
    }, delay)
  }

  // Smooth scrolling for same-page anchors
  all('a[href^="#"]').forEach((anchor) => {
    on(anchor, 'click', (e) => {
      e.preventDefault()
      const id = anchor.getAttribute('href')
      const target = id.length > 1 ? document.querySelector(id) : null
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })

  // Scroll animations
  const animateIn = observe(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('animate-in')
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
  )
  all(ANIMATED_SELECTOR).forEach((el) => animateIn.observe(el))

  const statsObserver = observe(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const statNumber = entry.target.querySelector('.stat-number')
        const progressBar = entry.target.querySelector('.progress-bar')
        if (statNumber?.dataset.target) animateCounter(statNumber, parseInt(statNumber.dataset.target, 10))
        if (progressBar?.dataset.width) animateProgressBar(progressBar, progressBar.dataset.width)
        statsObserver.unobserve(entry.target)
      })
    },
    { threshold: 0.5 },
  )
  all('.stat-card').forEach((card) => statsObserver.observe(card))

  // Inline field validation
  const showFieldError = (field, message) => {
    hideFieldError(field)
    const error = document.createElement('span')
    error.className = 'field-error'
    error.textContent = message
    field.parentNode.appendChild(error)
  }
  const hideFieldError = (field) => field.parentNode.querySelector('.field-error')?.remove()
  const validateOnBlur = (selector, isValid, message) => {
    all(selector).forEach((input) => {
      on(input, 'blur', () => {
        if (input.value && !isValid(input.value)) {
          input.classList.add('error')
          showFieldError(input, message)
        } else {
          input.classList.remove('error')
          hideFieldError(input)
        }
      })
    })
  }
  validateOnBlur('input[type="email"]', validateEmail, 'Please enter a valid email address')
  validateOnBlur('input[type="tel"]', validatePhone, 'Please enter a valid phone number')

  // 3D tilt, loading shimmer and click ripple on cards
  all('.service-card, .stat-card, .review-card, .featured-doctor-card').forEach((card) => {
    on(card, 'mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const rotateX = (e.clientY - rect.top - rect.height / 2) / 10
      const rotateY = (rect.width / 2 - (e.clientX - rect.left)) / 10
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
    })
    on(card, 'mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    })
  })
  all('.service-card, .stat-card, .review-card').forEach((card, index) => {
    card.classList.add('loading-shimmer')
    later(() => {
      card.classList.remove('loading-shimmer')
      card.style.opacity = '1'
      card.style.transform = 'translateY(0)'
    }, index * 100 + 500)
    on(card, 'click', (e) => {
      const ripple = document.createElement('div')
      ripple.className = 'ripple-effect'
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(31, 216, 216, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        left: ${e.clientX - card.offsetLeft}px;
        top: ${e.clientY - card.offsetTop}px;
        width: 20px;
        height: 20px;
      `
      card.appendChild(ripple)
      later(() => ripple.remove(), 600)
    })
  })

  // Floating labels
  all('input, textarea, select').forEach((input) => {
    const label = input.previousElementSibling
    if (label?.tagName !== 'LABEL') return
    on(input, 'focus', () => {
      label.style.transform = 'translateY(-20px) scale(0.8)'
      label.style.color = '#1fd8d8'
    })
    on(input, 'blur', () => {
      if (!input.value) {
        label.style.transform = 'translateY(0) scale(1)'
        label.style.color = '#b8d4d6'
      }
    })
  })

  // Hero particles (the original site initialised 20 twice)
  const hero = document.querySelector('.hero')
  if (hero) {
    for (let i = 0; i < 40; i++) {
      const particle = document.createElement('div')
      particle.className = 'dynamic-particle'
      particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(31, 216, 216, 0.6);
        border-radius: 50%;
        pointer-events: none;
        animation: particleFloat 15s linear infinite;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation-delay: ${Math.random() * 15}s;
      `
      append(hero, particle)
    }
  }

  // Custom cursor
  const cursor = document.createElement('div')
  cursor.className = 'custom-cursor'
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: rgba(31, 216, 216, 0.8);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
    mix-blend-mode: difference;
  `
  append(document.body, cursor)
  const cursorTrail = document.createElement('div')
  cursorTrail.className = 'cursor-trail'
  cursorTrail.style.cssText = `
    position: fixed;
    width: 10px;
    height: 10px;
    background: rgba(31, 216, 216, 0.4);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: all 0.3s ease;
  `
  append(document.body, cursorTrail)
  on(document, 'mousemove', (e) => {
    cursor.style.left = `${e.clientX - 10}px`
    cursor.style.top = `${e.clientY - 10}px`
    later(() => {
      cursorTrail.style.left = `${e.clientX - 5}px`
      cursorTrail.style.top = `${e.clientY - 5}px`
    }, 100)
  })
  all('a, button, .service-card, .stat-card').forEach((el) => {
    on(el, 'mouseenter', () => {
      cursor.style.transform = 'scale(2)'
      cursor.style.background = 'rgba(31, 216, 216, 1)'
    })
    on(el, 'mouseleave', () => {
      cursor.style.transform = 'scale(1)'
      cursor.style.background = 'rgba(31, 216, 216, 0.8)'
    })
  })

  // Hover sound, enabled after the first click
  on(
    document,
    'click',
    () => {
      audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const playHoverSound = () => {
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1)
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.1)
      }
      all('a, button, .service-card').forEach((el) => on(el, 'mouseenter', playHoverSound))
    },
    { once: true },
  )

  // Hero stat counters
  countUpFromText('.hero-stat .stat-number', 2500, 200, (text) => {
    const match = text.match(/\d+/)
    return match ? parseInt(match[0], 10) : null
  })
  countUpFromText('.doctors-hero-stats .stat-number', 2000, 300, (text) => parseInt(text, 10))

  // About and Doctors page entrances
  const titleTransition = 'opacity 1s ease-out, transform 1s ease-out'
  staggerIn('.about-hero-title .title-line', 50, titleTransition, 500, 300)
  staggerIn('.doctors-hero-title .title-line', 50, titleTransition, 500, 300)
  staggerIn('.about-hero-achievements .achievement-card', 30, 'opacity 0.8s ease-out, transform 0.8s ease-out', 1500, 200)
  revealOnScroll('.value-card', 'translateY(50px)', 'translateY(0)', 'opacity 0.8s ease-out, transform 0.8s ease-out', 150)
  revealOnScroll('.doctor-profile-card', 'translateY(50px) scale(0.95)', 'translateY(0) scale(1)', titleTransition, 300)
  revealOnScroll('.excellence-card', 'translateY(30px)', 'translateY(0)', 'opacity 0.8s ease-out, transform 0.8s ease-out', 200)
  revealOnScroll('.review-card', 'translateY(30px) scale(0.95)', 'translateY(0) scale(1)', 'opacity 0.8s ease-out, transform 0.8s ease-out', 150)

  all('.specialty-tag').forEach((tag) => {
    on(tag, 'mouseenter', () => {
      tag.style.transform = 'translateY(-3px) scale(1.05)'
      tag.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)'
    })
    on(tag, 'mouseleave', () => {
      tag.style.transform = 'translateY(0) scale(1)'
      tag.style.boxShadow = 'none'
    })
  })

  // Google Reviews
  const ratingNumber = document.querySelector('.rating-number')
  if (ratingNumber) {
    const ratingObserver = observe(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const target = parseFloat(entry.target.textContent)
          entry.target.textContent = '0.0'
          later(() => animateRating(entry.target, target), 500)
          ratingObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.1 },
    )
    ratingObserver.observe(ratingNumber)
  }
  const googleIcon = document.querySelector('.google-icon')
  if (googleIcon) {
    on(googleIcon, 'mouseenter', () => {
      googleIcon.style.transform = 'scale(1.1) rotateY(360deg)'
      googleIcon.style.boxShadow = '0 15px 40px rgba(66, 133, 244, 0.5)'
    })
    on(googleIcon, 'mouseleave', () => {
      googleIcon.style.transform = 'scale(1) rotateY(0deg)'
      googleIcon.style.boxShadow = '0 10px 30px rgba(66, 133, 244, 0.3)'
    })
  }
  all('.review-card').forEach((card) => {
    const avatar = card.querySelector('.reviewer-avatar')
    if (!avatar) return
    on(card, 'mouseenter', () => {
      avatar.style.transform = 'scale(1.1) rotateY(360deg)'
      avatar.style.boxShadow = '0 15px 40px rgba(31, 216, 216, 0.5)'
    })
    on(card, 'mouseleave', () => {
      avatar.style.transform = 'scale(1) rotateY(0deg)'
      avatar.style.boxShadow = '0 10px 30px rgba(31, 216, 216, 0.3)'
    })
  })

  return () => {
    controller.abort()
    timeouts.forEach(clearTimeout)
    intervals.forEach(clearInterval)
    observers.forEach((observer) => observer.disconnect())
    created.forEach((element) => element.remove())
    audioContext?.close()
  }
}
