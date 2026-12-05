import { useSite } from '../../context/SiteContext';
import { getMediaUrl } from '../../utils/mediaUrl';

function Skyline({ overrideSkyline }) {
  const { homepage } = useSite();
  const skyline = overrideSkyline || homepage?.skyline || {};

  if (skyline.visible === false) {
    return null;
  }

  const height = Number(skyline.height) || 160;
  const color = skyline.color || '#22C55E';
  const position = skyline.position || 'bottom';

  return (
    <div className={`skyline skyline--${position}`} style={{ height: `${height}px` }}>
      {skyline.image_url ? (
        <img
          src={getMediaUrl(skyline.image_url)}
          alt="Sky Tracker City Skyline"
          className="skyline-image"
          style={{ height: `${height}px` }}
        />
      ) : (
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="skyline-svg"
          style={{ height: `${height}px` }}
          aria-hidden="true"
        >
          <path
            fill={color}
            d="
              M0 135
              L40 135 L40 125
              L65 125 L65 118
              L90 118 L90 130
              L110 130 L110 105
              L130 105 L130 120
              L150 120 L150 95
              L180 95 L180 125
              L205 125 L205 105
              L240 105 L240 130
              L270 130 L270 80
              L300 80 L300 128
              L340 128 L340 110
              L370 110 L370 135
              L410 135 L410 75
              L445 75 L445 130
              L480 130 L480 100
              L510 100 L510 125
              L540 125 L540 55
              L575 55 L575 130
              L610 130 L610 95
              L645 95 L645 130
              L680 130 L680 80
              L715 80 L715 125
              L750 125 L750 45
              L785 45 L785 125
              L820 125 L820 95
              L850 95 L850 130
              L890 130 L890 75
              L925 75 L925 125
              L955 125 L955 90
              L990 90 L990 130
              L1025 130 L1025 65
              L1060 65 L1060 130
              L1100 130 L1100 85
              L1140 85 L1140 125
              L1180 125 L1180 65
              L1215 65 L1215 130
              L1250 130 L1250 100
              L1290 100 L1290 125
              L1320 125 L1320 85
              L1355 85 L1355 130
              L1390 130 L1390 95
              L1440 95
              L1440 180
              L0 180
              Z
            "
          />
        </svg>
      )}
    </div>
  );
}

export default Skyline;
