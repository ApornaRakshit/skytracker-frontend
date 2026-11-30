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

  const navBgColor = footer.background_color || '#ED1725';
  const copyrightBgColor = footer.copyright_bg_color || '#000000';
  const textColor = footer.text_color || '#FFFFFF';
  const skylineImg = skyline.image_url || '/assets/homepage-defaults/footer-skyline.png';
  const skylineHeight = Number(skyline.height) || 110;

  return (
    <footer className="site-footer" style={{ width: '100%', position: 'relative', zIndex: 20, overflow: 'visible' }}>
      {/* Transparent Footer Skyline */}
      {skyline.visible !== false && (
        <div
          style={{
            position: 'absolute',
            bottom: 'calc(100% - 16px)',
            left: 0,
            width: '100%',
            backgroundColor: 'transparent',
            display: 'flex',
            justifyContent: skyline.alignment || 'center',
            alignItems: 'flex-end',
            lineHeight: 0,
            zIndex: 30,
            pointerEvents: 'none',
            padding: 0,
            margin: 0
          }}
        >
          <img
            src={getMediaUrl(skylineImg)}
            alt="City Skyline"
            style={{
              width: '100%',
              height: `${skylineHeight + 30}px`,
              objectFit: 'fill',
              objectPosition: 'bottom center',
              display: 'block'
            }}
          />
        </div>
      )}

      {/* Full-Width Red Navigation Bar */}
      {footer.visible !== false && (
        <>
          {footer.show_navigation !== false && (
            <div
              style={{
                backgroundColor: navBgColor,
                color: textColor,
                padding: '12px 20px',
                textAlign: footer.alignment || 'center'
              }}
            >
              <Navigation location="footer" textColor={textColor} showSeparators={true} />
            </div>
          )}

          {/* Black Copyright Strip */}
          <div
            style={{
              backgroundColor: copyrightBgColor,
              color: textColor,
              padding: '10px 20px',
              textAlign: footer.alignment || 'center',
              fontSize: '13px'
            }}
          >
            {footer.copyright_text || 'Sky Tracker Limited © All Rights Reserved'}
          </div>
        </>
      )}
    </footer>
  );
}

export default SiteFooter;
