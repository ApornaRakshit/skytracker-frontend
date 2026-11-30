import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const FALLBACK_LINKS = [
  { id: 'home', label: 'Home', url: '/', target: '_self' },
  { id: 'about', label: 'About Us', url: '/about', target: '_self' },
  { id: 'clients', label: 'Clients', url: '/clients', target: '_self' },
  { id: 'webmail', label: 'Webmail', url: 'https://webmail.skytrackerbd.biz', target: '_blank' },
  { id: 'contact', label: 'Contact', url: '/contact', target: '_self' }
];

function Navigation({ location = 'footer', textColor = '#FFFFFF', showSeparators = true }) {
  const { navigation } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = (navigation || []).filter(
    (item) => (item.menu_location || 'footer') === location
  );
  const links = filtered.length > 0 ? filtered : FALLBACK_LINKS;
  const isHeader = location === 'header';

  return (
    <div className={`site-navigation-wrapper ${isHeader ? 'site-navigation-wrapper--header' : 'site-navigation-wrapper--footer'}`}>
      {isHeader && (
        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          style={{
            color: textColor,
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '6px',
            padding: '6px 10px',
            display: 'none',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer'
          }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      )}

      <nav
        className={`site-navigation ${isHeader ? 'site-navigation--header' : 'site-navigation--footer'} ${mobileOpen ? 'is-open' : ''}`}
        aria-label={`${location} navigation`}
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: isHeader ? 'nowrap' : 'wrap',
          justifyContent: isHeader ? 'flex-end' : 'center',
          gap: isHeader ? '28px' : '12px'
        }}
      >
        {links.map((item, index) => {
          const isExternal =
            item.url?.startsWith('http://') || item.url?.startsWith('https://');
          const isPlaceholder = !item.url || item.url === '#';

          return (
            <div
              key={item.id || `${location}-${item.label}-${index}`}
              className="nav-item"
              style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
            >
              {isPlaceholder ? (
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="nav-link"
                  style={{ color: textColor, textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}
                >
                  {item.label}
                </a>
              ) : isExternal ? (
                <a
                  href={item.url}
                  target={item.target || '_blank'}
                  rel="noreferrer"
                  className="nav-link"
                  style={{ color: textColor, textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  to={item.url}
                  end={item.url === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                  style={({ isActive }) => ({
                    color: textColor,
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: isActive ? 600 : 500,
                    paddingBottom: isHeader ? '6px' : '0',
                    borderBottom: isHeader && isActive ? '3px solid #ED1725' : '3px solid transparent',
                    transition: 'border-color 0.2s ease'
                  })}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              )}

              {showSeparators && !isHeader && index !== links.length - 1 && (
                <span className="nav-separator" style={{ color: textColor, opacity: 0.7 }} aria-hidden="true">
                  |
                </span>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export default Navigation;
