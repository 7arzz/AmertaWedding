import { useRef } from 'react'
import {
  PORTFOLIO_ITEMS,
  PROCESS_STEPS,
  SERVICE_PACKAGES,
  TESTIMONIALS,
} from '../data/weddingData'
import { usePageMotion } from '../hooks/useMotion'

export default function BerandaPage({ onNavigate, onOpenSheet }) {
  const pageRef = useRef(null)

  usePageMotion(pageRef, [])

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

      {/* Service Packages Section (All Packages Visible) + 4-Step Process */}
      <section id="layanan" className="container section snap-section">
        <div className="section-stack">
          <div className="section-header-row" data-gsap="reveal">
            <div className="section-intro">
              <h2 className="text-headline-lg">Layanan yang Disesuaikan dengan Ritme Anda</h2>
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
                <span className="text-label-lg">Kartu Layanan</span>
              </button>
            </div>
          </div>

          <p className="snap-hint text-label-sm">
            <span className="material-symbols-outlined" aria-hidden="true">
              swipe
            </span>
            <span>Geser untuk melihat semua paket</span>
          </p>

          <div
            className="packages-grid snap-carousel"
            data-gsap="stagger-group"
            style={{ paddingBottom: 0 }}
          >
            {SERVICE_PACKAGES.map((pkg) => (
              <article
                key={pkg.slug}
                className={`package-card snap-slide ${pkg.primaryAction ? 'package-card--featured' : ''}`}
                data-gsap="stagger-item"
              >
                <div className="package-card-top">
                  <header className="package-card-head">
                    {pkg.primaryAction && (
                      <span className="text-label-sm package-featured-badge">
                        Paling Diminati
                      </span>
                    )}
                    <span className="text-label-sm meta-primary">{pkg.badge}</span>
                    <h3 className="text-title-lg">{pkg.title}</h3>
                    <span className="text-title-md package-price tabular-nums">
                      {pkg.priceShort}
                    </span>
                  </header>

                  <p className="text-body-md card-copy">{pkg.summaryHome}</p>

                  <ul className="checklist-stack text-body-md">
                    {pkg.homeBullets.map((bullet) => (
                      <li key={bullet} className="checklist-item">
                        <span className="material-symbols-outlined" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="panel-actions">
                  <a
                    href={`#/layanan/${pkg.slug}`}
                    className="btn btn-full package-btn"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate({ page: 'detail', slug: pkg.slug })
                    }}
                  >
                    <span className="text-label-lg">Lihat Detail Layanan</span>
                  </a>
                </footer>
              </article>
            ))}
          </div>

          {/* 4-Step Process integrated inside the same page */}
          <div className="section-stack" style={{ paddingTop: '24px' }}>
            <div className="section-intro" data-gsap="reveal">
              <h3 className="text-headline-md">Alur Kerja Terstruktur</h3>
              <p className="text-body-lg section-desc">
                Empat tahapan utama yang menjaga persiapan Anda tetap terarah tanpa kejutan di
                minggu terakhir.
              </p>
            </div>

            <div className="process-grid snap-carousel" data-gsap="stagger-group">
              {PROCESS_STEPS.map((step) => (
                <div key={step.step} className="process-card snap-slide" data-gsap="stagger-item">
                  <span className="text-label-sm meta-primary">{step.step}</span>
                  <h4 className="text-title-lg">{step.title}</h4>
                  <p className="text-body-md card-copy">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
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
