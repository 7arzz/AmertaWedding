export default function Header({ currentPage, onNavigate, onOpenSheet }) {
  const handleNav = (e, target) => {
    e.preventDefault()
    onNavigate(target)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#/"
          className="brand-link"
          onClick={(e) => handleNav(e, { page: 'beranda' })}
        >
          <span className="material-symbols-outlined brand-icon" aria-hidden="true">
            spa
          </span>
          <span className="text-title-lg">amertaOrganizer</span>
        </a>

        <nav aria-label="Navigasi utama" className="header-nav">
          <a
            href="#/#portofolio"
            className="text-label-lg nav-link"
            onClick={(e) => handleNav(e, { page: 'beranda', section: 'portofolio' })}
          >
            Portofolio
          </a>
          <a
            href="#/#layanan"
            aria-current={currentPage === 'detail' ? 'page' : undefined}
            className={`text-label-lg nav-link ${currentPage === 'detail' ? 'nav-link--active' : ''}`}
            onClick={(e) => handleNav(e, { page: 'beranda', section: 'layanan' })}
          >
            Layanan
          </a>
          <a
            href="#/#testimoni"
            className="text-label-lg nav-link"
            onClick={(e) => handleNav(e, { page: 'beranda', section: 'testimoni' })}
          >
            Testimoni
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-sheet-trigger"
            aria-label="Buka menu paket layanan"
            onClick={onOpenSheet}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              layers
            </span>
          </button>

          <a
            href="https://wa.me/6281284002910"
            target="_blank"
            rel="noreferrer"
            className={`btn btn-primary ${currentPage === 'beranda' ? 'btn-sm-mobile' : 'btn-sm'}`}
          >
            <span className="text-label-lg">Konsultasi</span>
          </a>
        </div>
      </div>
    </header>
  )
}
