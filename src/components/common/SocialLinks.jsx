import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { useSite } from '../../context/SiteContext';

const ICON_MAP = {
  facebook: { icon: FaFacebookF, label: 'Facebook' },
  instagram: { icon: FaInstagram, label: 'Instagram' },
  youtube: { icon: FaYoutube, label: 'YouTube' },
  whatsapp: { icon: FaWhatsapp, label: 'WhatsApp' }
};

function SocialLinks({ overrideSocial }) {
  const { homepage } = useSite();
  const social = overrideSocial || homepage?.social || {};

  if (social.visible === false) {
    return null;
  }

  const order = Array.isArray(social.order) && social.order.length > 0
    ? social.order
    : ['facebook', 'instagram', 'youtube', 'whatsapp'];

  const iconSize = Number(social.icon_size) || 18;

  const activeItems = order
    .filter((key) => ICON_MAP[key] && social[key])
    .map((key) => ({
      key,
      ...ICON_MAP[key],
      url: social[key]
    }));

  const list =
    activeItems.length > 0
      ? activeItems
      : order
          .filter((key) => ICON_MAP[key])
          .slice(0, 3)
          .map((key) => ({ key, ...ICON_MAP[key], url: '#' }));

  return (
    <div className="social-links" aria-label="Social Media Links">
      {list.map((item) => {
        const Icon = item.icon;
        const isPlaceholder = item.url === '#';
        return (
          <a
            key={item.key}
            href={item.url}
            target={isPlaceholder ? undefined : '_blank'}
            rel={isPlaceholder ? undefined : 'noreferrer'}
            onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
            aria-label={item.label}
            title={item.label}
            className="social-icon-link"
            style={{ fontSize: `${iconSize}px` }}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}

export default SocialLinks;
