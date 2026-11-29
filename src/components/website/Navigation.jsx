import { NavLink } from 'react-router-dom'

function Navigation() {

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Clients', path: '/clients' },
    { name: 'Webmail', path: null },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="site-navigation">

      {links.map((item, index) => (

        <div key={item.name} className="nav-item">

          {item.path ? (

            <NavLink to={item.path}>
              {item.name}
            </NavLink>

          ) : (

            <a
              href="#"
              onClick={(event) => event.preventDefault()}
              title="Webmail URL will be configured later"
            >
              {item.name}
            </a>

          )}

          {index !== links.length - 1 && (
            <span>|</span>
          )}

        </div>

      ))}

    </nav>
  )
}

export default Navigation