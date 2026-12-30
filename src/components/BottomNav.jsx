const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda', icon: 'home' },
  { id: 'portofolio', label: 'Portofolio', icon: 'photo_library' },
  { id: 'layanan', label: 'Layanan', icon: 'layers' },
  { id: 'testimoni', label: 'Cerita', icon: 'format_quote' },
]

export default function BottomNav({
  currentPage,
  activeSection,
  sheetOpen,
  onNavigate,
  onToggleSheet,
}) {
  const isItemActive = (id) => {
    if (sheetOpen) return id === 'layanan'
    if (id === 'layanan') return currentPage === 'detail' || (currentPage === 'beranda' && activeSection === 'layanan')
    if (currentPage !== 'beranda') return false
    if (id === 'beranda') return !activeSection || activeSection === 'beranda'
    return activeSection === id
  }

  const handlePress = (id) => {
    if (id === 'layanan') {
      onToggleSheet()
      return
    }
    if (sheetOpen) {
      onToggleSheet(false)
    }
    if (id === 'beranda') {
      onNavigate({ page: 'beranda' })
      return
    }
    onNavigate({ page: 'beranda', section: id })
  }

  return (
    <nav aria-label="Navigasi bawah seluler" className="bottom-nav">
      <div className="bottom-nav-inner">
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(item.id)
          return (
            <button
              key={item.id}
              type="button"
              className={`bottom-nav-item ${active ? 'bottom-nav-item--active' : ''}`}
              aria-current={active ? 'page' : undefined}
              aria-expanded={item.id === 'layanan' ? sheetOpen : undefined}
              onClick={() => handlePress(item.id)}
            >
              <span className="bottom-nav-pill">
                <span
                  className={`material-symbols-outlined ${active ? 'bottom-nav-icon--filled' : ''}`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </span>
              <span className="bottom-nav-label">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
