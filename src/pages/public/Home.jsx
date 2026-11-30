import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

function Home({ overrideHero }) {
  const { homepage } = useSite();
  const hero = overrideHero || homepage?.hero || {};

  const bgImage =
    hero.background_visible === false
      ? ''
      : hero.background_image || '/assets/homepage-defaults/hero-background.png';

  const bgStyle = {
    position: 'relative',
    width: '100%',
    flex: '1 1 auto',
    minHeight: 'calc(100vh - 144px)',
    display: 'flex',
    alignItems:
      hero.vertical_align === 'top'
        ? 'flex-start'
        : hero.vertical_align === 'bottom'
          ? 'flex-end'
          : 'center',
    backgroundColor: hero.background_color || '#000000',
    overflow: 'hidden',
    ...(bgImage
      ? {
          backgroundImage: `url(${getMediaUrl(bgImage)})`,
          backgroundSize: hero.background_size === 'contain' ? 'contain' : '100% 100%',
          backgroundPosition: `${hero.background_position_x || 'center'} ${hero.background_position_y || 'center'}`,
          backgroundRepeat: 'no-repeat'
        }
      : {})
  };

  const overlayOpacity =
    hero.overlay_opacity !== undefined && hero.overlay_opacity !== null
      ? Number(hero.overlay_opacity)
      : 0.25;

  const fontSize = Number(hero.font_size) || 52;
  const fontWeight = Number(hero.font_weight) || 800;
  const accentColor = hero.accent_color || '#ED1725';

  return (
    <section className="homepage" style={bgStyle}>
      {/* Optional dark overlay for text readability */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: hero.overlay_color || '#000000',
          opacity: overlayOpacity,
          pointerEvents: 'none'
        }}
      />

      {hero.visible !== false && (
        <div
          className="homepage-hero-content"
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            paddingLeft: hero.left_offset || '5%',
            paddingRight: '5%',
            paddingTop: '48px',
            paddingBottom: '48px',
            textAlign: hero.text_align || 'left'
          }}
        >
          <div
            style={{
              maxWidth: '680px',
              borderLeft: `4px solid ${accentColor}`,
              paddingLeft: '22px'
            }}
          >
            {hero.show_heading !== false && (
              <>
                <h1
                  style={{
                    margin: 0,
                    color: hero.heading_color || '#FFFFFF',
                    fontSize: `clamp(28px, 4.2vw, ${fontSize}px)`,
                    fontWeight,
                    lineHeight: 1.05,
                    letterSpacing: '1px',
                    textTransform: 'uppercase'
                  }}
                >
                  {hero.heading || 'WELCOME TO'}
                </h1>
                <div
                  style={{
                    color: hero.subheading_color || '#ED1725',
                    fontSize: `clamp(32px, 4.8vw, ${Math.round(fontSize * 1.1)}px)`,
                    fontWeight,
                    lineHeight: 1.05,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    marginTop: '4px'
                  }}
                >
                  {hero.subheading || 'SKY TRACKER'}
                </div>
              </>
            )}

            {hero.show_tagline !== false && (
              <p
                style={{
                  margin: '14px 0 0 0',
                  color: hero.tagline_color || '#FFFFFF',
                  fontSize: 'clamp(16px, 1.8vw, 24px)',
                  fontWeight: 400,
                  lineHeight: 1.35
                }}
              >
                {hero.tagline || 'Your Brand. Our Commitment.'}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Home;
