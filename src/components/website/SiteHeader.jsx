import Navigation from './Navigation';
import SocialLinks from '../common/SocialLinks';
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
        minHeight: '52px',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        position: 'relative',
        zIndex: 30
      }}
    >
      <div
        className="site-header-inner"
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '4px 32px',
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
                backgroundColor: '#ED1725',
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
          <span
            aria-hidden="true"
            style={{
              width: '1px',
              height: '20px',
              backgroundColor: '#FFFFFF'
            }}
          />
          <div className="site-header-social">
            <SocialLinks overrideSocial={overrideSocial} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
