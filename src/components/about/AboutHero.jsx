import { getMediaUrl } from '../../utils/mediaUrl';

export default function AboutHero({ hero }) {
  if (!hero || hero.visible === false) return null;

  const bgImage = hero.background_image || '/assets/about-defaults/about-hero.png';
  const accent = hero.accent_color || '#22C55E';
  const overlayOpacity =
    hero.overlay_opacity !== undefined && hero.overlay_opacity !== null
      ? Number(hero.overlay_opacity)
      : 0.35;

  return (
    <section
      className="relative w-full overflow-hidden flex items-center"
      style={{
        minHeight: hero.height || '400px',
        backgroundColor: '#000000',
        backgroundImage: `url(${getMediaUrl(bgImage)})`,
        backgroundSize: 'cover',
        backgroundPosition: `${hero.background_position_x || 'right'} ${hero.background_position_y || 'center'}`,
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark gradient overlay for left-side text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,${Math.max(0.4, overlayOpacity)}) 55%, rgba(0,0,0,0.2) 100%)`
        }}
      />

      {/* Right-side red diagonal accent */}
      {hero.show_diagonal_accent !== false && (
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-0 right-0 h-full w-24 pointer-events-none"
          style={{
            background: accent,
            clipPath: 'polygon(75% 0, 100% 0, 35% 100%, 10% 100%)',
            opacity: 0.9
          }}
        />
      )}

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 py-16">
        <div
          className="pl-5 max-w-xl"
          style={{ borderLeft: `4px solid ${accent}` }}
        >
          <h1
            className="text-4xl sm:text-5xl font-extrabold uppercase tracking-wide leading-tight"
            style={{ color: hero.heading_color || '#FFFFFF' }}
          >
            {hero.heading_first || 'ABOUT'}{' '}
            <span style={{ color: accent }}>
              {hero.heading_second || 'SKY TRACKER'}
            </span>
          </h1>
          {hero.subtitle && (
            <p
              className="mt-3 text-base sm:text-xl font-normal"
              style={{ color: hero.subtitle_color || '#FFFFFF' }}
            >
              {hero.subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
