import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SERVICE_PACKAGES } from '../data/weddingData'

function getRelativeOffset(index, activeIndex, total) {
  let diff = index - activeIndex
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

export default function LayananBottomSheet({ open, onClose, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const portalRef = useRef(null)
  const backdropRef = useRef(null)
  const sheetRef = useRef(null)
  const dragStartY = useRef(null)
  const dragDeltaY = useRef(0)
  const swipeStartX = useRef(null)

  const total = SERVICE_PACKAGES.length
  const activePkg = SERVICE_PACKAGES[activeIndex]

  // Prevent body scroll when sheet is open
  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  // Close with Escape key & arrow navigation
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % total)
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + total) % total)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, total])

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
  }, [open])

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

  // Horizontal touch swipe inside 3D carousel stage
  const handleSwipeStart = (e) => {
    swipeStartX.current = e.touches?.[0]?.clientX ?? e.clientX
  }

  const handleSwipeEnd = (e) => {
    if (swipeStartX.current === null) return
    const endX = e.changedTouches?.[0]?.clientX ?? e.clientX
    const diff = endX - swipeStartX.current
    swipeStartX.current = null
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        setActiveIndex((prev) => (prev + 1) % total)
      } else {
        setActiveIndex((prev) => (prev - 1 + total) % total)
      }
    }
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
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
              <span className="text-label-sm meta-secondary">Menu Paket WO</span>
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

        {/* 3D Fanned Card Carousel Stage (inspired by amertarental.vercel.app) */}
        <div
          className="wo-coverflow-stage"
          onTouchStart={handleSwipeStart}
          onTouchEnd={handleSwipeEnd}
        >
          <div className="wo-coverflow-top">
            <span className="text-label-sm wo-coverflow-hint">
              Geser atau pilih kartu
            </span>
            <div className="wo-coverflow-arrows">
              <button
                type="button"
                className="wo-coverflow-arrow"
                aria-label="Paket sebelumnya"
                onClick={handlePrev}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                className="wo-coverflow-arrow"
                aria-label="Paket berikutnya"
                onClick={handleNext}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <div className="wo-coverflow-track" role="region" aria-label="Pilihan paket WO">
            {SERVICE_PACKAGES.map((pkg, idx) => {
              const offset = getRelativeOffset(idx, activeIndex, total)
              const isActive = offset === 0
              const isSide = Math.abs(offset) === 1
              const cardClass = isActive
                ? 'wo-coverflow-card wo-coverflow-card--active'
                : offset < 0
                  ? 'wo-coverflow-card wo-coverflow-card--prev'
                  : 'wo-coverflow-card wo-coverflow-card--next'

              return (
                <article
                  key={pkg.slug}
                  className={cardClass}
                  aria-hidden={!isActive && !isSide}
                  onClick={() => {
                    if (isActive) {
                      handleOpenDetail(pkg.slug)
                    } else {
                      setActiveIndex(idx)
                    }
                  }}
                >
                  <div className="wo-coverflow-media">
                    <img src={pkg.image} alt={pkg.imageAlt} />
                    <span
                      className={`wo-card-pill text-label-sm ${pkg.primaryAction ? 'wo-card-pill--featured' : ''}`}
                    >
                      {pkg.pillLabel}
                    </span>
                  </div>

                  <div className="wo-coverflow-info">
                    <div className="wo-coverflow-meta">
                      <h3 className="wo-coverflow-title">{pkg.title}</h3>
                      <p className="wo-coverflow-spec tabular-nums">
                        {pkg.specs.durasi} · {pkg.specs.tim}
                      </p>
                    </div>
                    <span className="wo-coverflow-price tabular-nums">
                      {pkg.priceCompact}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="wo-coverflow-bottom">
            <div className="sheet-dots" role="tablist" aria-label="Pilih kartu paket">
              {SERVICE_PACKAGES.map((pkg, idx) => (
                <button
                  key={pkg.slug}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Tampilkan paket ${pkg.tabLabel}`}
                  className={`sheet-dot ${idx === activeIndex ? 'sheet-dot--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            <span className="wo-coverflow-counter tabular-nums">
              0{activeIndex + 1} / 0{total}
            </span>
          </div>
        </div>

        <div className="sheet-footer">
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => handleOpenDetail(activePkg.slug)}
          >
            <span className="text-label-lg">
              Pilih {activePkg.title}
            </span>
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-full"
            onClick={handleOpenAll}
          >
            <span className="text-label-lg">Lihat Semua Paket</span>
          </button>
        </div>
      </div>
    </div>
  )
}
