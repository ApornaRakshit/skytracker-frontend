import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SeoHead from '../components/website/SeoHead'
import { useSite } from '../context/SiteContext'
import api from '../services/api'

import SiteHeader from '../components/website/SiteHeader'
import SiteFooter from '../components/website/SiteFooter'

function PublicLayout() {
  const location = useLocation()
  const { settings } = useSite()
  const theme = settings?.theme || {}

  useEffect(() => {
    api.post('/public/visit', { page: location.pathname }).catch(() => {})
  }, [location.pathname])

  const navbarStyle = theme.navbar_bg
    ? {
        backgroundColor: theme.navbar_glass !== false ? `${theme.navbar_bg}cc` : theme.navbar_bg,
        backdropFilter: theme.navbar_glass !== false ? 'blur(12px)' : 'none'
      }
    : undefined

  return (
    <div className="public-layout">
      <SeoHead />

      <div
        className={theme.navbar_sticky !== false ? 'sticky top-0 z-50' : 'relative z-50'}
        style={navbarStyle}
      >
        <SiteHeader />
      </div>

      <main>
        <Outlet />
      </main>

      <div>
        <SiteFooter />
      </div>

    </div>
  )
}

export default PublicLayout