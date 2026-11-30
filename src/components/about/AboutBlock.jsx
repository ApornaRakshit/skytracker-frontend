import { Target, Lightbulb, Award, Users, Shield, Zap } from 'lucide-react';
import { getMediaUrl } from '../../utils/mediaUrl';

const ICON_MAP = {
  Target,
  Lightbulb,
  Award,
  Users,
  Shield,
  Zap
};

export default function AboutBlock({ data, defaultIcon = 'Target' }) {
  if (!data || data.visible === false) return null;

  const IconComponent = ICON_MAP[data.icon] || ICON_MAP[defaultIcon] || Target;
  const iconColor = data.icon_color || '#ED1725';
  const textColor = data.text_color || '#FFFFFF';
  const paragraphs = Array.isArray(data.paragraphs) ? data.paragraphs : [];

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-8 h-full">
      {/* Left: Large Circular Red Icon or Configurable Image */}
      <div className="flex items-center justify-center shrink-0">
        {data.image_url ? (
          <img
            src={getMediaUrl(data.image_url)}
            alt={data.heading || 'Section icon'}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2"
            style={{ borderColor: iconColor }}
          />
        ) : (
          <div
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center border-2"
            style={{
              borderColor: iconColor,
              backgroundColor: 'rgba(237, 23, 37, 0.08)'
            }}
          >
            <IconComponent size={48} strokeWidth={1.75} style={{ color: iconColor }} />
          </div>
        )}
      </div>

      {/* Middle: Vertical Divider */}
      <div
        aria-hidden="true"
        className="hidden sm:block w-px self-stretch bg-white/20 shrink-0"
      />

      {/* Right: Heading + Red Underline + Paragraphs */}
      <div className="flex-1 flex flex-col justify-center text-center sm:text-left">
        <h2
          className="text-2xl font-extrabold uppercase tracking-wider"
          style={{ color: textColor }}
        >
          {data.heading}
        </h2>
        <div
          className="w-12 h-[3px] mt-2 mb-4 mx-auto sm:mx-0"
          style={{ backgroundColor: iconColor }}
        />
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#AAAAAA]">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
