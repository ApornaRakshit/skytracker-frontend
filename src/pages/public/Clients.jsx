import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';
import '../../styles/clients.css';

export default function Clients() {
  const { clients, settings, loading } = useSite();
  const general = settings?.general || {};
  const theme = settings?.theme || {};
  const clientsSettings = settings?.clients || {};

  const pageBg = clientsSettings.page_bg_color || theme.clients_bg || '#3a3a3c';
  const accentColor = clientsSettings.accent_color || '#22C55E';

  const numOr = (val, fallback) =>
    val === undefined || val === null || val === '' || Number.isNaN(Number(val)) ? fallback : Number(val);

  // Card border sides
  const cardBorderMode = clientsSettings.card_border_mode || 'right_bottom';
  const cardBorderW = `${Math.max(0, numOr(clientsSettings.card_border_width, 1))}px`;
  const isCardAll = cardBorderMode === 'all';
  const isCardRightBottom = cardBorderMode === 'right_bottom';
  const isCardNone = cardBorderMode === 'none';

  const cellTop = isCardNone || isCardAll || isCardRightBottom ? '0px' : (clientsSettings.card_border_top ? cardBorderW : '0px');
  const cellRight = isCardNone ? '0px' : (isCardAll || isCardRightBottom || clientsSettings.card_border_right !== false ? cardBorderW : '0px');
  const cellBottom = isCardNone ? '0px' : (isCardAll || isCardRightBottom || clientsSettings.card_border_bottom !== false ? cardBorderW : '0px');
  const cellLeft = isCardNone || isCardAll || isCardRightBottom ? '0px' : (clientsSettings.card_border_left ? cardBorderW : '0px');

  // Hover border style & sides
  const hoverBorderStyle = clientsSettings.hover_border_style || 'solid';
  const hoverBorderMode = clientsSettings.hover_border_mode || 'right_bottom';
  const hoverBorderW = hoverBorderStyle === 'none' ? '0px' : `${Math.max(0, numOr(clientsSettings.hover_border_width, 2))}px`;

  const hoverTop =
    hoverBorderStyle === 'none'
      ? '0px'
      : hoverBorderMode === 'all' || (hoverBorderMode === 'custom' && clientsSettings.hover_border_top)
      ? hoverBorderW
      : '0px';
  const hoverRight =
    hoverBorderStyle === 'none'
      ? '0px'
      : hoverBorderMode === 'all' || hoverBorderMode === 'right_bottom' || (hoverBorderMode === 'custom' && clientsSettings.hover_border_right !== false)
      ? hoverBorderW
      : '0px';
  const hoverBottom =
    hoverBorderStyle === 'none'
      ? '0px'
      : hoverBorderMode === 'all' || hoverBorderMode === 'right_bottom' || (hoverBorderMode === 'custom' && clientsSettings.hover_border_bottom !== false)
      ? hoverBorderW
      : '0px';
  const hoverLeft =
    hoverBorderStyle === 'none'
      ? '0px'
      : hoverBorderMode === 'all' || (hoverBorderMode === 'custom' && clientsSettings.hover_border_left)
      ? hoverBorderW
      : '0px';

  const hoverSolid = clientsSettings.card_hover_border_color || accentColor;
  const gradStart = clientsSettings.hover_gradient_start || '#22C55E';
  const gradEnd = clientsSettings.hover_gradient_end || '#00D9FF';
  const gradAngle = Number(clientsSettings.hover_gradient_angle ?? 135);
  const hoverBorderBg =
    hoverBorderStyle === 'gradient'
      ? `linear-gradient(${gradAngle}deg, ${gradStart}, ${gradEnd})`
      : hoverSolid;

  const pageStyle = {
    backgroundColor: pageBg,
    '--clients-accent': accentColor,
    '--clients-card-bg': clientsSettings.card_bg_color || '#171717',
    '--clients-card-border': clientsSettings.card_border_color || '#363636',
    '--clients-grid-top': isCardAll ? cardBorderW : '0px',
    '--clients-grid-left': isCardAll ? cardBorderW : '0px',
    '--clients-cell-top': cellTop,
    '--clients-cell-right': cellRight,
    '--clients-cell-bottom': cellBottom,
    '--clients-cell-left': cellLeft,
    '--clients-card-hover-bg': clientsSettings.card_hover_bg_color || '#202020',
    '--clients-hover-border-bg': hoverBorderBg,
    '--clients-hover-top': hoverTop,
    '--clients-hover-right': hoverRight,
    '--clients-hover-bottom': hoverBottom,
    '--clients-hover-left': hoverLeft,
    '--clients-cols': Number(clientsSettings.grid_columns) || 7,
    '--clients-card-min-h': `${Number(clientsSettings.card_min_height) || 135}px`,
    '--clients-logo-max-h': `${Number(clientsSettings.logo_max_height) || 58}px`
  };

  return (
    <div className="clients-page" style={pageStyle}>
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
            <span style={{ color: accentColor }}>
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
