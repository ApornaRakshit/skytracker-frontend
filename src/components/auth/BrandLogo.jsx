
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

export default function BrandLogo({ centered = false }) {
  const { homepage } = useSite();

  const logoUrl = homepage?.header?.logo_url;

  if (logoUrl) {
    return (
      <Link
        to="/"
        title="Go to Home Page"
        className={`aw-brand-logo ${
          centered ? 'aw-brand-logo-centered' : ''
        }`}
      >
        <img
          src={getMediaUrl(logoUrl)}
          alt="AI Workspace Center"
          className="aw-brand-logo-image"
        />
      </Link>
    );
  }

  return (
    <Link
      to="/"
      title="Go to Home Page"
      className={`aw-brand-logo ${
        centered ? 'aw-brand-logo-centered' : ''
      }`}
    >
      <div className="aw-brand-symbol">
        A
      </div>

      <div className="aw-brand-text">

        <div className="aw-brand-title">
          <span>AI</span>Workspace
        </div>

        <div className="aw-brand-subtitle">
          CENTER
        </div>

      </div>
    </Link>
  );
}
