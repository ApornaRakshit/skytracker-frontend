import { CheckCircle2, ArrowRight, Play, Zap, ShieldCheck, Headphones, Handshake } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

const FEATURE_ICONS = [Zap, ShieldCheck, Headphones, Handshake];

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
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: hero.background_color || '#000000',
    overflow: 'hidden',
    ...(bgImage
      ? {
          backgroundImage: `url(${getMediaUrl(bgImage)})`,
          backgroundSize: hero.background_size === 'contain' ? 'contain' : 'cover',
          backgroundPosition: `${hero.background_position_x || 'center'} ${hero.background_position_y || 'center'}`,
          backgroundRepeat: 'no-repeat'
        }
      : {})
  };

  const overlayOpacity =
    hero.overlay_opacity !== undefined && hero.overlay_opacity !== null
      ? Number(hero.overlay_opacity)
      : 0.35;

  const fontSize = Number(hero.font_size) || 48;
  const fontWeight = Number(hero.font_weight) || 800;
  const accentColor = hero.accent_color || '#22C55E';
  const highlights = Array.isArray(hero.highlights)
    ? hero.highlights.filter(Boolean)
    : ['100% Genuine', 'Instant Access', 'Best Price'];
  const features = Array.isArray(hero.features) && hero.features.length > 0
    ? hero.features
    : [
        { title: 'Instant Activation', subtitle: 'Get started in minutes' },
        { title: 'Secure & Trusted', subtitle: 'Your data is safe with us' },
        { title: '24/7 Support', subtitle: 'Always here to help' },
        { title: 'Best Partner', subtitle: 'Grow together with us' }
      ];

  const renderHeroHeader = () => (
    <>
      {hero.badge_text && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-black/50 text-xs font-medium text-gray-200">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
          {hero.badge_text}
        </div>
      )}

      {hero.show_heading !== false && (
        <div>
          <h1
            style={{
              margin: 0,
              color: hero.heading_color || '#FFFFFF',
              fontSize: `clamp(28px, 3.8vw, ${fontSize}px)`,
              fontWeight,
              lineHeight: 1.1
            }}
          >
            {hero.heading || 'WELCOME TO'}
          </h1>
          <div
            style={{
              color: hero.subheading_color || accentColor,
              fontSize: `clamp(28px, 3.8vw, ${fontSize}px)`,
              fontWeight,
              lineHeight: 1.1,
              marginTop: '4px'
            }}
          >
            {hero.subheading || 'SKY TRACKER'}
          </div>
        </div>
      )}

      {hero.show_tagline !== false && (
        <p
          className="max-w-xl text-sm sm:text-base leading-relaxed"
          style={{ color: hero.tagline_color || '#D1D5DB' }}
        >
          {hero.tagline || 'Your Brand. Our Commitment.'}
        </p>
      )}
    </>
  );

  return (
    <>
    <section className="homepage min-h-screen" style={bgStyle}>
      {/* Dark overlay for text readability */}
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

      {/* Main 2-Column Hero */}
      {hero.visible !== false && (
        <div
          className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 pt-16 pb-8 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1"
        >
          {/* Mobile-only Header (Badge + Heading + Tagline) above image */}
          <div className="lg:hidden space-y-4">
            {renderHeroHeader()}
          </div>

          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            <div className="hidden lg:block space-y-5">
              {renderHeroHeader()}
            </div>

            {highlights.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-gray-200">
                {highlights.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={15} style={{ color: accentColor }} />
                    {item}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {hero.cta_primary_text && (
                <a
                  href={hero.cta_primary_url || '/clients'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-black transition hover:opacity-90"
                  style={{ backgroundColor: accentColor }}
                >
                  {hero.cta_primary_text}
                  <ArrowRight size={16} />
                </a>
              )}
              {hero.cta_secondary_text && (
                <a
                  href={hero.cta_secondary_url || '/contact'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white border border-white/25 hover:bg-white/10 transition"
                >
                  <Play size={14} />
                  {hero.cta_secondary_text}
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Dynamic Admin-Uploaded Hero Image */}
          <div className="lg:col-span-6 flex items-center justify-center order-1 lg:order-2">
            {hero.right_image && (
              <img
                src={getMediaUrl(hero.right_image)}
                alt="Hero showcase"
                className="w-full max-w-[560px] h-auto max-h-[380px] object-contain drop-shadow-2xl"
              />
            )}
          </div>
        </div>
      )}

    </section>

      {/* Bottom 4-Column Feature Strip */}
      {features.length > 0 && (
        <div className="relative z-10 w-full border-t border-white/10 bg-[#05080f]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-white/15">
            {features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              const renderHeroHeader = () => (
    <>
      {hero.badge_text && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-black/50 text-xs font-medium text-gray-200">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
          {hero.badge_text}
        </div>
      )}

      {hero.show_heading !== false && (
        <div>
          <h1
            style={{
              margin: 0,
              color: hero.heading_color || '#FFFFFF',
              fontSize: `clamp(28px, 3.8vw, ${fontSize}px)`,
              fontWeight,
              lineHeight: 1.1
            }}
          >
            {hero.heading || 'WELCOME TO'}
          </h1>
          <div
            style={{
              color: hero.subheading_color || accentColor,
              fontSize: `clamp(28px, 3.8vw, ${fontSize}px)`,
              fontWeight,
              lineHeight: 1.1,
              marginTop: '4px'
            }}
          >
            {hero.subheading || 'SKY TRACKER'}
          </div>
        </div>
      )}

      {hero.show_tagline !== false && (
        <p
          className="max-w-xl text-sm sm:text-base leading-relaxed"
          style={{ color: hero.tagline_color || '#D1D5DB' }}
        >
          {hero.tagline || 'Your Brand. Our Commitment.'}
        </p>
      )}
    </>
  );

  return (
                <div key={idx} className="flex items-center gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 border border-white/10 bg-white/5"
                    style={{ color: accentColor }}
                  >
                    <Icon size={22} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-semibold text-white">
                      {feat.title}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400">
                      {feat.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default Home;
