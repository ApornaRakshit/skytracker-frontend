import Skyline from './Skyline'
import Navigation from './Navigation'

function SiteFooter() {
  return (
    <footer className="site-footer">

      <Skyline />

      <div className="footer-content">

        <Navigation />

        <p>
          Sky Tracker Limited © Website 2012
        </p>

      </div>

    </footer>
  )
}

export default SiteFooter