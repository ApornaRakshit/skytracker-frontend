
import { Link } from 'react-router-dom'

// Temporary demonstration logos.
// Replace logo with the actual PNG, WebP or SVG file
// for each client when those assets are available.

const clients = Array.from({ length: 21 }, (_, index) => ({
  id: index + 1,
  name: `Client ${String(index + 1).padStart(2, '0')}`,
  logo: null,
  logoText: `CLIENT ${String(index + 1).padStart(2, '0')}`,
  style: `wordmark-style-${(index % 5) + 1}`,
}))

function Clients() {
  return (
    <main className="clients-page">

      {/* Top gradient line */}
      <div className="clients-top-gradient" />

      <div className="clients-shell">

        {/* Decorative background typography */}
        <div className="clients-watermark" aria-hidden="true">
          SKY
        </div>

        {/* Heading and breadcrumb */}
        <header className="clients-intro">

          <nav className="clients-breadcrumb" aria-label="Breadcrumb">

            <Link to="/">SKY TRACKER</Link>

            <span>/</span>

            <span>PORTFOLIO</span>

            <span>/</span>

            <span>CLIENTS</span>

          </nav>

          <div className="clients-heading">
            <span>OUR CLIENTS</span>
          </div>

        </header>

        {/* Client logo gallery */}
        <section
          className="clients-grid"
          aria-label="Our client logos"
        >

          {clients.map((client) => (

            <div className="client-logo-cell" key={client.id}>

              {client.logo ? (

                <img
                  src={client.logo}
                  alt={client.name}
                  className="client-logo-image"
                  loading="lazy"
                />

              ) : (

                <span
                  className={`client-wordmark ${client.style}`}
                >
                  {client.logoText}
                </span>

              )}

            </div>

          ))}

        </section>

        {/* Bottom caption */}
        <div className="clients-caption">
          <span>SKY TRACKER LIMITED</span>
          <span>OUR PARTNERS & CLIENTS</span>
        </div>

      </div>

    </main>
  )
}

export default Clients
