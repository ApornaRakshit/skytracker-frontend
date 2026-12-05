import { Search, ArrowRight } from 'lucide-react';
import Navigation from './Navigation';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

function SiteHeader({ overrideHeader, overrideSocial }) {
  const { homepage, loading } = useSite();
  const header = overrideHeader || homepage?.header || {};

  if (header.visible === false) {
    return null;
  }

  const bgColor = header.background_color || '#000000';
  const borderColor = header.border_color || '#1f1f23';
  const logoWidth = Number(header.logo_width) || 44;
  const logoHeight = Number(header.logo_height) || 44;

  return (
    <header
      className="site-header"
      style={{
        backgroundColor: bgColor,
        borderBottom: `1px solid ${borderColor}`,
        minHeight: '56px',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        position: 'sticky',
        top: 0,
        zIndex: 40
      }}
    >
      <div
        className="site-header-inner"
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '6px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
          flexWrap: 'wrap'
        }}
      >
        {/* Left: Logo + Company Name & Tagline */}
        <a
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            flexShrink: 0
          }}
        >
          {header.logo_url ? (
            <img
              src={getMediaUrl(header.logo_url)}
              alt={header.company_name || 'Sky Tracker'}
              style={{
                width: `${logoWidth}px`,
                height: `${logoHeight}px`,
                objectFit: 'contain',
                borderRadius: '4px'
              }}
            />
          ) : !loading ? (
            <div
              style={{
                width: `${logoWidth}px`,
                height: `${logoHeight}px`,
                backgroundColor: '#22C55E',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '20px',
                letterSpacing: '-0.5px'
              }}
            >
              ST
            </div>
          ) : (
            <div style={{ width: `${logoWidth}px`, height: `${logoHeight}px` }} />
          )}
        </a>

        {/* Center/Right: Navigation + Divider + Social Icons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            marginLeft: 'auto'
          }}
        >
          <Navigation location="header" textColor="#FFFFFF" showSeparators={false} />
          {/* <span
            aria-hidden="true"
            style={{
              width: '1px',
              height: '20px',
              backgroundColor: '#FFFFFF'
            }}
          /> */}
          {/* <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Search"
              className="w-9 h-9 rounded-full border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition cursor-pointer"
            >
              <Search size={16} />
            </button>
            <a
              href={homepage?.hero?.cta_primary_url || '/contact'}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-black transition hover:opacity-90"
              style={{ backgroundColor: homepage?.hero?.accent_color || '#22C55E', textDecoration: 'none' }}
            >
              Get Started
              <ArrowRight size={14} />
            </a>
          </div> */}
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
