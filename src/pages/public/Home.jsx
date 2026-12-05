import { useEffect, useState } from 'react';
import { CheckCircle2, ArrowRight, Play, Zap, ShieldCheck, Headphones, Handshake } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

const FEATURE_ICONS = [Zap, ShieldCheck, Headphones, Handshake];

const ALIGN_FLEX_MAP = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
  top: 'flex-start',
  bottom: 'flex-end'
};

function toPx(value, fallback = 0) {
  if (value === undefined || value === null || value === '') return `${fallback}px`;
  if (typeof value === 'number' && !Number.isNaN(value)) return `${value}px`;
  const str = String(value).trim();
  if (/^-?\d+(\.\d+)?$/.test(str)) return `${str}px`;
  return str;
}

function buildSpacing(top, right, bottom, left, fallback = [0, 0, 0, 0]) {
  return `${toPx(top, fallback[0])} ${toPx(right, fallback[1])} ${toPx(bottom, fallback[2])} ${toPx(left, fallback[3])}`;
}

function useIsMobileViewport(forceMobile) {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof forceMobile === 'boolean') return forceMobile;
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 1023px)').matches;
  });

  useEffect(() => {
    if (typeof forceMobile === 'boolean') {
      setIsMobile(forceMobile);
      return;
    }
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [forceMobile]);

  return typeof forceMobile === 'boolean' ? forceMobile : isMobile;
}

