import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';
import '../../styles/clients.css';

export default function Clients() {
  const { clients, settings, loading } = useSite();
  const general = settings?.general || {};
  const clientsSettings = settings?.clients || {};

  return (
    <div className="clients-page" style={{ backgroundColor: '#3a3a3c' }}>
      <div className="clients-top-gradient" />

      <div className="clients-shell">
        <div
          className="clients-watermark"
          style={{ left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}
        >
          {clientsSettings.watermark || 'CLIENTS'}
        </div>

        {clientsSettings.show_hero !== false && (
        <div className="clients-intro">
          <div className="clients-breadcrumb">
            <Link to="/">HOME</Link>
            <span>/</span>
            <span>{clientsSettings.breadcrumb_label || 'CLIENTS'}</span>
          </div>

          <div className="clients-heading">
            <span>{clientsSettings.heading_prefix || 'OUR'}</span>
            <span style={{ color: '#22C55E' }}>
              {clientsSettings.heading_highlight || 'CLIENTS'}
            </span>
          </div>
        </div>
        )}

        {clientsSettings.show_grid !== false && (loading ? (
          <div style={{ color: '#aaa', fontSize: '14px', padding: '40px 0' }}>
            Loading clients...
          </div>
        ) : clients.length === 0 ? (
          <div style={{ color: '#aaa', fontSize: '14px', padding: '40px 0' }}>
            No clients published yet. Add clients from the Admin Panel.
          </div>
        ) : (
          <div className="clients-grid">
            {clients.map((client, idx) => (
              <div key={client.id} className="client-logo-cell" title={client.name}>
                {client.logo_path ? (
                  <img
                    src={getMediaUrl(client.logo_path)}
                    alt={client.name}
                    className="client-logo-image"
                  />
                ) : (
                  <span className={`client-wordmark wordmark-style-${(idx % 5) + 1}`}>
                    {client.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        ))}

        {clientsSettings.show_footer !== false && (
        <div className="clients-caption">
          <span>
            {(general.company_name || 'AI Workspace Center').toUpperCase()} —{' '}
            {clientsSettings.portfolio_label || 'CLIENT PORTFOLIO'}
          </span>
          <span>{clientsSettings.trusted_label || 'TRUSTED PARTNERS'}</span>
        </div>
        )}
      </div>
    </div>
  );
}
