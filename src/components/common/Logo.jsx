import { Link } from 'react-router-dom'

function Logo() {
  return (
    <Link to="/" className="brand-logo">

      <div className="brand-symbol">
        ST
      </div>

      <div className="brand-content">

        <h1>
          SKY TRACKER
        </h1>

        <p>
          EVENT ACTIVATION | DISTRIBUTION
        </p>

      </div>

    </Link>
  )
}

export default Logo