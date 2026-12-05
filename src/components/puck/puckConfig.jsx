import { DropZone } from '@puckeditor/core';
import {
  Award,
  Star,
  MessageCircle,
  ShieldCheck,
  Zap,
  Rocket,
  CheckCircle2,
  Globe,
  Sparkles,
  Layers,
  Cpu,
  Headphones,
  Heart,
  Lock,
  TrendingUp,
  Code2
} from 'lucide-react';
import MediaPickerField from './MediaPickerField';
import { getMediaUrl } from '../../utils/mediaUrl';

const ICON_COMPONENTS = {
  award: Award,
  star: Star,
  support: MessageCircle,
  shield: ShieldCheck,
  zap: Zap,
  rocket: Rocket,
  check: CheckCircle2,
  globe: Globe,
  sparkles: Sparkles,
  layers: Layers,
  cpu: Cpu,
  headphones: Headphones,
  heart: Heart,
  lock: Lock,
  trending: TrendingUp,
  code: Code2
};

const ICON_SELECT_OPTIONS = [
  { label: 'None', value: 'none' },
  { label: 'Quality / Award', value: 'award' },
  { label: 'Star / Experience', value: 'star' },
  { label: 'Support / Chat', value: 'support' },
  { label: 'Shield / Security', value: 'shield' },
  { label: 'Zap / Speed', value: 'zap' },
  { label: 'Rocket / Launch', value: 'rocket' },
  { label: 'Checkmark', value: 'check' },
  { label: 'Globe / Web', value: 'globe' },
  { label: 'Sparkles / AI', value: 'sparkles' },
  { label: 'Layers / Stack', value: 'layers' },
  { label: 'CPU / Tech', value: 'cpu' },
  { label: 'Headphones', value: 'headphones' },
  { label: 'Heart', value: 'heart' },
  { label: 'Lock', value: 'lock' },
  { label: 'Trending Up', value: 'trending' },
  { label: 'Code', value: 'code' }
];

const alignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right'
};

const flexAlignClasses = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end'
};

const DESKTOP_GRID_COLS = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6'
};

const TABLET_GRID_COLS = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-3',
  6: 'md:grid-cols-3'
};

const MOBILE_GRID_COLS = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3'
};

function getGridClasses(desktopCols = 3, mobileCols = 1) {
  const d = Number(desktopCols) || 3;
  const m = Number(mobileCols) || 1;
  return `grid ${MOBILE_GRID_COLS[m] || 'grid-cols-1'} ${TABLET_GRID_COLS[d] || 'md:grid-cols-3'} ${DESKTOP_GRID_COLS[d] || 'lg:grid-cols-3'}`;
}

function resolvePx(val, fallback) {
  if (val === undefined || val === null || val === '') return fallback;
  const n = Number(val);
  return Number.isNaN(n) ? fallback : n;
}

function resolveLegacyGap(gap, fallback = 24) {
  if (gap === undefined || gap === null || gap === '') return fallback;
  if (gap === '4') return 16;
  if (gap === '6') return 24;
  if (gap === '8') return 32;
  const n = Number(gap);
  return Number.isNaN(n) ? fallback : n;
}

function renderIconElement(iconName, iconImage, size = 24, color = '#22C55E') {
  if (iconImage) {
    return (
      <img
        src={getMediaUrl(iconImage)}
        alt=""
        style={{ width: `${size}px`, height: `${size}px`, objectFit: 'contain' }}
        className="shrink-0"
      />
    );
  }
  if (!iconName || iconName === 'none') return null;
  const IconComp = ICON_COMPONENTS[iconName];
  if (!IconComp) return null;
  return <IconComp size={size} style={{ color }} className="shrink-0" />;
}

const HOVER_STYLE_BLOCK = `
  .puck-cell-hover-lift {
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }
  .puck-cell-hover-lift:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(16, 24, 40, 0.08);
    z-index: 5;
  }
  .puck-cell-hover-green {
    position: relative;
    transition: box-shadow 0.2s ease, transform 0.2s ease;
  }
  .puck-cell-hover-green:hover {
    box-shadow: inset 0 0 0 1.5px #22C55E, 0 10px 26px rgba(34, 197, 94, 0.14);
    z-index: 10;
  }
  .puck-cell-hover-gradient {
    position: relative;
    transition: box-shadow 0.22s ease, transform 0.22s ease;
  }
  .puck-cell-hover-gradient::after {
    content: '';
    position: absolute;
    inset: -1px;
    padding: 1.5px;
    background: var(--puck-hover-gradient, linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #84cc16 100%));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.22s ease;
    border-radius: inherit;
  }
  .puck-cell-hover-gradient:hover {
    box-shadow: 0 12px 30px rgba(16, 24, 40, 0.12);
    z-index: 10;
  }
  .puck-cell-hover-gradient:hover::after {
    opacity: 1;
  }
`;

function getHoverClass(hoverEffect) {
  if (hoverEffect === 'gradient') return 'puck-cell-hover-gradient';
  if (hoverEffect === 'green') return 'puck-cell-hover-green';
  if (hoverEffect === 'lift') return 'puck-cell-hover-lift';
  return '';
}

