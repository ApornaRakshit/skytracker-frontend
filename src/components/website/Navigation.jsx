import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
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
  const { pathname } = useLocation();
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
          paddingBottom: isHeader ? (isSub ? '4px' : '6px') : '0',
          borderBottom: isHeader && isActive ? `${isSub ? '2px' : '3px'} solid #22C55E` : '3px solid transparent',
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
        className={`site-navigation ${isHeader ? 'site-navigation--header max-md:!w-max max-md:px-6 max-md:!left-auto max-md:!right-0 max-md:!-mt-3 max-md:rounded-bl-xl max-md:!bg-[#0a1410]/80 max-md:backdrop-blur-xl max-md:border-l max-md:border-b max-md:border-[#22C55E]/30 max-md:shadow-[0_12px_32px_rgba(0,0,0,0.45)] max-md:items-start max-md:text-left' : 'site-navigation--footer'} ${mobileOpen ? 'is-open' : ''}`}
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
          const isChildActive = hasChildren && children.some((c) => c.url && pathname === c.url);
          const desktopCols = Math.max(1, Math.ceil(children.length / 5));

          return (
            <div
              key={item.id || `${location}-${item.label}-${index}`}
              className={`nav-item relative ${isHeader ? 'flex flex-col items-start md:flex-row md:items-center gap-2 w-full md:w-auto' : 'flex items-center gap-2'}`}
              onMouseEnter={() => hasChildren && window.innerWidth >= 768 && setOpenSubId(item.id)}
              onMouseLeave={() => hasChildren && window.innerWidth >= 768 && setOpenSubId(null)}
            >
              {hasChildren ? (
                <div className="flex items-center justify-start gap-1.5 w-full md:w-auto">
                  {item.url && item.url !== '#' && pathname !== item.url ? (
                    <NavLink
                      to={item.url}
                      className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                      style={{
                        color: textColor,
                        textDecoration: 'none',
                        fontSize: '14px',
                        fontWeight: isChildActive ? 600 : 500,
                        paddingBottom: isHeader ? '6px' : '0',
                        borderBottom: isHeader && isChildActive ? '3px solid #22C55E' : '3px solid transparent',
                        transition: 'border-color 0.2s ease'
                      }}
                      onClick={() => {
                        setMobileOpen(false);
                        setOpenSubId(null);
                      }}
                    >
                      {item.label}
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setOpenSubId((prev) => (prev === item.id ? null : item.id))}
                      aria-expanded={openSubId === item.id}
                      className={`nav-link no-underline inline-flex items-center cursor-pointer bg-transparent border-0 ${isChildActive || pathname === item.url ? 'is-active' : ''}`}
                      style={{
                        color: textColor,
                        textDecoration: 'none',
                        fontSize: '14px',
                        fontWeight: isChildActive || pathname === item.url ? 600 : 500,
                        paddingBottom: isHeader ? '6px' : '0',
                        borderBottom:
                          isHeader && (isChildActive || pathname === item.url)
                            ? '3px solid #22C55E'
                            : '3px solid transparent',
                        transition: 'border-color 0.2s ease'
                      }}
                    >
                      {item.label}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpenSubId((prev) => (prev === item.id ? null : item.id))}
                    aria-label={`Toggle ${item.label} submenu`}
                    style={{
                      color: textColor,
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '0 0 6px 0',
                      display: 'inline-flex',
                      alignItems: 'center'
                    }}
                  >
                    <ChevronDown size={14} className={`transition-transform duration-200 ${openSubId === item.id ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-start gap-1.5 w-full md:w-auto">
                  {renderLink(item)}
                </div>
              )}

              {hasChildren && openSubId === item.id && (
                <div
                  className="w-full md:w-max md:absolute md:top-full md:right-0 md:pt-2.5 z-50"
                >
                  <div
                    className="pl-4 pt-1 md:px-4 md:py-2.5 md:rounded-xl md:border md:border-[#22C55E]/35 md:bg-[#0a1410]/90 md:backdrop-blur-xl md:shadow-[0_12px_32px_rgba(34,197,94,0.18)] grid grid-cols-1 gap-1.5 [&_a]:!text-white [&_a]:!text-[14px] [&_a]:!font-semibold [&_a]:inline-block md:grid-cols-[repeat(var(--nav-cols),minmax(110px,max-content))]"
                    style={{ '--nav-cols': desktopCols }}
                  >
                    {children.map((sub) => (
                      <div
                        key={sub.id}
                        className="py-1.5 md:py-1 transition-colors text-left hover:opacity-80"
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
