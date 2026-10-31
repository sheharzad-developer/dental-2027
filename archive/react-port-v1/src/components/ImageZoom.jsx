import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// Opens any image on the page in a modal. Images inside links keep navigating instead.
export default function ImageZoom() {
  const [image, setImage] = useState(null)
  const [active, setActive] = useState(false)
  const closeTimer = useRef(null)

  useEffect(() => {
    const images = [...document.querySelectorAll('img')].filter(
      (img) => !img.classList.contains('no-modal') && !img.closest('a'),
    )
    const controller = new AbortController()
    images.forEach((img) => {
      img.classList.add('clickable-image')
      img.addEventListener(
        'click',
        (e) => {
          e.stopPropagation()
          clearTimeout(closeTimer.current)
          setImage({ src: img.src, alt: img.alt || 'Image' })
          setTimeout(() => setActive(true), 10)
        },
        { signal: controller.signal },
      )
    })
    return () => {
      controller.abort()
      clearTimeout(closeTimer.current)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  function close() {
    setActive(false)
    closeTimer.current = setTimeout(() => setImage(null), 300)
  }

  if (!image) return null

  return createPortal(
    <div className={`image-modal${active ? ' active' : ''}`}>
      <div className="modal-backdrop" onClick={close}></div>
      <div className="modal-content">
        <button className="modal-close" onClick={close}>
          &times;
        </button>
        <img src={image.src} alt={image.alt} className="modal-image" />
        <div className="modal-caption">{image.alt}</div>
      </div>
    </div>,
    document.body,
  )
}
