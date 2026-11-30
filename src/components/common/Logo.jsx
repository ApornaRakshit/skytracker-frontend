import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

function Logo({ overrideHeader }) {
  const { homepage } = useSite();
  const header = overrideHeader || homepage?.header || {};

  const width = Number(header.logo_width) || 180;
  const height = Number(header.logo_height) || 60;

  return (
    <Link to="/" className="brand-logo" aria-label={header.company_name || 'Sky Tracker'}>
      {header.logo_url ? (
        <img
          src={getMediaUrl(header.logo_url)}
          alt={header.company_name || 'Sky Tracker'}
          style={{
            width: `${width}px`,
            height: `${height}px`,
            maxWidth: '100%',
            objectFit: 'contain',
            display: 'block'
          }}
        />
      ) : (
        <div className="brand-fallback">
          <div className="brand-symbol">ST</div>
          <div className="brand-content">
            <span className="brand-name">{header.company_name || 'SKY TRACKER'}</span>
            {header.tagline && <span className="brand-tagline">{header.tagline}</span>}
          </div>
        </div>
      )}
    </Link>
  );
}

export default Logo;
