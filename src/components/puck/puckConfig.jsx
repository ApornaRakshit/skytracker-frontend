import { DropZone } from '@puckeditor/core';
import MediaPickerField from './MediaPickerField';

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

export const puckConfig = {
  root: {
    render: ({ children }) => (
      <div style={{ minHeight: '100vh', width: '100%', backgroundColor: '#ffffff', color: '#101828', paddingBottom: '120px' }}>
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
      components: ['FeatureCards', 'ImageGallery', 'CTASection', 'Testimonials', 'FAQSection']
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
        color: { type: 'text', label: 'Text Color (e.g. #101828)' }
      },
      defaultProps: {
        text: 'Section Heading',
        subtitle: '',
        level: 'h2',
        align: 'center',
        color: '#101828'
      },
      render: ({ text, subtitle, level, align, color }) => {
        const Tag = level || 'h2';
        const sizeClass =
          level === 'h1'
            ? 'text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight'
            : level === 'h3'
            ? 'text-xl sm:text-2xl font-semibold'
            : 'text-2xl sm:text-3xl font-bold tracking-tight';

        return (
          <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-3 ${alignClasses[align] || 'text-center'}`}>
            <Tag className={`${sizeClass} leading-tight`} style={{ color: color || '#101828' }}>
              {text}
            </Tag>
            {subtitle && (
              <p className="mt-2.5 text-sm sm:text-base text-[#5f6675] max-w-2xl mx-auto leading-relaxed">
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
        color: { type: 'text', label: 'Text Color (e.g. #4b5563)' }
      },
      defaultProps: {
        content: 'Write your paragraph text here. You can customize alignment, size, and color from the panel.',
        align: 'left',
        size: 'base',
        color: '#4b5563'
      },
      render: ({ content, align, size, color }) => {
        const sizeClass =
          size === 'sm' ? 'text-xs sm:text-sm' : size === 'lg' ? 'text-base sm:text-lg' : 'text-sm sm:text-base';
        return (
          <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-2 ${alignClasses[align] || 'text-left'}`}>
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
        maxWidth: {
          type: 'select',
          label: 'Width',
          options: [
            { label: 'Full Width', value: 'full' },
            { label: 'Large (896px)', value: '4xl' },
            { label: 'Medium (672px)', value: '2xl' },
            { label: 'Small (448px)', value: 'md' }
          ]
        },
        rounded: {
          type: 'select',
          label: 'Corner Radius',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Medium', value: 'lg' },
            { label: 'Large', value: '2xl' }
          ]
        }
      },
      defaultProps: {
        src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        alt: 'Featured image',
        caption: '',
        maxWidth: '4xl',
        rounded: '2xl'
      },
      render: ({ src, alt, caption, maxWidth, rounded }) => {
        const widthClass =
          maxWidth === 'full'
            ? 'max-w-full'
            : maxWidth === '2xl'
            ? 'max-w-2xl'
            : maxWidth === 'md'
            ? 'max-w-md'
            : 'max-w-4xl';
        const roundClass =
          rounded === 'none' ? 'rounded-none' : rounded === 'lg' ? 'rounded-lg' : 'rounded-2xl';

        return (
          <figure className={`w-full ${widthClass} mx-auto px-4 sm:px-6 py-3`}>
            {src ? (
              <img
                src={src}
                alt={alt || ''}
                className={`w-full h-auto object-cover ${roundClass} shadow-sm`}
              />
            ) : (
              <div className={`w-full h-48 bg-gray-100 border border-dashed border-gray-300 ${roundClass} flex items-center justify-center text-xs text-gray-400`}>
                Select an image from the panel
              </div>
            )}
            {caption && (
              <figcaption className="mt-2 text-center text-xs sm:text-sm text-gray-500">
                {caption}
              </figcaption>
            )}
          </figure>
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
            { label: 'Primary (Blue)', value: 'primary' },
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
        openInNewTab: 'no'
      },
      render: ({ label, href, variant, align, openInNewTab }) => {
        const variantClass =
          variant === 'dark'
            ? 'bg-[#101828] text-white hover:bg-[#1d2939]'
            : variant === 'outline'
            ? 'bg-white text-[#101828] border border-gray-300 hover:border-[#0b57d0] hover:text-[#0b57d0]'
            : 'bg-[#0b57d0] text-white hover:bg-[#0842a5]';

        return (
          <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-2 flex ${flexAlignClasses[align] || 'justify-center'}`}>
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
            { label: 'Gradient (Blue/Purple)', value: 'gradient' },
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
                backgroundImage: `linear-gradient(rgba(10, 20, 45, 0.7), rgba(10, 20, 45, 0.7)), url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }
            : backgroundType === 'gradient'
            ? { background: 'linear-gradient(125deg, #071a40 0%, #102c78 55%, #3d218b 100%)' }
            : backgroundType === 'dark'
            ? { backgroundColor: '#101828' }
            : { backgroundColor: '#f8faff' };

        return (
          <section className="w-full py-12 sm:py-20 px-4 sm:px-6" style={bgStyle}>
            <div className={`max-w-5xl mx-auto ${align === 'left' ? 'text-left' : 'text-center'}`}>
              {eyebrow && (
                <span
                  className={`inline-block px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4 ${
                    isDark ? 'bg-white/15 text-white' : 'bg-[#e8f0fe] text-[#174ea6]'
                  }`}
                >
                  {eyebrow}
                </span>
              )}
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight ${
                  isDark ? 'text-white' : 'text-[#101828]'
                }`}
              >
                {title}
              </h1>
              {subtitle && (
                <p
                  className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
                    align === 'left' ? '' : 'mx-auto'
                  } ${isDark ? 'text-blue-100' : 'text-[#5f6675]'}`}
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
                        ? 'bg-white text-[#0b57d0] hover:bg-blue-50'
                        : 'bg-[#0b57d0] text-white hover:bg-[#0842a5]'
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
        badge: { type: 'text', label: 'Badge (optional)' },
        title: { type: 'text', label: 'Card Title' },
        description: { type: 'textarea', label: 'Description' },
        buttonText: { type: 'text', label: 'Button Text (optional)' },
        buttonHref: { type: 'text', label: 'Button Link' },
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #ffffff)' }
      },
      defaultProps: {
        image: '',
        badge: '',
        title: 'Feature Card',
        description: 'Describe your feature, product, or service clearly in a few sentences.',
        buttonText: '',
        buttonHref: '#',
        backgroundColor: '#ffffff'
      },
      render: ({ image, badge, title, description, buttonText, buttonHref, backgroundColor }) => (
        <div
          className="w-full h-full rounded-2xl border border-[#e7eaf0] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
          style={{ backgroundColor: backgroundColor || '#ffffff' }}
        >
          {image && (
            <div className="w-full aspect-[16/10] bg-gray-100 overflow-hidden">
              <img src={image} alt={title || ''} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="p-5 sm:p-6 flex-1 flex flex-col">
            {badge && (
              <span className="inline-block self-start px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#e8f0fe] text-[#174ea6] mb-3">
                {badge}
              </span>
            )}
            <h3 className="text-lg font-bold text-[#101828] leading-snug">{title}</h3>
            {description && (
              <p className="mt-2 text-sm text-[#5f6675] leading-relaxed flex-1">{description}</p>
            )}
            {buttonText && (
              <div className="mt-4 pt-2">
                <a
                  href={buttonHref || '#'}
                  className="inline-flex items-center text-sm font-semibold text-[#0b57d0] hover:underline"
                >
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        </div>
      )
    },

    Columns: {
      label: 'Columns Grid',
      fields: {
        columns: {
          type: 'select',
          label: 'Number of Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' }
          ]
        },
        gap: {
          type: 'select',
          label: 'Gap Size',
          options: [
            { label: 'Small', value: '4' },
            { label: 'Medium', value: '6' },
            { label: 'Large', value: '8' }
          ]
        }
      },
      defaultProps: {
        columns: '3',
        gap: '6'
      },
      render: ({ columns, gap }) => {
        const colCount = Number(columns) || 3;
        const gridClass =
          colCount === 2
            ? 'grid-cols-1 md:grid-cols-2'
            : colCount === 4
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-1 md:grid-cols-3';
        const gapClass = gap === '4' ? 'gap-4' : gap === '8' ? 'gap-8' : 'gap-6';

        return (
          <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 grid ${gridClass} ${gapClass}`}>
            {Array.from({ length: colCount }).map((_, idx) => (
              <div key={idx} className="min-w-0 min-h-[100px] rounded-xl border border-dashed border-gray-200/80 p-2">
                <DropZone zone={`column-${idx}`} minEmptyHeight={90} />
              </div>
            ))}
          </div>
        );
      }
    },

    Section: {
      label: 'Section / Background',
      fields: {
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #f8faff)' },
        backgroundImage: {
          type: 'custom',
          label: 'Background Image (optional)',
          render: ({ value, onChange }) => (
            <MediaPickerField value={value} onChange={onChange} label="Background Image" />
          )
        },
        padding: {
          type: 'select',
          label: 'Vertical Padding',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' }
          ]
        },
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
        backgroundColor: '#f8faff',
        backgroundImage: '',
        padding: 'md',
        maxWidth: 'container'
      },
      render: ({ backgroundColor, backgroundImage, padding, maxWidth }) => {
        const padClass =
          padding === 'sm' ? 'py-6 sm:py-8' : padding === 'lg' ? 'py-16 sm:py-24' : 'py-10 sm:py-14';
        const widthClass = maxWidth === 'full' ? 'w-full' : 'max-w-6xl mx-auto';
        const style = {
          backgroundColor: backgroundColor || 'transparent',
          ...(backgroundImage
            ? {
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }
            : {})
        };

        return (
          <section className={`w-full px-4 sm:px-6 ${padClass}`} style={style}>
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
        height: {
          type: 'select',
          label: 'Height',
          options: [
            { label: 'Small (16px)', value: 'sm' },
            { label: 'Medium (32px)', value: 'md' },
            { label: 'Large (64px)', value: 'lg' }
          ]
        },
        showDivider: {
          type: 'radio',
          label: 'Show Divider Line',
          options: [
            { label: 'No', value: 'no' },
            { label: 'Yes', value: 'yes' }
          ]
        }
      },
      defaultProps: {
        height: 'md',
        showDivider: 'no'
      },
      render: ({ height, showDivider }) => {
        const hClass = height === 'sm' ? 'py-2' : height === 'lg' ? 'py-8' : 'py-4';
        return (
          <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 ${hClass}`}>
            {showDivider === 'yes' && <hr className="border-t border-[#e7eaf0]" />}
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
        imageSize: {
          type: 'select',
          label: 'Image Size',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' }
          ]
        },
        buttonText: { type: 'text', label: 'Button Text (optional)' },
        buttonHref: { type: 'text', label: 'Button Link' },
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #ffffff)' },
        textColor: { type: 'text', label: 'Text Color (e.g. #101828)' },
        padding: {
          type: 'select',
          label: 'Padding',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' }
          ]
        }
      },
      defaultProps: {
        layout: 'text-left',
        width: 'boxed',
        title: 'Flexible Text & Image Section',
        content: 'Switch between Text Left, Image Left, Image Above, or Text Above without losing any content.',
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
        imageSize: 'md',
        buttonText: 'Learn More',
        buttonHref: '#',
        backgroundColor: '#ffffff',
        textColor: '#101828',
        padding: 'md'
      },
      render: ({ layout, width, title, content, image, imageSize, buttonText, buttonHref, backgroundColor, textColor, padding }) => {
        const padClass = padding === 'sm' ? 'py-8' : padding === 'lg' ? 'py-20' : 'py-12 sm:py-16';
        const containerClass = width === 'full' ? 'w-full px-4 sm:px-8' : 'max-w-6xl mx-auto px-4 sm:px-6';
        const imgMax = imageSize === 'sm' ? 'max-w-xs' : imageSize === 'lg' ? 'max-w-full' : 'max-w-md';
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
                <a href={buttonHref || '#'} className="inline-flex items-center px-6 py-3 rounded-full bg-[#0b57d0] text-white text-sm font-semibold hover:bg-[#0842a5] transition">
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        );

        const imageBlock = (
          <div className={`w-full ${imgMax} mx-auto`}>
            {image ? (
              <img src={image} alt={title || ''} className="w-full h-auto rounded-2xl object-cover shadow-md" />
            ) : (
              <div className="w-full h-56 rounded-2xl bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400">
                Select an image
              </div>
            )}
          </div>
        );

        return (
          <section className={`w-full ${padClass}`} style={{ backgroundColor: backgroundColor || '#ffffff' }}>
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
      label: 'Feature Cards',
      fields: {
        columns: {
          type: 'select',
          label: 'Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' }
          ]
        },
        items: {
          type: 'array',
          label: 'Cards',
          arrayFields: {
            badge: { type: 'text', label: 'Badge / Icon' },
            title: { type: 'text', label: 'Title' },
            description: { type: 'textarea', label: 'Description' }
          }
        }
      },
      defaultProps: {
        columns: '3',
        items: [
          { badge: '✦ Fast', title: 'High Performance', description: 'Optimized for speed and reliability across all devices.' },
          { badge: '✦ Secure', title: 'Enterprise Security', description: 'Built with modern security standards and data protection.' },
          { badge: '✦ Responsive', title: 'Mobile Ready', description: 'Looks great on desktop, tablet, and mobile screens.' }
        ]
      },
      render: ({ columns, items = [] }) => {
        const gridClass =
          columns === '2'
            ? 'grid-cols-1 md:grid-cols-2'
            : columns === '4'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-1 md:grid-cols-3';
        return (
          <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 grid ${gridClass} gap-6`}>
            {items.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-[#e7eaf0] bg-white shadow-xs hover:shadow-md transition">
                {item.badge && (
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#e8f0fe] text-[#174ea6] mb-3">
                    {item.badge}
                  </span>
                )}
                <h3 className="text-lg font-bold text-[#101828]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#5f6675] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        );
      }
    },

    ImageGallery: {
      label: 'Image Gallery',
      fields: {
        columns: {
          type: 'select',
          label: 'Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' }
          ]
        },
        images: {
          type: 'array',
          label: 'Gallery Images',
          arrayFields: {
            src: {
              type: 'custom',
              label: 'Image',
              render: ({ value, onChange }) => <MediaPickerField value={value} onChange={onChange} label="Image" />
            },
            caption: { type: 'text', label: 'Caption' }
          }
        }
      },
      defaultProps: {
        columns: '3',
        images: [
          { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80', caption: 'Workspace' },
          { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', caption: 'Analytics' },
          { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80', caption: 'Collaboration' }
        ]
      },
      render: ({ columns, images = [] }) => {
        const gridClass =
          columns === '2'
            ? 'grid-cols-1 sm:grid-cols-2'
            : columns === '4'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3';
        return (
          <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 grid ${gridClass} gap-4`}>
            {images.map((img, idx) => (
              <figure key={idx} className="rounded-xl overflow-hidden border border-[#e7eaf0] bg-white">
                {img.src && <img src={img.src} alt={img.caption || ''} className="w-full aspect-[4/3] object-cover" />}
                {img.caption && <figcaption className="p-2.5 text-xs text-center text-[#5f6675]">{img.caption}</figcaption>}
              </figure>
            ))}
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
        backgroundColor: { type: 'text', label: 'Background Color (e.g. #0b57d0)' }
      },
      defaultProps: {
        title: 'Ready to Get Started?',
        subtitle: 'Launch your next project faster with our modern platform.',
        buttonText: 'Contact Us →',
        buttonHref: '/contact',
        backgroundColor: '#0b57d0'
      },
      render: ({ title, subtitle, buttonText, buttonHref, backgroundColor }) => (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div
            className="rounded-3xl p-8 sm:p-12 text-center text-white shadow-lg"
            style={{ backgroundColor: backgroundColor || '#0b57d0' }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
            {subtitle && <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl mx-auto">{subtitle}</p>}
            {buttonText && (
              <div className="mt-6">
                <a href={buttonHref || '#'} className="inline-flex items-center px-7 py-3 rounded-full bg-white text-[#0b57d0] text-sm font-bold hover:bg-blue-50 transition">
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
            <div key={idx} className="p-6 rounded-2xl border border-[#e7eaf0] bg-[#f8faff]">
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
                  <span className="text-[#0b57d0] ml-2">+</span>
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
