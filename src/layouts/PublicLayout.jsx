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

  const path = location.pathname
  const pageBg =
    path === '/'
      ? theme.home_bg
      : path === '/about'
      ? theme.about_bg
      : path === '/clients'
      ? theme.clients_bg
      : path === '/contact'
      ? theme.contact_bg
      : theme.custom_bg

  const navbarStyle = theme.navbar_bg
    ? {
        backgroundColor: theme.navbar_glass !== false ? `${theme.navbar_bg}cc` : theme.navbar_bg,
        backdropFilter: theme.navbar_glass !== false ? 'blur(12px)' : 'none'
      }
    : undefined

  return (
    <div className="public-layout" style={pageBg ? { backgroundColor: pageBg } : undefined}>
      <SeoHead />

      <div
        className={theme.navbar_sticky !== false ? 'sticky top-0 z-50' : 'relative z-50'}
        style={navbarStyle}
      >
        <SiteHeader />
      </div>

      <main style={pageBg ? { backgroundColor: pageBg } : undefined}>
        <Outlet />
      </main>

      <div style={theme.footer_bg ? { backgroundColor: theme.footer_bg } : undefined}>
        <SiteFooter />
      </div>

    </div>
  )
}

export default PublicLayout