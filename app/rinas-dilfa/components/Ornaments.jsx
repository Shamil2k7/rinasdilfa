import styles from './Ornaments.module.css';

/**
 * Filigree oval medallion with stacked R / D monogram matching the printed card.
 */
export function RdMonogram({
  tone = 'gold',
  size = 'md',
  floating = false,
  className = '',
}) {
  const strokeColor = tone === 'gold' ? '#C5A16B' : '#9E6E3B';
  const secondaryStroke =
    tone === 'gold' ? 'rgba(197, 161, 107, 0.55)' : 'rgba(167, 122, 67, 0.55)';
  const letterColor = tone === 'gold' ? '#C5A16B' : '#8A5A2B';

  const sizeClass =
    size === 'lg'
      ? styles.sizeLg
      : size === 'sm'
        ? styles.sizeSm
        : styles.sizeMd;

  // Generate 16 symmetrical filigree petal/scroll motifs around the oval perimeter
  const scrollAngles = Array.from({ length: 16 }, (_, idx) => (idx * 360) / 16);

  return (
    <div
      className={`${styles.monogramWrap} ${sizeClass} ${
        floating ? styles.monogramFloat : ''
      } ${className}`}
      aria-label="RD Monogram"
    >
      <svg
        viewBox="0 0 220 290"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.monogramSvg}
        role="img"
        aria-hidden="true"
      >
        {/* Outer delicate dashed halo */}
        <ellipse
          cx="110"
          cy="145"
          rx="86"
          ry="118"
          stroke={secondaryStroke}
          strokeWidth="0.9"
          strokeDasharray="2 4"
        />

        {/* Repeating filigree acanthus scrolls around the oval */}
        {scrollAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 110 + 76 * Math.sin(rad);
          const y = 145 - 108 * Math.cos(rad);
          return (
            <g
              key={deg}
              transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${deg})`}
            >
              <path
                d="M0 -13 C5 -12, 9 -7, 6 -2 C4 2, -2 1, -2 -3 C-2 -6, 2 -7, 4 -5"
                stroke={strokeColor}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <path
                d="M0 -13 C-5 -12, -9 -7, -6 -2 C-4 2, 2 1, 2 -3 C2 -6, -2 -7, -4 -5"
                stroke={strokeColor}
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <circle cx="0" cy="-16" r="1.4" fill={strokeColor} />
            </g>
          );
        })}

        {/* Top & bottom diamond fleuron finials */}
        <g transform="translate(110, 17)">
          <path
            d="M0 -11 L5 -3 L0 4 L-5 -3 Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M-12 3 C-8 -2, -4 -2, 0 3 C4 -2, 8 -2, 12 3"
            stroke={strokeColor}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
        <g transform="translate(110, 273) rotate(180)">
          <path
            d="M0 -11 L5 -3 L0 4 L-5 -3 Z"
            stroke={strokeColor}
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M-12 3 C-8 -2, -4 -2, 0 3 C4 -2, 8 -2, 12 3"
            stroke={strokeColor}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>

        {/* Inner smooth oval medallion frame */}
        <ellipse
          cx="110"
          cy="145"
          rx="62"
          ry="92"
          stroke={strokeColor}
          strokeWidth="1.4"
        />
        <ellipse
          cx="110"
          cy="145"
          rx="57"
          ry="87"
          stroke={secondaryStroke}
          strokeWidth="0.75"
        />

        {/* Stacked R over D */}
        <text
          x="110"
          y="133"
          textAnchor="middle"
          fill={letterColor}
          fontFamily="var(--font-cormorant), Georgia, serif"
          fontSize="66"
          fontWeight="500"
          letterSpacing="2"
        >
          R
        </text>
        <text
          x="110"
          y="196"
          textAnchor="middle"
          fill={letterColor}
          fontFamily="var(--font-cormorant), Georgia, serif"
          fontSize="66"
          fontWeight="500"
          letterSpacing="2"
        >
          D
        </text>
      </svg>
    </div>
  );
}

/**
 * Symmetrical Islamic floral & gold hairline divider.
 */
export function FloralDivider({ tone = 'antique', className = '' }) {
  const color = tone === 'gold' ? '#C5A16B' : '#A77A43';
  const soft =
    tone === 'gold' ? 'rgba(197, 161, 107, 0.45)' : 'rgba(167, 122, 67, 0.45)';

  return (
    <div className={`${styles.dividerWrap} ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 360 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.dividerSvg}
      >
        <line x1="12" y1="16" x2="142" y2="16" stroke={soft} strokeWidth="1" />
        <line x1="218" y1="16" x2="348" y2="16" stroke={soft} strokeWidth="1" />
        <circle cx="12" cy="16" r="2" fill={color} />
        <circle cx="348" cy="16" r="2" fill={color} />

        {/* Left & right scroll curls */}
        <path
          d="M142 16 C148 9, 155 9, 159 16 C155 23, 148 23, 142 16 Z"
          stroke={color}
          strokeWidth="1.1"
        />
        <path
          d="M218 16 C212 9, 205 9, 201 16 C205 23, 212 23, 218 16 Z"
          stroke={color}
          strokeWidth="1.1"
        />

        {/* Central 8-point Islamic star rosette */}
        <g transform="translate(180, 16)">
          <rect
            x="-7"
            y="-7"
            width="14"
            height="14"
            stroke={color}
            strokeWidth="1.15"
            transform="rotate(45)"
          />
          <rect
            x="-7"
            y="-7"
            width="14"
            height="14"
            stroke={color}
            strokeWidth="1.15"
          />
          <circle cx="0" cy="0" r="2.2" fill={color} />
        </g>
      </svg>
    </div>
  );
}

/**
 * Corner arabesque flourish for framing cards.
 */
export function CornerFlourish({
  position = 'tl',
  tone = 'antique',
  className = '',
}) {
  const color = tone === 'gold' ? '#C5A16B' : '#A77A43';
  const rotation =
    position === 'tr'
      ? 'scale(-1, 1)'
      : position === 'bl'
        ? 'scale(1, -1)'
        : position === 'br'
          ? 'scale(-1, -1)'
          : 'scale(1, 1)';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${styles.cornerSvg} ${className}`}
      style={{ transform: rotation }}
      aria-hidden="true"
    >
      <path
        d="M6 54 L6 14 C6 9.5 9.5 6 14 6 L54 6"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M12 44 L12 18 C12 14.5 14.5 12 18 12 L44 12"
        stroke={color}
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      <path
        d="M12 12 C18 12, 22 18, 17 22 C14 24, 10 20, 12 12 Z"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M12 12 C12 18, 18 22, 22 17 C24 14, 20 10, 12 12 Z"
        stroke={color}
        strokeWidth="1"
      />
      <circle cx="24" cy="24" r="1.5" fill={color} />
    </svg>
  );
}
