import { useCallback, useEffect, useRef } from 'react'
import { Close, Expand, ArrowLeft, ArrowRight } from './Icons'

// Browser-framed screenshot that opens a full-size viewer.
export function Screenshot({ image, onOpen, eager = false, frame = true }) {
  return (
    <figure className={`shot ${frame ? 'has-frame' : ''}`}>
      <button type="button" className="shot-button" onClick={onOpen} aria-label={`Enlarge screenshot: ${image.caption || image.alt}`}>
        {frame && (
          <span className="shot-chrome" aria-hidden="true"><i /><i /><i /></span>
        )}
        <img
          src={image.src}
          alt={image.alt}
          width="1440"
          height="900"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span className="shot-expand" aria-hidden="true"><Expand /></span>
      </button>
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  )
}

export function Lightbox({ images, index, onClose, onIndex }) {
  const closeRef = useRef(null)
  const prev = useCallback(() => onIndex((index - 1 + images.length) % images.length), [index, images.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % images.length), [index, images.length, onIndex])

  useEffect(() => {
    const lastFocus = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastFocus?.focus?.()
    }
  }, [onClose, prev, next])

  const img = images[index]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Screenshot viewer" onClick={onClose}>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={img.alt} />
        <div className="lightbox-bar">
          <p>{img.caption || img.alt}<span> — {index + 1} / {images.length}</span></p>
          <div className="lightbox-controls">
            {images.length > 1 && (
              <>
                <button type="button" onClick={prev} aria-label="Previous screenshot"><ArrowLeft /></button>
                <button type="button" onClick={next} aria-label="Next screenshot"><ArrowRight /></button>
              </>
            )}
            <button type="button" ref={closeRef} onClick={onClose} aria-label="Close viewer"><Close /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
