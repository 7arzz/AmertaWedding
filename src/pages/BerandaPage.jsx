import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import {
  PACKAGE_FILTERS,
  PORTFOLIO_ITEMS,
  PROCESS_STEPS,
  SERVICE_PACKAGES,
  TESTIMONIALS,
} from '../data/weddingData'
import { useHorizontalParallax, usePageMotion } from '../hooks/useMotion'

const PROCESS_ICONS = ['forum', 'storefront', 'event_note', 'celebration']

export default function BerandaPage({ onNavigate, onOpenSheet }) {
  const pageRef = useRef(null)
  const processSectionRef = useRef(null)
  const processViewportRef = useRef(null)
  const processTrackRef = useRef(null)
  const progressFillRef = useRef(null)
  const processTriggerRef = useRef(null)
  const catalogGridRef = useRef(null)
  const hasMountedFilter = useRef(false)
  const [activePackageFilter, setActivePackageFilter] = useState('semua')
  const [activeStepIndex, setActiveStepIndex] = useState(0)

  usePageMotion(pageRef, [])
  useHorizontalParallax(
    processSectionRef,
    processViewportRef,
    processTrackRef,
    progressFillRef,
    processTriggerRef,
    PROCESS_STEPS.length,
    setActiveStepIndex,
  )

  const filteredPackages =
    activePackageFilter === 'semua'
      ? SERVICE_PACKAGES
      : SERVICE_PACKAGES.filter((pkg) => pkg.category === activePackageFilter)

  // GSAP stagger transition when filtering WO packages
  useEffect(() => {
    if (!hasMountedFilter.current) {
      hasMountedFilter.current = true
      return
    }
    const grid = catalogGridRef.current
    if (!grid) return
    const cards = grid.querySelectorAll('.wo-catalog-card')
    if (cards.length === 0) return
    gsap.fromTo(
      cards,
      { y: 20, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    )
  }, [activePackageFilter])

  const scrollToProcessStep = useCallback((nextIdx) => {
    const clamped = Math.max(0, Math.min(PROCESS_STEPS.length - 1, nextIdx))
    const st = processTriggerRef.current
    if (st) {
      const ratio = PROCESS_STEPS.length > 1 ? clamped / (PROCESS_STEPS.length - 1) : 0
      const targetY = st.start + ratio * (st.end - st.start)
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      setActiveStepIndex(clamped)
      return
    }
    const track = processTrackRef.current
    if (!track) return
    const cards = track.querySelectorAll('.process-scroll-card')
    const target = cards[clamped]
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
      setActiveStepIndex(clamped)
    }
  }, [])

  return (
    <div ref={pageRef} className="page-snap-root">
      {/* Hero Section */}
      <section id="beranda" className="container hero-section snap-section">
        <div className="hero-grid">
          <div className="hero-copy" data-parallax-float="22">
            <div className="hero-text">
              <span data-gsap="hero-item" className="text-label-sm hero-eyebrow">
                Jakarta • Yogyakarta • Bali
              </span>
              <h1 data-gsap="hero-item" className="text-display-lg">
                Merangkai Perayaan Pernikahan yang Tenang &amp; Bermakna
              </h1>
              <p data-gsap="hero-item" className="text-body-lg hero-subtitle">
                Kami mendampingi pasangan merancang perayaan intim hingga pernikahan destinasi
                dengan kurasi vendor tepercaya, linimasa terukur, dan koordinasi jarak jauh yang
                rapi.
              </p>
            </div>

            <div data-gsap="hero-item" className="availability-actions">
              <a
                href="#/#layanan"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate({ page: 'beranda', section: 'layanan' })
                }}
              >
                <span className="text-label-lg">Lihat Paket Layanan</span>
              </a>

              <a
                href="#/#portofolio"
                className="btn btn-secondary"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate({ page: 'beranda', section: 'portofolio' })
                }}
              >
                <span className="text-label-lg">Lihat Kisah Pernikahan</span>
              </a>
            </div>
          </div>

          <div className="hero-media-col">
            <div className="hero-media" data-gsap="hero-media">
              <img
                src="/images/hero_wedding_bali.jpg"
                alt="Meja jamuan pernikahan terbuka di Ubud Bali saat matahari terbenam dengan dekorasi terakota dan linen hangat"
                data-parallax="16"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio 3-Column Section (All Items Visible) */}
      <section id="portofolio" className="section-muted snap-section">
        <div className="container section-stack">
          <div className="section-header-row" data-gsap="reveal">
            <div className="section-intro">
              <h2 className="text-headline-lg">Kisah Pernikahan Terkurasi</h2>
              <p className="text-body-lg section-desc">
                Setiap perayaan dirancang menyesuaikan karakter pasangan, lanskap lokasi, dan
                kenyamanan tamu yang hadir.
              </p>
            </div>
          </div>

          <p className="snap-hint text-label-sm">
            <span className="material-symbols-outlined" aria-hidden="true">
              swipe
            </span>
            <span>Geser untuk melihat kisah lainnya</span>
          </p>

          <div className="portfolio-grid snap-carousel" data-gsap="stagger-group">
            {PORTFOLIO_ITEMS.map((item) => (
              <article
                key={item.id}
                className="portfolio-card snap-slide"
                data-gsap="stagger-item"
              >
                <div className="portfolio-card-media">
                  <img src={item.image} alt={item.alt} data-parallax="10" />
                </div>
                <div className="portfolio-card-body">
                  <header className="portfolio-card-header">
                    <span className="text-label-sm meta-secondary tabular-nums">
                      {item.meta}
                    </span>
                    <h3 className="text-title-lg">{item.couple}</h3>
                  </header>
                  <p className="text-body-md card-copy">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Packages Section (Catalog Card Deck Style) + 4-Step Process */}
      <section id="layanan" className="container section snap-section">
        <div className="section-stack">
          <div className="section-header-row" data-gsap="reveal">
            <div className="section-intro">
              <div className="wo-section-title-row">
                <h2 className="text-headline-lg">Pilih Paket Layanan</h2>
                <span className="wo-count-badge text-label-sm tabular-nums">
                  {filteredPackages.length} paket
                </span>
              </div>
              <p className="text-body-lg section-desc">
                Baik Anda merencanakan dari luar kota maupun sudah memiliki sebagian vendor, kami
                menjaga setiap detail tetap selaras hingga hari acara.
              </p>
            </div>

            <div className="panel-actions">
              <button
                type="button"
                className="btn btn-primary mobile-only-btn"
                onClick={onOpenSheet}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  layers
                </span>
                <span className="text-label-lg">Kartu Paket</span>
              </button>
            </div>
          </div>

          {/* Filter Pill Bar (matching amertarental.vercel.app) */}
          <div className="wo-filter-scroll">
            <div
              className="wo-filter-bar"
              role="tablist"
              aria-label="Filter paket wedding organizer"
            >
              {PACKAGE_FILTERS.map((filter) => {
                const isSelected = activePackageFilter === filter.id
                const count =
                  filter.id === 'semua'
                    ? SERVICE_PACKAGES.length
                    : SERVICE_PACKAGES.filter((p) => p.category === filter.id).length
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`wo-filter-pill ${isSelected ? 'wo-filter-pill--active' : ''}`}
                    onClick={() => setActivePackageFilter(filter.id)}
                  >
                    {filter.id === 'semua' ? `${filter.label} (${count})` : filter.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div ref={catalogGridRef} className="wo-catalog-grid" data-gsap="stagger-group">
            {filteredPackages.map((pkg, idx) => (
              <article
                key={pkg.slug}
                className={`wo-catalog-card ${pkg.primaryAction ? 'wo-catalog-card--featured' : ''}`}
                style={{
                  '--stack-top': `${136 + idx * 10}px`,
                  '--stack-z': idx + 1,
                }}
                data-gsap="stagger-item"
              >
                <button
                  type="button"
                  className="wo-catalog-media"
                  aria-label={`Lihat detail paket ${pkg.title}`}
                  onClick={() => onNavigate({ page: 'detail', slug: pkg.slug })}
                >
                  <img src={pkg.image} alt={pkg.imageAlt} data-parallax="10" />
                  <span
                    className={`wo-card-pill text-label-sm ${pkg.primaryAction ? 'wo-card-pill--featured' : ''}`}
                  >
                    {pkg.pillLabel}
                  </span>
                  <span className="wo-card-index tabular-nums">
                    0{idx + 1} / 0{filteredPackages.length}
                  </span>
                </button>

                <div className="wo-catalog-body">
                  <button
                    type="button"
                    className="wo-catalog-title-btn"
                    onClick={() => onNavigate({ page: 'detail', slug: pkg.slug })}
                  >
                    <h3 className="wo-catalog-title">{pkg.title}</h3>
                  </button>
                  <p className="wo-catalog-specs tabular-nums">
                    {pkg.specs.durasi} · {pkg.specs.tim}
                  </p>
                  <p className="wo-catalog-desc">{pkg.summaryList}</p>
                </div>

                <footer className="wo-catalog-footer">
                  <div className="wo-catalog-price-block">
                    <div className="wo-catalog-price-row">
                      <span className="wo-catalog-price tabular-nums">{pkg.priceValue}</span>
                    </div>
                    <span className="wo-catalog-price-sub tabular-nums">
                      {pkg.specs.kapasitas} · {pkg.tabLabel}
                    </span>
                  </div>

                  <a
                    href={`#/layanan/${pkg.slug}`}
                    className="btn btn-primary wo-catalog-cta"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate({ page: 'detail', slug: pkg.slug })
                    }}
                  >
                    <span className="text-label-lg">Detail</span>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated 4-Step Process Section: Pinned Vertical-to-Horizontal Scroll */}
      <section
        id="alur-kerja"
        ref={processSectionRef}
        className="process-scroll-band"
        aria-label="Alur Kerja Terstruktur"
      >
        <div className="container process-scroll-section">
          <div className="process-scroll-head">
            <div className="section-intro">
              <h2 className="text-headline-md">Alur Kerja Terstruktur</h2>
              <p className="text-body-lg section-desc">
                Empat tahapan utama yang menjaga persiapan Anda tetap terarah tanpa kejutan di
                minggu terakhir.
              </p>
            </div>

            <div className="process-scroll-arrows" aria-label="Navigasi alur kerja">
              <button
                type="button"
                className="wo-coverflow-arrow"
                aria-label="Tahap sebelumnya"
                disabled={activeStepIndex === 0}
                onClick={() => scrollToProcessStep(activeStepIndex - 1)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                className="wo-coverflow-arrow"
                aria-label="Tahap berikutnya"
                disabled={activeStepIndex === PROCESS_STEPS.length - 1}
                onClick={() => scrollToProcessStep(activeStepIndex + 1)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <div className="process-progress-row" aria-hidden="true">
            <div className="process-progress-track">
              <div ref={progressFillRef} className="process-progress-fill" />
            </div>
            <span className="process-progress-counter tabular-nums">
              0{activeStepIndex + 1} / 0{PROCESS_STEPS.length}
            </span>
          </div>

          <div ref={processViewportRef} className="process-scroll-viewport">
            <div ref={processTrackRef} className="process-scroll-track">
              {PROCESS_STEPS.map((step, idx) => (
                <article
                  key={step.step}
                  className={`process-scroll-card ${idx === activeStepIndex ? 'process-scroll-card--active' : ''}`}
                  onClick={() => scrollToProcessStep(idx)}
                >
                  <div className="process-scroll-icon-wrap">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {PROCESS_ICONS[idx] || 'check_circle'}
                    </span>
                  </div>
                  <div className="process-scroll-content">
                    <span className="process-scroll-label tabular-nums">
                      TAHAP 0{idx + 1}
                    </span>
                    <h3 className="text-title-lg">{step.title}</h3>
                    <p className="text-body-md card-copy">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="process-scroll-hint text-label-sm">
            <span className="material-symbols-outlined" aria-hidden="true">
              swipe_left
            </span>
            <span>Scroll ke bawah untuk menggeser tahapan</span>
          </p>
        </div>
      </section>

      {/* Testimonials Section with Mobile Scroll Snap */}
      <section id="testimoni" className="section-muted snap-section">
        <div className="container section-stack">
          <div className="section-intro" data-gsap="reveal">
            <h2 className="text-headline-lg">Cerita dari Pasangan Kami</h2>
            <p className="text-body-lg section-desc">
              Pengalaman nyata merencanakan perayaan bersama tim amertaOrganizer.
            </p>
          </div>

          <div className="testimonials-grid snap-carousel" data-gsap="stagger-group">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="testimonial-card snap-slide"
                data-gsap="stagger-item"
              >
                <p className="text-body-lg">{t.quote}</p>
                <footer className="testimonial-author">
                  <span className="text-title-md">{t.couple}</span>
                  <span className="text-label-sm meta-secondary">{t.meta}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
