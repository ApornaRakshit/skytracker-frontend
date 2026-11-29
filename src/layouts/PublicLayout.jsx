import { Outlet } from 'react-router-dom'

import SiteHeader from '../components/website/SiteHeader'
import SiteFooter from '../components/website/SiteFooter'

function PublicLayout() {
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