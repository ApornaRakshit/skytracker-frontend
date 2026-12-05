import Navigation from './Navigation';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

function SiteFooter({ overrideFooter, overrideSkyline }) {
  const { homepage } = useSite();
  const footer = overrideFooter || homepage?.footer || {};
  const skyline = overrideSkyline || homepage?.skyline || {};

  if (footer.visible === false && skyline.visible === false) {
    return null;
  }

  const navBgColor = footer.background_color || '#22C55E';
  const copyrightBgColor = footer.copyright_bg_color || '#000000';
  const textColor = footer.text_color || '#FFFFFF';
  const skylineImg = skyline.image_url || '/assets/homepage-defaults/footer-skyline.png';
  const skylineHeight = Number(skyline.height) || 110;

  return (
    <footer className="site-footer" style={{ width: '100%', position: 'relative', zIndex: 5, overflow: 'visible' }}>
      {/* Footer Skyline */}
      {skyline.visible !== false && (
        <div
          style={{
            width: '100%',
            backgroundColor: skyline.background_color || '#000000',
            display: 'flex',
            justifyContent: skyline.alignment || 'center',
            alignItems: 'flex-end',
            lineHeight: 0,
            padding: 0,
            margin: 0,
            position: 'relative',
            zIndex: 5
          }}
        >
          <img
            src={getMediaUrl(skylineImg)}
            alt="City Skyline"
            style={{
              width: '100%',
              height: 'auto',
              minHeight: '70px',
              objectFit: 'cover',
              objectPosition: 'bottom',
              display: 'block'
            }}
          />
        </div>
      )}

      {/* Black Copyright Strip */}
      {footer.visible !== false && (
        <div
          style={{
            backgroundColor: copyrightBgColor,
            color: textColor,
            padding: '10px 20px',
            textAlign: footer.alignment || 'center',
            fontSize: '13px'
          }}
        >
          {footer.copyright_text || 'Sky Tracker Limited © website 2012'}
        </div>
      )}
    </footer>
  );
}

export default SiteFooter;
