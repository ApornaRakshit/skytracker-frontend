import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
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
  const [openSubId, setOpenSubId] = useState(null);

  const filtered = (navigation || []).filter(
    (item) => (item.menu_location || 'footer') === location
  );
  const allLinks = filtered.length > 0 ? filtered : FALLBACK_LINKS;
  const topLinks = allLinks.filter((item) => !item.parent_id);
  const isHeader = location === 'header';

  const renderLink = (item, isSub = false) => {
    const isExternal = item.url?.startsWith('http://') || item.url?.startsWith('https://');
    const isPlaceholder = !item.url || item.url === '#';

    if (isPlaceholder) {
      return (
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="nav-link"
          style={{ color: textColor, textDecoration: 'none', fontSize: isSub ? '13px' : '14px', fontWeight: 500 }}
        >
          {item.label}
        </a>
      );
    }
    if (isExternal) {
      return (
        <a
          href={item.url}
          target={item.target || '_blank'}
          rel="noreferrer"
          className="nav-link"
          style={{ color: textColor, textDecoration: 'none', fontSize: isSub ? '13px' : '14px', fontWeight: 500 }}
          onClick={() => { setMobileOpen(false); setOpenSubId(null); }}
        >
          {item.label}
        </a>
      );
    }
    return (
      <NavLink
        to={item.url}
        end={item.url === '/'}
        className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
        style={({ isActive }) => ({
          color: textColor,
          textDecoration: 'none',
          fontSize: isSub ? '13px' : '14px',
          fontWeight: isActive ? 600 : 500,
          paddingBottom: isHeader && !isSub ? '6px' : '0',
          borderBottom: isHeader && !isSub && isActive ? '3px solid #22C55E' : '3px solid transparent',
          transition: 'border-color 0.2s ease'
        })}
        onClick={() => { setMobileOpen(false); setOpenSubId(null); }}
      >
        {item.label}
      </NavLink>
    );
  };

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
        {topLinks.map((item, index) => {
          const children = allLinks.filter((c) => c.parent_id === item.id);
          const hasChildren = isHeader && children.length > 0;

          return (
            <div
              key={item.id || `${location}-${item.label}-${index}`}
              className="nav-item relative"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              onMouseEnter={() => hasChildren && setOpenSubId(item.id)}
              onMouseLeave={() => hasChildren && setOpenSubId(null)}
            >
              <div className="flex items-center gap-1">
                {renderLink(item)}
                {hasChildren && (
                  <button
                    type="button"
                    onClick={() => setOpenSubId((prev) => (prev === item.id ? null : item.id))}
                    aria-label={`Toggle ${item.label} submenu`}
                    style={{ color: textColor, background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex' }}
                  >
                    <ChevronDown size={14} />
                  </button>
                )}
              </div>

              {hasChildren && openSubId === item.id && (
                <div
                  className="absolute top-full left-0 pt-2.5 min-w-[210px] z-50"
                >
                  <div className="rounded-xl border border-white/15 bg-[#0b111e]/95 backdrop-blur-md p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.65)] flex flex-col gap-0.5">
                    {children.map((sub) => (
                      <div
                        key={sub.id}
                        className="px-3 py-2 rounded-lg text-sm font-medium text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        {renderLink(sub, true)}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {showSeparators && !isHeader && index !== topLinks.length - 1 && (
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