function Home({ overrideHero, forceMobile }) {
  const { homepage } = useSite();
  const hero = overrideHero || homepage?.hero || {};
  const isMobile = useIsMobileViewport(forceMobile);

  const desktopBgImage =
    hero.background_visible === false
      ? ''
      : hero.background_image || '/assets/homepage-defaults/hero-background.png';

  const bgImage =
    hero.background_visible === false
      ? ''
      : isMobile && hero.mobile_background_image
        ? hero.mobile_background_image
        : desktopBgImage;

  const bgSize = isMobile
    ? hero.mobile_background_size || hero.background_size || 'cover'
    : hero.background_size || 'cover';

  const bgPosX = isMobile
    ? hero.mobile_background_position_x || hero.background_position_x || 'center'
    : hero.background_position_x || 'center';

  const bgPosY = isMobile
    ? hero.mobile_background_position_y || hero.background_position_y || 'center'
    : hero.background_position_y || 'center';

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
          backgroundSize: bgSize,
          backgroundPosition: `${bgPosX} ${bgPosY}`,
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
  const features =
    Array.isArray(hero.features) && hero.features.length > 0
      ? hero.features
      : [
          { title: 'Instant Activation', subtitle: 'Get started in minutes' },
          { title: 'Secure & Trusted', subtitle: 'Your data is safe with us' },
          { title: '24/7 Support', subtitle: 'Always here to help' },
          { title: 'Best Partner', subtitle: 'Grow together with us' }
        ];

  const desktopTextAlign = hero.desktop_text_align || 'left';
  const mobileTextAlign = hero.mobile_text_align || 'left';
  const activeTextAlign = isMobile ? mobileTextAlign : desktopTextAlign;
  const activeJustify = ALIGN_FLEX_MAP[activeTextAlign] || 'flex-start';

  // Desktop right image layout
  const desktopImgMaxW = Number(hero.right_image_max_width) || 680;
  const desktopImgMaxH = Number(hero.right_image_max_height) || 500;
  const desktopImgAlignX = ALIGN_FLEX_MAP[hero.right_image_align_x] || 'center';
  const desktopImgAlignY = ALIGN_FLEX_MAP[hero.right_image_align_y] || 'flex-end';
  const desktopImgPadding = buildSpacing(
    hero.right_image_padding_top,
    hero.right_image_padding_right,
    hero.right_image_padding_bottom,
    hero.right_image_padding_left,
    [0, 0, 0, 0]
  );
  const desktopImgMargin = buildSpacing(
    hero.right_image_margin_top,
    hero.right_image_margin_right,
    hero.right_image_margin_bottom,
    hero.right_image_margin_left,
    [36, 0, 0, 0]
  );

  // Mobile right image layout
  const mobileImgMaxW = Number(hero.mobile_right_image_max_width) || 360;
  const mobileImgMaxH = Number(hero.mobile_right_image_max_height) || 260;
  const mobileImgAlignX = ALIGN_FLEX_MAP[hero.mobile_right_image_align_x] || 'center';
  const mobileImgPadding = buildSpacing(
    hero.mobile_right_image_padding_top,
    hero.mobile_right_image_padding_right,
    hero.mobile_right_image_padding_bottom,
    hero.mobile_right_image_padding_left,
    [0, 0, 0, 0]
  );
  const mobileImgMargin = buildSpacing(
    hero.mobile_right_image_margin_top,
    hero.mobile_right_image_margin_right,
    hero.mobile_right_image_margin_bottom,
    hero.mobile_right_image_margin_left,
    [8, 0, 8, 0]
  );

  const mobileOrder = hero.mobile_image_position || 'after_text_before_buttons';

  const renderHeroHeader = () => (
    <div
      className="space-y-4"
      style={{ textAlign: activeTextAlign }}
    >
      {hero.badge_text && (
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-black/50 text-xs font-medium text-gray-200"
        >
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
          style={{
            color: hero.tagline_color || '#D1D5DB',
            marginLeft: activeTextAlign === 'center' ? 'auto' : activeTextAlign === 'right' ? 'auto' : 0,
            marginRight: activeTextAlign === 'center' ? 'auto' : 0
          }}
        >
          {hero.tagline || 'Your Brand. Our Commitment.'}
        </p>
      )}
    </div>
  );

  const renderHighlights = () =>
    highlights.length > 0 ? (
      <div
        className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-gray-200"
        style={{ justifyContent: activeJustify }}
      >
        {highlights.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-1.5">
            <CheckCircle2 size={15} style={{ color: accentColor }} />
            {item}
          </span>
        ))}
      </div>
    ) : null;

  const renderButtons = () => (
    <div
      className="flex flex-wrap items-center gap-3 pt-1"
      style={{ justifyContent: activeJustify }}
    >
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
  );

  const renderRightImage = (mobileMode) => {
    if (!hero.right_image) return null;
    return (
      <div
        className="w-full flex"
        style={{
          justifyContent: mobileMode ? mobileImgAlignX : desktopImgAlignX,
          alignItems: mobileMode ? 'center' : desktopImgAlignY,
          padding: mobileMode ? mobileImgPadding : desktopImgPadding,
          margin: mobileMode ? mobileImgMargin : desktopImgMargin
        }}
      >
        <img
          src={getMediaUrl(hero.right_image)}
          alt="Hero showcase"
          className="w-full h-auto object-contain drop-shadow-2xl"
          style={{
            maxWidth: `${mobileMode ? mobileImgMaxW : desktopImgMaxW}px`,
            maxHeight: `${mobileMode ? mobileImgMaxH : desktopImgMaxH}px`
          }}
        />
      </div>
    );
  };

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

        {/* Main Hero Content */}
        {hero.visible !== false && (
          isMobile ? (
            <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 pt-16 pb-8 flex flex-col gap-5 flex-1 justify-center">
              {mobileOrder === 'before_text' && (
                <>
                  {renderRightImage(true)}
                  {renderHeroHeader()}
                  {renderHighlights()}
                  {renderButtons()}
                </>
              )}
              {mobileOrder === 'after_text_before_buttons' && (
                <>
                  {renderHeroHeader()}
                  {renderRightImage(true)}
                  {renderHighlights()}
                  {renderButtons()}
                </>
              )}
              {mobileOrder === 'after_highlights_before_buttons' && (
                <>
                  {renderHeroHeader()}
                  {renderHighlights()}
                  {renderRightImage(true)}
                  {renderButtons()}
                </>
              )}
              {mobileOrder === 'after_buttons' && (
                <>
                  {renderHeroHeader()}
                  {renderHighlights()}
                  {renderButtons()}
                  {renderRightImage(true)}
                </>
              )}
            </div>
          ) : (
            <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 py-8 grid grid-cols-12 gap-8 items-stretch flex-1">
              {/* Left Column */}
              <div className="col-span-6 flex flex-col justify-center space-y-5">
                {renderHeroHeader()}
                {renderHighlights()}
                {renderButtons()}
              </div>

              {/* Right Column: Dynamic Admin-Uploaded Hero Image */}
              <div className="col-span-6 flex">
                {renderRightImage(false)}
              </div>
            </div>
          )
        )}
      </section>

      {/* Bottom 4-Column Feature Strip */}
      {features.length > 0 && (
        <div className="relative z-10 w-full border-t border-white/10 bg-[#05080f]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-white/15">
            {features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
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
