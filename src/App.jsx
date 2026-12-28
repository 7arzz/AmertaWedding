import { useCallback, useEffect, useState } from 'react'
import BottomNav from './components/BottomNav'
import Footer from './components/Footer'
import Header from './components/Header'
import LayananBottomSheet from './components/LayananBottomSheet'
import BerandaPage from './pages/BerandaPage'
import DetailLayananPage from './pages/DetailLayananPage'

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#/, '')
  if (!raw || raw === '/' || raw === '/beranda') {
    return { page: 'beranda', section: null, slug: null }
  }
  if (raw.startsWith('/layanan/')) {
    const slug = raw.slice('/layanan/'.length).split('?')[0]
    return { page: 'detail', section: null, slug }
  }
  if (raw === '/layanan') {
    return { page: 'beranda', section: 'layanan', slug: null }
  }
  if (raw.startsWith('/#')) {
    return { page: 'beranda', section: raw.slice(2), slug: null }
  }
  return { page: 'beranda', section: null, slug: null }
}

export default function App() {
  const [route, setRoute] = useState(parseHashRoute)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('beranda')

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Track visible section on Beranda for active Bottom Nav indicator
  useEffect(() => {
    if (route.page !== 'beranda') return undefined
    const sectionIds = ['beranda', 'portofolio', 'layanan', 'testimoni']
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { threshold: [0.25, 0.5], rootMargin: '-15% 0px -35% 0px' },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [route.page])

  useEffect(() => {
    if (route.section) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(route.section)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 80)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  const handleNavigate = useCallback(({ page, section = null, slug = null }) => {
    setSheetOpen(false)
    if (page === 'detail' && slug) {
      window.location.hash = `#/layanan/${slug}`
      setRoute({ page: 'detail', section: null, slug })
      return
    }
    if (section) {
      window.location.hash = `#/#${section}`
      setRoute({ page: 'beranda', section, slug: null })
      setActiveSection(section)
      const el = document.getElementById(section)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }
    window.location.hash = '#/'
    setRoute({ page: 'beranda', section: null, slug: null })
    setActiveSection('beranda')
  }, [])

  const handleToggleSheet = useCallback((nextState) => {
    if (typeof nextState === 'boolean') {
      setSheetOpen(nextState)
      return
    }
    setSheetOpen((prev) => !prev)
  }, [])

  return (
    <div className="app-shell">
      <Header
        currentPage={route.page}
        onNavigate={handleNavigate}
        onOpenSheet={() => setSheetOpen(true)}
      />

      <main className="app-main">
        {route.page === 'beranda' && (
          <BerandaPage
            onNavigate={handleNavigate}
            onOpenSheet={() => setSheetOpen(true)}
          />
        )}
        {route.page === 'detail' && (
          <DetailLayananPage slug={route.slug} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer />

      <BottomNav
        currentPage={route.page}
        activeSection={activeSection}
        sheetOpen={sheetOpen}
        onNavigate={handleNavigate}
        onToggleSheet={handleToggleSheet}
      />

      <LayananBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  )
}