export const puckConfig = {
  root: {
    render: ({ children }) => (
      <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#ffffff', color: '#101828', paddingBottom: '120px' }}>
        <style>{HOVER_STYLE_BLOCK}</style>
        {children}
      </div>
    )
  },
  categories: {
    layout: {
      title: 'Layout & Sections',
      components: ['Section', 'Columns', 'Banner', 'TextImageSection', 'Spacer']
    },
    content: {
      title: 'Content & Media',
      components: ['Heading', 'Text', 'Image', 'Button', 'Card']
    },
    marketing: {
      title: 'Marketing & Blocks',
      components: ['FeatureCards', 'LogoGrid', 'ImageGallery', 'CTASection', 'Testimonials', 'FAQSection']
    }
  },
  components: {
    Heading: {
      label: 'Heading',
      fields: {
        text: { type: 'text', label: 'Heading Text' },
        subtitle: { type: 'text', label: 'Subtitle (optional)' },
        level: {
          type: 'select',
          label: 'Size / Tag',
          options: [
            { label: 'Large (H1)', value: 'h1' },
            { label: 'Medium (H2)', value: 'h2' },
            { label: 'Small (H3)', value: 'h3' }
          ]
        },
        align: {
          type: 'radio',
          label: 'Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' }
          ]
        },
        color: { type: 'text', label: 'Text Color (e.g. #101828)' },
        paddingY: { type: 'number', label: 'Vertical Padding (px)', min: 0, max: 120 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 }
      },
      defaultProps: {
        text: 'Section Heading',
        subtitle: '',
        level: 'h2',
        align: 'center',
        color: '#101828',
        paddingY: 12,
        marginTop: 0,
        marginBottom: 0
      },
      render: ({ text, subtitle, level, align, color, paddingY, marginTop, marginBottom }) => {
        const Tag = level || 'h2';
        const sizeClass =
          level === 'h1'
            ? 'text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight'
            : level === 'h3'
            ? 'text-xl sm:text-2xl font-semibold'
            : 'text-2xl sm:text-3xl font-bold tracking-tight';

        return (
          <div
            className={`w-full max-w-6xl mx-auto px-4 sm:px-6 ${alignClasses[align] || 'text-center'}`}
            style={{
              paddingTop: `${resolvePx(paddingY, 12)}px`,
              paddingBottom: `${resolvePx(paddingY, 12)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <Tag className={`${sizeClass} leading-tight`} style={{ color: color || '#101828' }}>
              {text}
            </Tag>
            {subtitle && (
              <p
                className={`mt-2.5 text-sm sm:text-base text-[#5f6675] max-w-2xl leading-relaxed ${
                  align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
        );
      }
    },

    Text: {
      label: 'Text Block',
      fields: {
        content: { type: 'textarea', label: 'Text Content' },
        align: {
          type: 'radio',
          label: 'Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' }
          ]
        },
        size: {
          type: 'select',
          label: 'Font Size',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Normal', value: 'base' },
            { label: 'Large', value: 'lg' }
          ]
        },
        color: { type: 'text', label: 'Text Color (e.g. #4b5563)' },
        paddingY: { type: 'number', label: 'Vertical Padding (px)', min: 0, max: 120 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 }
      },
      defaultProps: {
        content: 'Write your paragraph text here. You can customize alignment, size, spacing, and color from the panel.',
        align: 'left',
        size: 'base',
        color: '#4b5563',
        paddingY: 8,
        marginTop: 0,
        marginBottom: 0
      },
      render: ({ content, align, size, color, paddingY, marginTop, marginBottom }) => {
        const sizeClass =
          size === 'sm' ? 'text-xs sm:text-sm' : size === 'lg' ? 'text-base sm:text-lg' : 'text-sm sm:text-base';
        return (
          <div
            className={`w-full max-w-6xl mx-auto px-4 sm:px-6 ${alignClasses[align] || 'text-left'}`}
            style={{
              paddingTop: `${resolvePx(paddingY, 8)}px`,
              paddingBottom: `${resolvePx(paddingY, 8)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <p className={`${sizeClass} leading-relaxed whitespace-pre-line`} style={{ color: color || '#4b5563' }}>
              {content}
            </p>
          </div>
        );
      }
    },

    Image: {
      label: 'Image',
      fields: {
        src: {
          type: 'custom',
          label: 'Image',
          render: ({ value, onChange }) => (
            <MediaPickerField value={value} onChange={onChange} label="Image Source" />
          )
        },
        alt: { type: 'text', label: 'Alt Text' },
        caption: { type: 'text', label: 'Caption (optional)' },
        maxWidthPx: { type: 'number', label: 'Max Width (px, 0 = Full)', min: 0, max: 1600 },
        maxHeightPx: { type: 'number', label: 'Max Height (px, 0 = Auto)', min: 0, max: 1200 },
        objectFit: {
          type: 'select',
          label: 'Image Fit',
          options: [
            { label: 'Cover (Fill)', value: 'cover' },
            { label: 'Contain (Full Image)', value: 'contain' }
          ]
        },
        align: {
          type: 'radio',
          label: 'Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' }
          ]
        },
        borderRadius: { type: 'number', label: 'Corner Radius (px)', min: 0, max: 60 },
        paddingY: { type: 'number', label: 'Vertical Padding (px)', min: 0, max: 100 },
        paddingX: { type: 'number', label: 'Horizontal Padding (px)', min: 0, max: 100 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 }
      },
      defaultProps: {
        src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        alt: 'Featured image',
        caption: '',
        maxWidthPx: 896,
        maxHeightPx: 0,
        objectFit: 'cover',
        align: 'center',
        borderRadius: 16,
        paddingY: 12,
        paddingX: 16,
        marginTop: 0,
        marginBottom: 0
      },
      render: ({
        src,
        alt,
        caption,
        maxWidth,
        maxWidthPx,
        maxHeightPx,
        objectFit,
        align,
        rounded,
        borderRadius,
        paddingY,
        paddingX,
        marginTop,
        marginBottom
      }) => {
        const legacyWidthPx =
          maxWidth === 'full' ? 0 : maxWidth === '2xl' ? 672 : maxWidth === 'md' ? 448 : 896;
        const resolvedW = maxWidthPx !== undefined ? Number(maxWidthPx) : legacyWidthPx;
        const resolvedH = resolvePx(maxHeightPx, 0);
        const legacyRadius = rounded === 'none' ? 0 : rounded === 'lg' ? 8 : 16;
        const resolvedRadius = borderRadius !== undefined ? Number(borderRadius) : legacyRadius;

        return (
          <div
            className={`w-full max-w-6xl mx-auto flex ${flexAlignClasses[align] || 'justify-center'}`}
            style={{
              padding: `${resolvePx(paddingY, 12)}px ${resolvePx(paddingX, 16)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <figure
              className="w-full"
              style={{ maxWidth: resolvedW > 0 ? `${resolvedW}px` : '100%' }}
            >
              {src ? (
                <img
                  src={getMediaUrl(src)}
                  alt={alt || ''}
                  className="w-full shadow-sm"
                  style={{
                    height: resolvedH > 0 ? `${resolvedH}px` : 'auto',
                    objectFit: objectFit || 'cover',
                    borderRadius: `${resolvedRadius}px`
                  }}
                />
              ) : (
                <div
                  className="w-full h-48 bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400"
                  style={{ borderRadius: `${resolvedRadius}px` }}
                >
                  Select an image from the panel
                </div>
              )}
              {caption && (
                <figcaption className="mt-2 text-center text-xs sm:text-sm text-gray-500">
                  {caption}
                </figcaption>
              )}
            </figure>
          </div>
        );
      }
    },

    Button: {
      label: 'Button',
      fields: {
        label: { type: 'text', label: 'Button Label' },
        href: { type: 'text', label: 'Link URL' },
        variant: {
          type: 'select',
          label: 'Style',
          options: [
            { label: 'Primary (Green)', value: 'primary' },
            { label: 'Dark', value: 'dark' },
            { label: 'Outline', value: 'outline' }
          ]
        },
        align: {
          type: 'radio',
          label: 'Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' }
          ]
        },
        paddingY: { type: 'number', label: 'Vertical Padding (px)', min: 0, max: 100 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 },
        openInNewTab: {
          type: 'radio',
          label: 'Open in New Tab',
          options: [
            { label: 'No', value: 'no' },
            { label: 'Yes', value: 'yes' }
          ]
        }
      },
      defaultProps: {
        label: 'Get Started',
        href: '#',
        variant: 'primary',
        align: 'center',
        paddingY: 8,
        marginTop: 0,
        marginBottom: 0,
        openInNewTab: 'no'
      },
      render: ({ label, href, variant, align, paddingY, marginTop, marginBottom, openInNewTab }) => {
        const variantClass =
          variant === 'dark'
            ? 'bg-[#101828] text-white hover:bg-[#1d2939]'
            : variant === 'outline'
            ? 'bg-white text-[#101828] border border-gray-300 hover:border-[#22C55E] hover:text-[#16A34A]'
            : 'bg-[#22C55E] text-white hover:bg-[#16A34A]';

        return (
          <div
            className={`w-full max-w-6xl mx-auto px-4 sm:px-6 flex ${flexAlignClasses[align] || 'justify-center'}`}
            style={{
              paddingTop: `${resolvePx(paddingY, 8)}px`,
              paddingBottom: `${resolvePx(paddingY, 8)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <a
              href={href || '#'}
              target={openInNewTab === 'yes' ? '_blank' : undefined}
              rel={openInNewTab === 'yes' ? 'noopener noreferrer' : undefined}
              className={`inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold transition shadow-sm ${variantClass}`}
            >
              {label}
            </a>
          </div>
        );
      }
    },

    Banner: {
      label: 'Hero Banner',
      fields: {
        eyebrow: { type: 'text', label: 'Badge / Eyebrow (optional)' },
        title: { type: 'text', label: 'Banner Title' },
        subtitle: { type: 'textarea', label: 'Description' },
        buttonText: { type: 'text', label: 'Button Text (optional)' },
        buttonHref: { type: 'text', label: 'Button Link' },
        backgroundType: {
          type: 'select',
          label: 'Background Type',
          options: [
            { label: 'Dark Emerald Gradient', value: 'gradient' },
            { label: 'Light Gray', value: 'light' },
            { label: 'Solid Dark', value: 'dark' },
            { label: 'Custom Image', value: 'image' }
          ]
        },
        backgroundImage: {
          type: 'custom',
          label: 'Background Image (if Image selected)',
          render: ({ value, onChange }) => (
            <MediaPickerField value={value} onChange={onChange} label="Background Image" />
          )
        },
        align: {
          type: 'radio',
          label: 'Alignment',
          options: [
            { label: 'Center', value: 'center' },
            { label: 'Left', value: 'left' }
          ]
        }
      },
      defaultProps: {
        eyebrow: '✦ Featured',
        title: 'Build Beautiful Pages Visually',
        subtitle: 'Create responsive, modern sections in minutes without writing any code.',
        buttonText: 'Learn More →',
        buttonHref: '#',
        backgroundType: 'gradient',
        backgroundImage: '',
        align: 'center'
      },
      render: ({ eyebrow, title, subtitle, buttonText, buttonHref, backgroundType, backgroundImage, align }) => {
        const isDark = backgroundType === 'gradient' || backgroundType === 'dark' || backgroundType === 'image';
        const bgStyle =
          backgroundType === 'image' && backgroundImage
            ? {
                backgroundImage: `linear-gradient(rgba(2, 7, 17, 0.72), rgba(2, 7, 17, 0.72)), url(${getMediaUrl(backgroundImage)})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }
            : backgroundType === 'gradient'
            ? { background: 'linear-gradient(125deg, #020711 0%, #052e22 55%, #064e3b 100%)' }
            : backgroundType === 'dark'
            ? { backgroundColor: '#101828' }
            : { backgroundColor: '#f8fafc' };

        return (
          <section className="w-full py-12 sm:py-20 px-4 sm:px-6" style={bgStyle}>
            <div className={`max-w-5xl mx-auto ${align === 'left' ? 'text-left' : 'text-center'}`}>
              {eyebrow && (
                <span
                  className={`inline-block px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4 ${
                    isDark ? 'bg-white/15 text-white' : 'bg-[#dcfce7] text-[#15803d]'
                  }`}
                >
                  {eyebrow}
                </span>
              )}
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight ${
                  isDark ? 'text-white' : 'text-[#101828]'
                }`}
              >
                {title}
              </h1>
              {subtitle && (
                <p
                  className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
                    align === 'left' ? '' : 'mx-auto'
                  } ${isDark ? 'text-emerald-100/90' : 'text-[#5f6675]'}`}
                >
                  {subtitle}
                </p>
              )}
              {buttonText && (
                <div className="mt-7">
                  <a
                    href={buttonHref || '#'}
                    className={`inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-bold transition shadow-md ${
                      isDark
                        ? 'bg-[#22C55E] text-white hover:bg-[#16A34A]'
                        : 'bg-[#22C55E] text-white hover:bg-[#16A34A]'
                    }`}
                  >
                    {buttonText}
                  </a>
                </div>
              )}
            </div>
          </section>
        );
      }
    },

    Card: {
      label: 'Card',
      fields: {
        image: {
          type: 'custom',
          label: 'Card Image',
          render: ({ value, onChange }) => (
            <MediaPickerField value={value} onChange={onChange} label="Card Image" />
          )
        },
        imageHeight: { type: 'number', label: 'Image Height (px, 0 = Auto)', min: 0, max: 600 },
        imageFit: {
          type: 'select',
          label: 'Image Fit',
          options: [
            { label: 'Cover', value: 'cover' },
            { label: 'Contain', value: 'contain' }
          ]
        },
        imagePadding: { type: 'number', label: 'Image Padding (px)', min: 0, max: 60 },
        icon: { type: 'select', label: 'Icon (optional)', options: ICON_SELECT_OPTIONS },
        iconPosition: {
          type: 'radio',
          label: 'Icon Position',
          options: [
            { label: 'Inline with Title', value: 'inline' },
            { label: 'Above Title', value: 'top' }
          ]
        },
        iconSize: { type: 'number', label: 'Icon Size (px)', min: 14, max: 64 },
        iconColor: { type: 'text', label: 'Icon Color (e.g. #22C55E)' },
        badge: { type: 'text', label: 'Badge (optional)' },
        title: { type: 'text', label: 'Card Title' },
        description: { type: 'textarea', label: 'Description' },
        buttonText: { type: 'text', label: 'Button Text (optional)' },
        buttonHref: { type: 'text', label: 'Button Link' },
        textAlign: {
          type: 'radio',
          label: 'Text Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' }
          ]
        },
        padding: { type: 'number', label: 'Content Padding (px)', min: 8, max: 64 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 120 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 120 },
        borderRadius: { type: 'number', label: 'Corner Radius (px)', min: 0, max: 40 },
        borderColor: { type: 'text', label: 'Border Color (e.g. #e7eaf0)' },
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #ffffff)' },
        hoverEffect: {
          type: 'select',
          label: 'Hover Effect',
          options: [
            { label: 'Subtle Lift', value: 'lift' },
            { label: 'Green Border', value: 'green' },
            { label: 'Gradient Border', value: 'gradient' },
            { label: 'None', value: 'none' }
          ]
        }
      },
      defaultProps: {
        image: '',
        imageHeight: 200,
        imageFit: 'cover',
        imagePadding: 0,
        icon: 'none',
        iconPosition: 'inline',
        iconSize: 22,
        iconColor: '#22C55E',
        badge: '',
        title: 'Feature Card',
        description: 'Describe your feature, product, or service clearly in a few sentences.',
        buttonText: '',
        buttonHref: '#',
        textAlign: 'left',
        padding: 24,
        marginTop: 0,
        marginBottom: 0,
        borderRadius: 12,
        borderColor: '#e7eaf0',
        backgroundColor: '#ffffff',
        hoverEffect: 'lift'
      },
      render: ({
        image,
        imageHeight,
        imageFit,
        imagePadding,
        icon,
        iconPosition,
        iconSize,
        iconColor,
        badge,
        title,
        description,
        buttonText,
        buttonHref,
        textAlign,
        padding,
        marginTop,
        marginBottom,
        borderRadius,
        borderColor,
        backgroundColor,
        hoverEffect
      }) => {
        const iconNode = renderIconElement(icon, '', resolvePx(iconSize, 22), iconColor || '#22C55E');
        const resolvedImgH = resolvePx(imageHeight, 200);

        return (
          <div
            className={`w-full h-full overflow-hidden flex flex-col ${getHoverClass(hoverEffect)}`}
            style={{
              backgroundColor: backgroundColor || '#ffffff',
              border: `1px solid ${borderColor || '#e7eaf0'}`,
              borderRadius: `${resolvePx(borderRadius, 12)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`,
              textAlign: textAlign || 'left'
            }}
          >
            {image && (
              <div
                className="w-full bg-gray-50 overflow-hidden"
                style={{ padding: `${resolvePx(imagePadding, 0)}px` }}
              >
                <img
                  src={getMediaUrl(image)}
                  alt={title || ''}
                  className="w-full"
                  style={{
                    height: resolvedImgH > 0 ? `${resolvedImgH}px` : 'auto',
                    objectFit: imageFit || 'cover'
                  }}
                />
              </div>
            )}
            <div
              className="flex-1 flex flex-col"
              style={{ padding: `${resolvePx(padding, 24)}px` }}
            >
              {badge && (
                <span
                  className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#dcfce7] text-[#15803d] mb-3 ${
                    textAlign === 'center' ? 'self-center' : textAlign === 'right' ? 'self-end' : 'self-start'
                  }`}
                >
                  {badge}
                </span>
              )}
              {iconNode && iconPosition === 'top' && (
                <div
                  className={`mb-2.5 flex ${flexAlignClasses[textAlign] || 'justify-start'}`}
                >
                  {iconNode}
                </div>
              )}
              <div
                className={`flex items-center gap-2.5 ${flexAlignClasses[textAlign] || 'justify-start'}`}
              >
                {iconNode && iconPosition !== 'top' && iconNode}
                <h3 className="text-lg font-bold text-[#101828] leading-snug">{title}</h3>
              </div>
              {description && (
                <p className="mt-2 text-sm text-[#5f6675] leading-relaxed flex-1">{description}</p>
              )}
              {buttonText && (
                <div className="mt-4 pt-2">
                  <a
                    href={buttonHref || '#'}
                    className="inline-flex items-center text-sm font-semibold text-[#16A34A] hover:underline"
                  >
                    {buttonText}
                  </a>
                </div>
              )}
            </div>
          </div>
        );
      }
    },

    Columns: {
      label: 'Columns Grid',
      fields: {
        layoutStyle: {
          type: 'select',
          label: 'Grid Style',
          options: [
            { label: 'Separated Columns', value: 'separated' },
            { label: 'Connected Bordered Grid (Dividers)', value: 'divided' }
          ]
        },
        columns: {
          type: 'select',
          label: 'Desktop Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' }
          ]
        },
        mobileColumns: {
          type: 'select',
          label: 'Mobile Columns',
          options: [
            { label: '1 Column', value: '1' },
            { label: '2 Columns', value: '2' }
          ]
        },
        gap: { type: 'number', label: 'Gap (px, Separated style)', min: 0, max: 64 },
        cellPadding: { type: 'number', label: 'Cell Padding (px)', min: 0, max: 48 },
        paddingY: { type: 'number', label: 'Vertical Padding (px)', min: 0, max: 100 },
        paddingX: { type: 'number', label: 'Horizontal Padding (px)', min: 0, max: 100 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 },
        borderColor: { type: 'text', label: 'Border Color (e.g. #e5e7eb)' },
        backgroundColor: { type: 'text', label: 'Cell Background (e.g. #ffffff)' }
      },
      defaultProps: {
        layoutStyle: 'separated',
        columns: '3',
        mobileColumns: '1',
        gap: 24,
        cellPadding: 8,
        paddingY: 16,
        paddingX: 24,
        marginTop: 0,
        marginBottom: 0,
        borderColor: '#e5e7eb',
        backgroundColor: 'transparent'
      },
      render: ({
        layoutStyle,
        columns,
        mobileColumns,
        gap,
        cellPadding,
        paddingY,
        paddingX,
        marginTop,
        marginBottom,
        borderColor,
        backgroundColor
      }) => {
        const colCount = Number(columns) || 3;
        const isDivided = layoutStyle === 'divided';
        const resolvedGap = isDivided ? 1 : resolveLegacyGap(gap, 24);
        const gridClasses = getGridClasses(colCount, Number(mobileColumns) || 1);

        return (
          <div
            className="w-full max-w-6xl mx-auto"
            style={{
              padding: `${resolvePx(paddingY, 16)}px ${resolvePx(paddingX, 24)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <div
              className={gridClasses}
              style={{
                gap: `${resolvedGap}px`,
                ...(isDivided
                  ? {
                      backgroundColor: borderColor || '#e5e7eb',
                      border: `1px solid ${borderColor || '#e5e7eb'}`
                    }
                  : {})
              }}
            >
              {Array.from({ length: colCount }).map((_, idx) => (
                <div
                  key={idx}
                  className="min-w-0 min-h-[100px]"
                  style={{
                    padding: `${resolvePx(cellPadding, 8)}px`,
                    backgroundColor: isDivided
                      ? backgroundColor && backgroundColor !== 'transparent'
                        ? backgroundColor
                        : '#ffffff'
                      : backgroundColor || 'transparent'
                  }}
                >
                  <DropZone zone={`column-${idx}`} minEmptyHeight={90} />
                </div>
              ))}
            </div>
          </div>
        );
      }
    },

    Section: {
      label: 'Section / Background',
      fields: {
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #f8fafc)' },
        backgroundImage: {
          type: 'custom',
          label: 'Background Image (optional)',
          render: ({ value, onChange }) => (
            <MediaPickerField value={value} onChange={onChange} label="Background Image" />
          )
        },
        paddingY: { type: 'number', label: 'Vertical Padding (px)', min: 0, max: 160 },
        paddingX: { type: 'number', label: 'Horizontal Padding (px)', min: 0, max: 120 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 },
        maxWidth: {
          type: 'select',
          label: 'Content Width',
          options: [
            { label: 'Container (1152px)', value: 'container' },
            { label: 'Full Width', value: 'full' }
          ]
        }
      },
      defaultProps: {
        backgroundColor: '#f8fafc',
        backgroundImage: '',
        paddingY: 44,
        paddingX: 24,
        marginTop: 0,
        marginBottom: 0,
        maxWidth: 'container'
      },
      render: ({ backgroundColor, backgroundImage, padding, paddingY, paddingX, marginTop, marginBottom, maxWidth }) => {
        const legacyPadY = padding === 'sm' ? 28 : padding === 'lg' ? 80 : 44;
        const resolvedPadY = paddingY !== undefined ? Number(paddingY) : legacyPadY;
        const resolvedPadX = resolvePx(paddingX, 24);
        const widthClass = maxWidth === 'full' ? 'w-full' : 'max-w-6xl mx-auto';
        const style = {
          backgroundColor: backgroundColor || 'transparent',
          padding: `${resolvedPadY}px ${resolvedPadX}px`,
          marginTop: `${resolvePx(marginTop, 0)}px`,
          marginBottom: `${resolvePx(marginBottom, 0)}px`,
          ...(backgroundImage
            ? {
                backgroundImage: `url(${getMediaUrl(backgroundImage)})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }
            : {})
        };

        return (
          <section className="w-full" style={style}>
            <div className={`${widthClass} min-h-[120px]`}>
              <DropZone zone="content" minEmptyHeight={110} />
            </div>
          </section>
        );
      }
    },

    Spacer: {
      label: 'Spacer / Divider',
      fields: {
        heightPx: { type: 'number', label: 'Height (px)', min: 4, max: 240 },
        showDivider: {
          type: 'radio',
          label: 'Show Divider Line',
          options: [
            { label: 'No', value: 'no' },
            { label: 'Yes', value: 'yes' }
          ]
        },
        dividerColor: { type: 'text', label: 'Divider Color (e.g. #e7eaf0)' }
      },
      defaultProps: {
        heightPx: 32,
        showDivider: 'no',
        dividerColor: '#e7eaf0'
      },
      render: ({ height, heightPx, showDivider, dividerColor }) => {
        const legacyH = height === 'sm' ? 16 : height === 'lg' ? 64 : 32;
        const h = heightPx !== undefined ? Number(heightPx) : legacyH;
        return (
          <div
            className="w-full max-w-6xl mx-auto px-4 sm:px-6 flex items-center"
            style={{ height: `${h}px` }}
          >
            {showDivider === 'yes' && (
              <hr className="w-full border-t" style={{ borderColor: dividerColor || '#e7eaf0' }} />
            )}
          </div>
        );
      }
    },

    TextImageSection: {
      label: 'Text + Image Section',
      fields: {
        layout: {
          type: 'select',
          label: 'Layout Position',
          options: [
            { label: 'Text Left / Image Right', value: 'text-left' },
            { label: 'Image Left / Text Right', value: 'image-left' },
            { label: 'Image Above / Text Below', value: 'image-top' },
            { label: 'Text Above / Image Below', value: 'text-top' }
          ]
        },
        width: {
          type: 'radio',
          label: 'Container Width',
          options: [
            { label: 'Boxed', value: 'boxed' },
            { label: 'Full Width', value: 'full' }
          ]
        },
        title: { type: 'text', label: 'Heading' },
        content: { type: 'textarea', label: 'Description' },
        image: {
          type: 'custom',
          label: 'Image',
          render: ({ value, onChange }) => (
            <MediaPickerField value={value} onChange={onChange} label="Section Image" />
          )
        },
        imageMaxWidthPx: { type: 'number', label: 'Image Max Width (px)', min: 160, max: 1000 },
        imageMaxHeightPx: { type: 'number', label: 'Image Max Height (px, 0 = Auto)', min: 0, max: 800 },
        imageFit: {
          type: 'select',
          label: 'Image Fit',
          options: [
            { label: 'Cover', value: 'cover' },
            { label: 'Contain', value: 'contain' }
          ]
        },
        buttonText: { type: 'text', label: 'Button Text (optional)' },
        buttonHref: { type: 'text', label: 'Button Link' },
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #ffffff)' },
        textColor: { type: 'text', label: 'Text Color (e.g. #101828)' },
        paddingY: { type: 'number', label: 'Vertical Padding (px)', min: 0, max: 160 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 }
      },
      defaultProps: {
        layout: 'text-left',
        width: 'boxed',
        title: 'Flexible Text & Image Section',
        content: 'Switch between Text Left, Image Left, Image Above, or Text Above and adjust spacing and image dimensions directly from the sidebar.',
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
        imageMaxWidthPx: 480,
        imageMaxHeightPx: 0,
        imageFit: 'cover',
        buttonText: 'Learn More',
        buttonHref: '#',
        backgroundColor: '#ffffff',
        textColor: '#101828',
        paddingY: 48,
        marginTop: 0,
        marginBottom: 0
      },
      render: ({
        layout,
        width,
        title,
        content,
        image,
        imageSize,
        imageMaxWidthPx,
        imageMaxHeightPx,
        imageFit,
        buttonText,
        buttonHref,
        backgroundColor,
        textColor,
        padding,
        paddingY,
        marginTop,
        marginBottom
      }) => {
        const legacyPadY = padding === 'sm' ? 32 : padding === 'lg' ? 80 : 48;
        const resolvedPadY = paddingY !== undefined ? Number(paddingY) : legacyPadY;
        const containerClass = width === 'full' ? 'w-full px-4 sm:px-8' : 'max-w-6xl mx-auto px-4 sm:px-6';
        const legacyImgMax = imageSize === 'sm' ? 320 : imageSize === 'lg' ? 760 : 480;
        const resolvedImgW = imageMaxWidthPx !== undefined ? Number(imageMaxWidthPx) : legacyImgMax;
        const resolvedImgH = resolvePx(imageMaxHeightPx, 0);
        const isStacked = layout === 'image-top' || layout === 'text-top';

        const textBlock = (
          <div className={isStacked ? 'text-center max-w-3xl mx-auto' : 'text-left'}>
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight" style={{ color: textColor || '#101828' }}>
              {title}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed opacity-85 whitespace-pre-line" style={{ color: textColor || '#4b5563' }}>
              {content}
            </p>
            {buttonText && (
              <div className="mt-6">
                <a href={buttonHref || '#'} className="inline-flex items-center px-6 py-3 rounded-full bg-[#22C55E] text-white text-sm font-semibold hover:bg-[#16A34A] transition">
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        );

        const imageBlock = (
          <div className="w-full mx-auto" style={{ maxWidth: `${resolvedImgW}px` }}>
            {image ? (
              <img
                src={getMediaUrl(image)}
                alt={title || ''}
                className="w-full rounded-2xl shadow-md"
                style={{
                  height: resolvedImgH > 0 ? `${resolvedImgH}px` : 'auto',
                  objectFit: imageFit || 'cover'
                }}
              />
            ) : (
              <div className="w-full h-56 rounded-2xl bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400">
                Select an image
              </div>
            )}
          </div>
        );

        return (
          <section
            className="w-full"
            style={{
              backgroundColor: backgroundColor || '#ffffff',
              paddingTop: `${resolvedPadY}px`,
              paddingBottom: `${resolvedPadY}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <div className={containerClass}>
              {isStacked ? (
                <div className="flex flex-col gap-8">
                  {layout === 'image-top' ? imageBlock : textBlock}
                  {layout === 'image-top' ? textBlock : imageBlock}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
                  {layout === 'image-left' ? imageBlock : textBlock}
                  {layout === 'image-left' ? textBlock : imageBlock}
                </div>
              )}
            </div>
          </section>
        );
      }
    },

    FeatureCards: {
      label: 'Feature Cards / Grid',
      fields: {
        layoutStyle: {
          type: 'select',
          label: 'Grid Style',
          options: [
            { label: 'Divided Bordered Grid (Clean)', value: 'divided' },
            { label: 'Separated Cards', value: 'cards' }
          ]
        },
        columns: {
          type: 'select',
          label: 'Desktop Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' }
          ]
        },
        mobileColumns: {
          type: 'select',
          label: 'Mobile Columns',
          options: [
            { label: '1 Column', value: '1' },
            { label: '2 Columns', value: '2' }
          ]
        },
        gap: { type: 'number', label: 'Card Gap (px, Separated style)', min: 0, max: 64 },
        cardPadding: { type: 'number', label: 'Cell / Card Padding (px)', min: 8, max: 64 },
        paddingY: { type: 'number', label: 'Section Vertical Padding (px)', min: 0, max: 120 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 },
        borderRadius: { type: 'number', label: 'Corner Radius (px)', min: 0, max: 32 },
        borderColor: { type: 'text', label: 'Border Color (e.g. #e5e7eb)' },
        backgroundColor: { type: 'text', label: 'Card Background (e.g. #ffffff)' },
        iconPosition: {
          type: 'radio',
          label: 'Icon Position',
          options: [
            { label: 'Inline with Title', value: 'inline' },
            { label: 'Above Title', value: 'top' }
          ]
        },
        iconSize: { type: 'number', label: 'Icon Size (px)', min: 14, max: 64 },
        iconColor: { type: 'text', label: 'Icon Color (e.g. #22C55E)' },
        titleColor: { type: 'text', label: 'Title Color (e.g. #101828)' },
        descriptionColor: { type: 'text', label: 'Description Color (e.g. #4b5563)' },
        textAlign: {
          type: 'radio',
          label: 'Text Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' }
          ]
        },
        hoverEffect: {
          type: 'select',
          label: 'Hover Effect',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Subtle Lift', value: 'lift' },
            { label: 'Green Border', value: 'green' },
            { label: 'Gradient Border', value: 'gradient' }
          ]
        },
        items: {
          type: 'array',
          label: 'Cards',
          arrayFields: {
            icon: { type: 'select', label: 'Icon', options: ICON_SELECT_OPTIONS },
            iconImage: {
              type: 'custom',
              label: 'Custom Icon Image (optional)',
              render: ({ value, onChange }) => (
                <MediaPickerField value={value} onChange={onChange} label="Custom Icon" />
              )
            },
            badge: { type: 'text', label: 'Badge (optional)' },
            title: { type: 'text', label: 'Title' },
            description: { type: 'textarea', label: 'Description' }
          }
        }
      },
      defaultProps: {
        layoutStyle: 'divided',
        columns: '3',
        mobileColumns: '1',
        gap: 20,
        cardPadding: 28,
        paddingY: 24,
        marginTop: 0,
        marginBottom: 0,
        borderRadius: 6,
        borderColor: '#e5e7eb',
        backgroundColor: '#ffffff',
        iconPosition: 'inline',
        iconSize: 24,
        iconColor: '#22C55E',
        titleColor: '#101828',
        descriptionColor: '#4b5563',
        textAlign: 'left',
        hoverEffect: 'none',
        items: [
          { icon: 'award', iconImage: '', badge: '', title: 'Quality', description: 'Reliable performance and rigorous testing built into every workflow we deliver.' },
          { icon: 'star', iconImage: '', badge: '', title: 'Experience', description: 'Trusted by growing teams worldwide with proven tools and responsive design.' },
          { icon: 'support', iconImage: '', badge: '', title: 'Support', description: 'Dedicated assistance, clear documentation, and fast resolution whenever you need help.' }
        ]
      },
      render: ({
        layoutStyle = 'divided',
        columns = '3',
        mobileColumns = '1',
        gap,
        cardPadding,
        paddingY,
        marginTop,
        marginBottom,
        borderRadius,
        borderColor,
        backgroundColor,
        iconPosition,
        iconSize,
        iconColor,
        titleColor,
        descriptionColor,
        textAlign,
        hoverEffect,
        items = []
      }) => {
        const isDivided = layoutStyle === 'divided';
        const resolvedGap = isDivided ? 1 : resolvePx(gap, 20);
        const gridClasses = getGridClasses(Number(columns) || 3, Number(mobileColumns) || 1);
        const radius = resolvePx(borderRadius, isDivided ? 6 : 14);
        const lineColor = borderColor || '#e5e7eb';
        const cellBg = backgroundColor || '#ffffff';

        return (
          <div
            className="w-full max-w-6xl mx-auto px-4 sm:px-6"
            style={{
              paddingTop: `${resolvePx(paddingY, 24)}px`,
              paddingBottom: `${resolvePx(paddingY, 24)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <div
              className={gridClasses}
              style={{
                gap: `${resolvedGap}px`,
                ...(isDivided
                  ? {
                      backgroundColor: lineColor,
                      border: `1px solid ${lineColor}`,
                      borderRadius: `${radius}px`,
                      overflow: 'hidden'
                    }
                  : {})
              }}
            >
              {items.map((item, idx) => {
                const iconNode = renderIconElement(
                  item.icon,
                  item.iconImage,
                  resolvePx(iconSize, 24),
                  iconColor || '#22C55E'
                );

                return (
                  <div
                    key={idx}
                    className={`transition ${getHoverClass(hoverEffect)}`}
                    style={{
                      padding: `${resolvePx(cardPadding, 28)}px`,
                      backgroundColor: cellBg,
                      textAlign: textAlign || 'left',
                      ...(isDivided
                        ? {}
                        : {
                            border: `1px solid ${lineColor}`,
                            borderRadius: `${radius}px`
                          })
                    }}
                  >
                    {item.badge && (
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#dcfce7] text-[#15803d] mb-2.5`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {iconNode && iconPosition === 'top' && (
                      <div className={`mb-2.5 flex ${flexAlignClasses[textAlign] || 'justify-start'}`}>
                        {iconNode}
                      </div>
                    )}
                    <div className={`flex items-center gap-2.5 ${flexAlignClasses[textAlign] || 'justify-start'}`}>
                      {iconNode && iconPosition !== 'top' && iconNode}
                      <h3
                        className="text-lg font-bold leading-snug"
                        style={{ color: titleColor || '#101828' }}
                      >
                        {item.title}
                      </h3>
                    </div>
                    {item.description && (
                      <p
                        className="mt-2.5 text-sm leading-relaxed"
                        style={{ color: descriptionColor || '#4b5563' }}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      }
    },

    LogoGrid: {
      label: 'Logo / Brand Grid',
      fields: {
        gridStyle: {
          type: 'select',
          label: 'Grid Style',
          options: [
            { label: 'Connected Hairline Grid', value: 'connected' },
            { label: 'Separated Cards', value: 'separated' }
          ]
        },
        columns: {
          type: 'select',
          label: 'Desktop Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' },
            { label: '5 Columns', value: '5' },
            { label: '6 Columns', value: '6' }
          ]
        },
        mobileColumns: {
          type: 'select',
          label: 'Mobile Columns',
          options: [
            { label: '1 Column', value: '1' },
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' }
          ]
        },
        gap: { type: 'number', label: 'Gap (px, Separated style)', min: 0, max: 48 },
        cellHeight: { type: 'number', label: 'Cell Height (px)', min: 56, max: 280 },
        cellPadding: { type: 'number', label: 'Cell Padding (px)', min: 4, max: 48 },
        logoMaxWidth: { type: 'number', label: 'Logo Max Width (px)', min: 32, max: 300 },
        logoMaxHeight: { type: 'number', label: 'Logo Max Height (px)', min: 20, max: 180 },
        objectFit: {
          type: 'select',
          label: 'Logo Fit',
          options: [
            { label: 'Contain (Full Logo)', value: 'contain' },
            { label: 'Cover', value: 'cover' }
          ]
        },
        showLabels: {
          type: 'select',
          label: 'Show Name Label',
          options: [
            { label: 'Beside Logo', value: 'inline' },
            { label: 'Below Logo', value: 'below' },
            { label: 'Hidden (Image Only)', value: 'hidden' }
          ]
        },
        hoverEffect: {
          type: 'select',
          label: 'Hover Effect',
          options: [
            { label: 'Gradient Border + Glow', value: 'gradient' },
            { label: 'Green Accent Border', value: 'green' },
            { label: 'Subtle Lift', value: 'lift' },
            { label: 'None', value: 'none' }
          ]
        },
        hoverGradient: { type: 'text', label: 'Hover Gradient CSS' },
        borderColor: { type: 'text', label: 'Border Color (e.g. #e5e7eb)' },
        backgroundColor: { type: 'text', label: 'Cell Background (e.g. #ffffff)' },
        borderRadius: { type: 'number', label: 'Corner Radius (px)', min: 0, max: 24 },
        paddingY: { type: 'number', label: 'Section Vertical Padding (px)', min: 0, max: 120 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 },
        items: {
          type: 'array',
          label: 'Logos / Brands',
          arrayFields: {
            src: {
              type: 'custom',
              label: 'Logo Image',
              render: ({ value, onChange }) => <MediaPickerField value={value} onChange={onChange} label="Logo" />
            },
            name: { type: 'text', label: 'Name / Alt Text' },
            href: { type: 'text', label: 'Link URL (optional)' }
          }
        }
      },
      defaultProps: {
        gridStyle: 'connected',
        columns: '5',
        mobileColumns: '2',
        gap: 16,
        cellHeight: 104,
        cellPadding: 20,
        logoMaxWidth: 140,
        logoMaxHeight: 42,
        objectFit: 'contain',
        showLabels: 'inline',
        hoverEffect: 'gradient',
        hoverGradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #84cc16 100%)',
        borderColor: '#e5e7eb',
        backgroundColor: '#ffffff',
        borderRadius: 4,
        paddingY: 24,
        marginTop: 0,
        marginBottom: 0,
        items: [
          { src: '', name: 'React', href: '' },
          { src: '', name: 'Angular', href: '' },
          { src: '', name: 'Vue.js', href: '' },
          { src: '', name: 'Next.js', href: '' },
          { src: '', name: 'Nuxt', href: '' },
          { src: '', name: 'TypeScript', href: '' },
          { src: '', name: 'Laravel', href: '' },
          { src: '', name: 'ASP.NET', href: '' },
          { src: '', name: 'Svelte', href: '' },
          { src: '', name: 'Vite', href: '' }
        ]
      },
      render: ({
        gridStyle = 'connected',
        columns = '5',
        mobileColumns = '2',
        gap,
        cellHeight,
        cellPadding,
        logoMaxWidth,
        logoMaxHeight,
        objectFit,
        showLabels = 'inline',
        hoverEffect = 'gradient',
        hoverGradient,
        borderColor,
        backgroundColor,
        borderRadius,
        paddingY,
        marginTop,
        marginBottom,
        items = []
      }) => {
        const isConnected = gridStyle === 'connected';
        const resolvedGap = isConnected ? 1 : resolvePx(gap, 16);
        const gridClasses = getGridClasses(Number(columns) || 5, Number(mobileColumns) || 2);
        const lineColor = borderColor || '#e5e7eb';
        const cellBg = backgroundColor || '#ffffff';
        const radius = resolvePx(borderRadius, isConnected ? 4 : 10);
        const hoverCls = getHoverClass(hoverEffect);

        return (
          <div
            className="w-full max-w-6xl mx-auto px-4 sm:px-6"
            style={{
              paddingTop: `${resolvePx(paddingY, 24)}px`,
              paddingBottom: `${resolvePx(paddingY, 24)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <div
              className={gridClasses}
              style={{
                gap: `${resolvedGap}px`,
                ...(isConnected
                  ? {
                      backgroundColor: lineColor,
                      border: `1px solid ${lineColor}`,
                      borderRadius: `${radius}px`
                    }
                  : {})
              }}
            >
              {items.map((item, idx) => {
                const Tag = item.href ? 'a' : 'div';
                const linkProps = item.href
                  ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
                  : {};
                const isBelow = showLabels === 'below';

                return (
                  <Tag
                    key={idx}
                    {...linkProps}
                    className={`flex ${isBelow ? 'flex-col' : 'flex-row'} items-center justify-center gap-2.5 text-[#1f2937] ${hoverCls}`}
                    style={{
                      minHeight: `${resolvePx(cellHeight, 104)}px`,
                      padding: `${resolvePx(cellPadding, 20)}px`,
                      backgroundColor: cellBg,
                      '--puck-hover-gradient':
                        hoverGradient || 'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #84cc16 100%)',
                      ...(isConnected
                        ? {}
                        : {
                            border: `1px solid ${lineColor}`,
                            borderRadius: `${radius}px`
                          })
                    }}
                  >
                    {item.src ? (
                      <img
                        src={getMediaUrl(item.src)}
                        alt={item.name || ''}
                        style={{
                          maxWidth: `${resolvePx(logoMaxWidth, 140)}px`,
                          maxHeight: `${resolvePx(logoMaxHeight, 42)}px`,
                          width: 'auto',
                          height: 'auto',
                          objectFit: objectFit || 'contain'
                        }}
                      />
                    ) : null}
                    {(showLabels !== 'hidden' || !item.src) && item.name && (
                      <span className="text-sm sm:text-base font-semibold tracking-tight text-center">
                        {item.name}
                      </span>
                    )}
                  </Tag>
                );
              })}
            </div>
          </div>
        );
      }
    },

    ImageGallery: {
      label: 'Image Gallery',
      fields: {
        layoutStyle: {
          type: 'select',
          label: 'Gallery Style',
          options: [
            { label: 'Separated Cards', value: 'cards' },
            { label: 'Connected Hairline Grid', value: 'connected' }
          ]
        },
        columns: {
          type: 'select',
          label: 'Desktop Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' },
            { label: '5 Columns', value: '5' }
          ]
        },
        mobileColumns: {
          type: 'select',
          label: 'Mobile Columns',
          options: [
            { label: '1 Column', value: '1' },
            { label: '2 Columns', value: '2' }
          ]
        },
        gap: { type: 'number', label: 'Grid Gap (px)', min: 0, max: 64 },
        cellPadding: { type: 'number', label: 'Cell Padding (px)', min: 0, max: 40 },
        imageHeight: { type: 'number', label: 'Image Height (px, 0 = Aspect Ratio)', min: 0, max: 600 },
        aspectRatio: {
          type: 'select',
          label: 'Aspect Ratio (when Height = 0)',
          options: [
            { label: '4:3 Standard', value: '4/3' },
            { label: '16:9 Wide', value: '16/9' },
            { label: '1:1 Square', value: '1/1' },
            { label: 'Original / Auto', value: 'auto' }
          ]
        },
        objectFit: {
          type: 'select',
          label: 'Image Fit',
          options: [
            { label: 'Cover (Crop to fill)', value: 'cover' },
            { label: 'Contain (Show full image)', value: 'contain' }
          ]
        },
        borderRadius: { type: 'number', label: 'Corner Radius (px)', min: 0, max: 32 },
        borderColor: { type: 'text', label: 'Border Color (e.g. #e7eaf0)' },
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #ffffff)' },
        hoverEffect: {
          type: 'select',
          label: 'Hover Effect',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Subtle Lift', value: 'lift' },
            { label: 'Green Border', value: 'green' },
            { label: 'Gradient Border', value: 'gradient' }
          ]
        },
        paddingY: { type: 'number', label: 'Section Vertical Padding (px)', min: 0, max: 120 },
        marginTop: { type: 'number', label: 'Margin Top (px)', min: 0, max: 160 },
        marginBottom: { type: 'number', label: 'Margin Bottom (px)', min: 0, max: 160 },
        images: {
          type: 'array',
          label: 'Gallery Images',
          arrayFields: {
            src: {
              type: 'custom',
              label: 'Image',
              render: ({ value, onChange }) => <MediaPickerField value={value} onChange={onChange} label="Image" />
            },
            caption: { type: 'text', label: 'Caption' },
            href: { type: 'text', label: 'Link URL (optional)' }
          }
        }
      },
      defaultProps: {
        layoutStyle: 'cards',
        columns: '3',
        mobileColumns: '1',
        gap: 16,
        cellPadding: 0,
        imageHeight: 0,
        aspectRatio: '4/3',
        objectFit: 'cover',
        borderRadius: 12,
        borderColor: '#e7eaf0',
        backgroundColor: '#ffffff',
        hoverEffect: 'lift',
        paddingY: 32,
        marginTop: 0,
        marginBottom: 0,
        images: [
          { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80', caption: 'Workspace', href: '' },
          { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', caption: 'Analytics', href: '' },
          { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80', caption: 'Collaboration', href: '' }
        ]
      },
      render: ({
        layoutStyle = 'cards',
        columns = '3',
        mobileColumns = '1',
        gap,
        cellPadding,
        imageHeight,
        aspectRatio = '4/3',
        objectFit = 'cover',
        borderRadius,
        borderColor,
        backgroundColor,
        hoverEffect = 'lift',
        paddingY,
        marginTop,
        marginBottom,
        images = []
      }) => {
        const isConnected = layoutStyle === 'connected';
        const resolvedGap = isConnected ? 1 : resolvePx(gap, 16);
        const gridClasses = getGridClasses(Number(columns) || 3, Number(mobileColumns) || 1);
        const resolvedH = resolvePx(imageHeight, 0);
        const radius = resolvePx(borderRadius, isConnected ? 4 : 12);
        const lineColor = borderColor || '#e7eaf0';
        const cellBg = backgroundColor || '#ffffff';

        const aspectClass =
          resolvedH > 0
            ? ''
            : aspectRatio === '16/9'
            ? 'aspect-video'
            : aspectRatio === '1/1'
            ? 'aspect-square'
            : aspectRatio === 'auto'
            ? ''
            : 'aspect-[4/3]';

        return (
          <div
            className="w-full max-w-6xl mx-auto px-4 sm:px-6"
            style={{
              paddingTop: `${resolvePx(paddingY, 32)}px`,
              paddingBottom: `${resolvePx(paddingY, 32)}px`,
              marginTop: `${resolvePx(marginTop, 0)}px`,
              marginBottom: `${resolvePx(marginBottom, 0)}px`
            }}
          >
            <div
              className={gridClasses}
              style={{
                gap: `${resolvedGap}px`,
                ...(isConnected
                  ? {
                      backgroundColor: lineColor,
                      border: `1px solid ${lineColor}`,
                      borderRadius: `${radius}px`
                    }
                  : {})
              }}
            >
              {images.map((img, idx) => {
                const content = (
                  <figure
                    className={`overflow-hidden ${getHoverClass(hoverEffect)}`}
                    style={{
                      backgroundColor: cellBg,
                      padding: `${resolvePx(cellPadding, 0)}px`,
                      ...(isConnected
                        ? {}
                        : {
                            border: `1px solid ${lineColor}`,
                            borderRadius: `${radius}px`
                          })
                    }}
                  >
                    {img.src && (
                      <img
                        src={getMediaUrl(img.src)}
                        alt={img.caption || ''}
                        className={`w-full ${aspectClass}`}
                        style={{
                          height: resolvedH > 0 ? `${resolvedH}px` : aspectRatio === 'auto' ? 'auto' : undefined,
                          objectFit
                        }}
                      />
                    )}
                    {img.caption && (
                      <figcaption className="p-2.5 text-xs text-center text-[#5f6675]">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                );

                return img.href ? (
                  <a key={idx} href={img.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={idx}>{content}</div>
                );
              })}
            </div>
          </div>
        );
      }
    },

    CTASection: {
      label: 'CTA Section',
      fields: {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'textarea', label: 'Subtitle' },
        buttonText: { type: 'text', label: 'Button Text' },
        buttonHref: { type: 'text', label: 'Button Link' },
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #16A34A)' },
        paddingY: { type: 'number', label: 'Outer Vertical Padding (px)', min: 0, max: 120 }
      },
      defaultProps: {
        title: 'Ready to Get Started?',
        subtitle: 'Launch your next project faster with our modern platform.',
        buttonText: 'Contact Us →',
        buttonHref: '/contact',
        backgroundColor: '#16A34A',
        paddingY: 32
      },
      render: ({ title, subtitle, buttonText, buttonHref, backgroundColor, paddingY }) => (
        <div
          className="w-full max-w-6xl mx-auto px-4 sm:px-6"
          style={{
            paddingTop: `${resolvePx(paddingY, 32)}px`,
            paddingBottom: `${resolvePx(paddingY, 32)}px`
          }}
        >
          <div
            className="rounded-3xl p-8 sm:p-12 text-center text-white shadow-lg"
            style={{ backgroundColor: backgroundColor || '#16A34A' }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
            {subtitle && <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl mx-auto">{subtitle}</p>}
            {buttonText && (
              <div className="mt-6">
                <a href={buttonHref || '#'} className="inline-flex items-center px-7 py-3 rounded-full bg-white text-[#15803d] text-sm font-bold hover:bg-green-50 transition">
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        </div>
      )
    },

    Testimonials: {
      label: 'Testimonials',
      fields: {
        items: {
          type: 'array',
          label: 'Testimonials',
          arrayFields: {
            quote: { type: 'textarea', label: 'Quote' },
            author: { type: 'text', label: 'Author Name' },
            role: { type: 'text', label: 'Role / Company' }
          }
        }
      },
      defaultProps: {
        items: [
          { quote: 'This platform transformed how our team builds and publishes pages.', author: 'Sarah Ahmed', role: 'Product Lead' },
          { quote: 'Super easy to use—no coding required and looks great on mobile.', author: 'Rakib Hasan', role: 'Operations Manager' }
        ]
      },
      render: ({ items = [] }) => (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl border border-[#e7eaf0] bg-[#f8fafc]">
              <p className="text-sm sm:text-base text-[#101828] italic leading-relaxed">"{item.quote}"</p>
              <div className="mt-4">
                <div className="text-sm font-bold text-[#101828]">{item.author}</div>
                {item.role && <div className="text-xs text-[#5f6675]">{item.role}</div>}
              </div>
            </div>
          ))}
        </div>
      )
    },

    FAQSection: {
      label: 'FAQ Section',
      fields: {
        title: { type: 'text', label: 'Section Title' },
        items: {
          type: 'array',
          label: 'Questions',
          arrayFields: {
            question: { type: 'text', label: 'Question' },
            answer: { type: 'textarea', label: 'Answer' }
          }
        }
      },
      defaultProps: {
        title: 'Frequently Asked Questions',
        items: [
          { question: 'Can I edit pages without coding?', answer: 'Yes! Use the visual drag-and-drop builder to customize layouts, text, and images.' },
          { question: 'Are pages mobile responsive?', answer: 'Every block automatically adapts to desktop, tablet, and mobile screens.' }
        ]
      },
      render: ({ title, items = [] }) => (
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
          {title && <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#101828] mb-6">{title}</h2>}
          <div className="space-y-3">
            {items.map((item, idx) => (
              <details key={idx} className="group rounded-xl border border-[#e7eaf0] bg-white p-4">
                <summary className="cursor-pointer font-semibold text-sm sm:text-base text-[#101828] list-none flex justify-between items-center">
                  {item.question}
                  <span className="text-[#16A34A] ml-2">+</span>
                </summary>
                <p className="mt-2.5 text-sm text-[#5f6675] leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )
    }
  }
};
