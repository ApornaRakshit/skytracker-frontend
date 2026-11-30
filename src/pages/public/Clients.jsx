import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';
import '../../styles/clients.css';

export default function Clients() {
  const { clients, loading } = useSite();

  return (
    <div className="clients-page" style={{ backgroundColor: '#3a3a3c' }}>
      <div className="clients-top-gradient" />

      <div className="clients-shell">
        <div
          className="clients-watermark"
          style={{ left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}
        >
          CLIENTS
        </div>

        <div className="clients-intro">
          <div className="clients-breadcrumb">
            <Link to="/">HOME</Link>
            <span>/</span>
            <span>CLIENTS</span>
          </div>

          <div className="clients-heading">
            <span>OUR</span>
            <span style={{ color: '#ED1725' }}>CLIENTS</span>
          </div>
        </div>

        {loading ? (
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
        )}

        <div className="clients-caption">
          <span>SKY TRACKER BD — CLIENT PORTFOLIO</span>
          <span>TRUSTED PARTNERS</span>
        </div>
      </div>
    </div>
  );
}
