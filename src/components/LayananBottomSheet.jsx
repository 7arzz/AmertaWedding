import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SERVICE_PACKAGES } from '../data/weddingData'

export default function LayananBottomSheet({ open, onClose, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const portalRef = useRef(null)
  const backdropRef = useRef(null)
  const sheetRef = useRef(null)
  const cardRefs = useRef([])
  const dragStartY = useRef(null)
  const dragDeltaY = useRef(0)

  // Prevent body scroll when sheet is open
  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  // Close with Escape key
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  // Animate stacked cards whenever activeIndex changes
  const layoutCards = useCallback(
    (animate = true) => {
      const total = SERVICE_PACKAGES.length
      SERVICE_PACKAGES.forEach((_, idx) => {
        const el = cardRefs.current[idx]
        if (!el) return
        const offset = (idx - activeIndex + total) % total
        const y = offset * 22
        const scale = 1 - offset * 0.055
        const opacity = offset === 0 ? 1 : offset === 1 ? 0.94 : 0.86
        const zIndex = total - offset

        if (animate) {
          gsap.to(el, {
            y,
            scale,
            opacity,
            zIndex,
            duration: 0.42,
            ease: 'power3.out',
            overwrite: 'auto',
          })
        } else {
          gsap.set(el, { y, scale, opacity, zIndex })
        }
      })
    },
    [activeIndex],
  )

  useEffect(() => {
    layoutCards(open)
  }, [activeIndex, open, layoutCards])

  // Open / close sheet GSAP animation
  useEffect(() => {
    const portal = portalRef.current
    const backdrop = backdropRef.current
    const sheet = sheetRef.current
    if (!portal || !backdrop || !sheet) return undefined

    if (open) {
      gsap.set(portal, { autoAlpha: 1, pointerEvents: 'auto' })
      gsap.set(sheet, { y: '100%' })
      gsap.set(backdrop, { opacity: 0 })
      layoutCards(false)

      const tl = gsap.timeline()
      tl.to(backdrop, {
        opacity: 1,
        duration: 0.25,
        ease: 'power2.out',
      }).to(
        sheet,
        {
          y: '0%',
          duration: 0.4,
          ease: 'power3.out',
        },
        0,
      )
      return () => tl.kill()
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(portal, { autoAlpha: 0, pointerEvents: 'none' })
      },
    })
    tl.to(sheet, {
      y: '100%',
      duration: 0.28,
      ease: 'power2.in',
    }).to(
      backdrop,
      {
        opacity: 0,
        duration: 0.22,
        ease: 'power2.in',
      },
      0,
    )
    return () => tl.kill()
  }, [open, layoutCards])

  // Pointer drag-down to dismiss on handle / header
  const handlePointerDown = (e) => {
    dragStartY.current = e.clientY
    dragDeltaY.current = 0
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (dragStartY.current === null || !sheetRef.current) return
    const delta = Math.max(0, e.clientY - dragStartY.current)
    dragDeltaY.current = delta
    gsap.set(sheetRef.current, { y: delta })
  }

  const handlePointerUp = () => {
    if (dragStartY.current === null || !sheetRef.current) return
    const shouldClose = dragDeltaY.current > 95
    dragStartY.current = null
    if (shouldClose) {
      onClose()
    } else {
      gsap.to(sheetRef.current, {
        y: 0,
        duration: 0.28,
        ease: 'power3.out',
      })
    }
  }

  const handleCardSelect = (idx) => {
    setActiveIndex(idx)
  }

  const handleCycleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SERVICE_PACKAGES.length)
  }

  const handleOpenDetail = (slug) => {
    onClose()
    onNavigate({ page: 'detail', slug })
  }

  const handleOpenAll = () => {
    onClose()
    onNavigate({ page: 'beranda', section: 'layanan' })
  }

  return (
    <div
      ref={portalRef}
      className="sheet-portal"
      role="dialog"
      aria-modal={open ? 'true' : undefined}
      aria-hidden={!open}
      aria-label="Menu Paket Layanan amertaOrganizer"
      style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
    >
      <div
        ref={backdropRef}
        className="sheet-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div ref={sheetRef} className="sheet-panel">
        <div
          className="sheet-drag-zone"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <span className="sheet-handle" aria-hidden="true" />
          <div className="sheet-head">
            <div>
              <span className="text-label-sm meta-secondary">Menu Layanan</span>
              <h2 className="text-title-lg">Pilih Paket Pendampingan</h2>
            </div>
            <button
              type="button"
              className="sheet-close-btn"
              aria-label="Tutup menu layanan"
              onClick={onClose}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Stacked Cards Deck */}
        <div className="sheet-deck-wrap">
          <div className="sheet-deck">
            {SERVICE_PACKAGES.map((pkg, idx) => {
              const isFront = idx === activeIndex
              return (
                <article
                  key={pkg.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  className={`sheet-stack-card ${isFront ? 'sheet-stack-card--front' : ''}`}
                  onClick={() => {
                    if (!isFront) handleCardSelect(idx)
                  }}
                >
                  <div className="sheet-card-top">
                    <span className="text-label-sm meta-primary">{pkg.badge}</span>
                    <span className="text-label-sm sheet-card-index tabular-nums">
                      0{idx + 1} / 0{SERVICE_PACKAGES.length}
                    </span>
                  </div>

                  <div className="sheet-card-body">
                    <h3 className="text-title-lg">{pkg.title}</h3>
                    <p className="text-title-md meta-secondary tabular-nums">
                      {pkg.priceShort}
                    </p>
                    <p className="text-body-md card-copy">{pkg.summaryList}</p>
                  </div>

                  <ul className="checklist-stack text-body-md">
                    {pkg.listBullets.slice(0, 2).map((bullet) => (
                      <li key={bullet} className="checklist-item">
                        <span className="material-symbols-outlined" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="sheet-card-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-full"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (!isFront) {
                          handleCardSelect(idx)
                          return
                        }
                        handleOpenDetail(pkg.slug)
                      }}
                    >
                      <span className="text-label-lg">
                        {isFront ? 'Lihat Detail Layanan' : 'Tampilkan Paket'}
                      </span>
                      {isFront && (
                        <span className="material-symbols-outlined" aria-hidden="true">
                          arrow_forward
                        </span>
                      )}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="sheet-deck-controls">
            <div className="sheet-dots" role="tablist" aria-label="Pilih kartu paket">
              {SERVICE_PACKAGES.map((pkg, idx) => (
                <button
                  key={pkg.slug}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Tampilkan paket ${pkg.tabLabel}`}
                  className={`sheet-dot ${idx === activeIndex ? 'sheet-dot--active' : ''}`}
                  onClick={() => handleCardSelect(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="sheet-next-btn text-label-sm"
              onClick={handleCycleNext}
            >
              <span>Kartu berikutnya</span>
              <span className="material-symbols-outlined" aria-hidden="true">
                swipe_up
              </span>
            </button>
          </div>
        </div>

        <div className="sheet-footer">
          <button
            type="button"
            className="btn btn-secondary btn-full"
            onClick={handleOpenAll}
          >
            <span className="text-label-lg">Bandingkan Semua Layanan</span>
          </button>
        </div>
      </div>
    </div>
  )
}
