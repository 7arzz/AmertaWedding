import { useRef } from 'react'
import { SERVICE_PACKAGES } from '../data/weddingData'
import { usePageMotion } from '../hooks/useMotion'

export default function DetailLayananPage({ slug, onNavigate }) {
  const pageRef = useRef(null)
  const pkg =
    SERVICE_PACKAGES.find((item) => item.slug === slug) || SERVICE_PACKAGES[0]

  usePageMotion(pageRef, [pkg.slug])

  return (
    <div ref={pageRef}>
      <section className="container detail-section">
        {/* Back Link */}
        <div data-gsap="hero-item">
          <a
            href="#/#layanan"
            className="back-link"
            onClick={(e) => {
              e.preventDefault()
              onNavigate({ page: 'beranda', section: 'layanan' })
            }}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
            <span className="text-label-lg">Kembali ke Daftar Layanan</span>
          </a>
        </div>

        {/* Detail Hero & Sticky Booking Aside */}
        <div className="detail-grid">
          <div className="detail-main">
            <div className="detail-header">
              <span data-gsap="hero-item" className="text-label-sm meta-primary">
                {pkg.detailBadge}
              </span>
              <h1 data-gsap="hero-item" className="text-display-lg">
                {pkg.title}
              </h1>
              <p data-gsap="hero-item" className="text-body-lg hero-subtitle">
                {pkg.summaryDetail}
              </p>
            </div>

            <div className="detail-media" data-gsap="hero-media">
              <img src={pkg.image} alt={pkg.imageAlt} data-parallax="16" />
            </div>

            {/* 3-Phase Breakdown */}
            <div className="phases-wrap">
              <h2 data-gsap="reveal" className="text-headline-lg">
                Rincian Cakupan Kerja
              </h2>

              <div className="phases-list" data-gsap="stagger-group">
                {pkg.phases.map((phase) => (
                  <article key={phase.label} className="phase-card" data-gsap="stagger-item">
                    <span className="text-label-sm meta-secondary">{phase.label}</span>
                    <h3 className="text-title-lg">{phase.title}</h3>
                    <ul className="phase-bullets text-body-md">
                      {phase.items.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Summary & Booking Card */}
          <aside className="detail-aside" data-gsap="hero-item">
            <div className="booking-card">
              <div className="booking-price-block">
                <span className="text-label-sm meta-secondary">Estimasi Investasi</span>
                <span className="text-headline-lg tabular-nums">{pkg.priceValue}</span>
                <span className="text-body-md card-copy">
                  Menyesuaikan jumlah tamu &amp; lokasi acara
                </span>
              </div>

              <dl className="specs-grid text-body-md">
                <div className="spec-item">
                  <dt className="text-label-sm spec-label">Durasi Kerja</dt>
                  <dd className="text-label-lg tabular-nums">{pkg.specs.durasi}</dd>
                </div>
                <div className="spec-item">
                  <dt className="text-label-sm spec-label">Tim Hari-H</dt>
                  <dd className="text-label-lg tabular-nums">{pkg.specs.tim}</dd>
                </div>
                <div className="spec-item">
                  <dt className="text-label-sm spec-label">Kapasitas Tamu</dt>
                  <dd className="text-label-lg tabular-nums">{pkg.specs.kapasitas}</dd>
                </div>
                <div className="spec-item">
                  <dt className="text-label-sm spec-label">Cakupan Kota</dt>
                  <dd className="text-label-lg">{pkg.specs.kota}</dd>
                </div>
              </dl>

              <div className="booking-actions">
                <a
                  href="https://wa.me/6281284002910"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-full btn-lg"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chat
                  </span>
                  <span className="text-label-lg">Jadwalkan Konsultasi</span>
                </a>

                <a
                  href="#/#layanan"
                  className="btn btn-secondary btn-full"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate({ page: 'beranda', section: 'layanan' })
                  }}
                >
                  <span className="text-label-lg">Bandingkan Paket Lain</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
