import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import api from '../services/api'

import SiteHeader from '../components/website/SiteHeader'
import SiteFooter from '../components/website/SiteFooter'

function PublicLayout() {
  const location = useLocation()

  useEffect(() => {
    api.post('/public/visit', { page: location.pathname }).catch(() => {})
  }, [location.pathname])

  return (
    <div className="public-layout">

      <SiteHeader />

      <main>
        <Outlet />
      </main>

      <SiteFooter />

    </div>
  )
}

export default PublicLayout