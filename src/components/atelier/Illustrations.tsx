// Illustrations de l'atelier, dessinées au trait en SVG.
// Elles héritent de `currentColor` : la couleur se règle avec text-*.

type SvgProps = React.SVGProps<SVGSVGElement>;

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/** Aiguille vue de profil, chas en haut */
export function Needle(props: SvgProps) {
  return (
    <svg viewBox="0 0 12 80" aria-hidden {...props}>
      <path
        d="M6 79 L4.2 12 Q4 3 6 1 Q8 3 7.8 12 Z"
        fill="#b9b6ae"
        stroke="#6f6a61"
        strokeWidth={0.8}
      />
      <ellipse
        cx="6"
        cy="9"
        rx="0.9"
        ry="3.2"
        fill="#f5efe3"
        stroke="#6f6a61"
        strokeWidth={0.6}
      />
    </svg>
  );
}

/** Épingle à tête ronde */
export function Pin({
  color = '#e59e78',
  ...props
}: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 24 44" aria-hidden {...props}>
      <path
        d="M12 14 L12.6 43"
        stroke="#8d877c"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <circle cx="12" cy="10" r="8" fill={color} />
      <circle cx="9" cy="7" r="2.4" fill="#fff" opacity={0.55} />
    </svg>
  );
}

/** Bouton de couture à quatre trous */
export function SewingButton({
  color = '#d8c19c',
  ...props
}: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden {...props}>
      <circle cx="16" cy="16" r="15" fill={color} />
      <circle
        cx="16"
        cy="16"
        r="11"
        fill="none"
        stroke="#000"
        strokeOpacity={0.12}
        strokeWidth={1.5}
      />
      {[
        [12.5, 12.5],
        [19.5, 12.5],
        [12.5, 19.5],
        [19.5, 19.5],
      ].map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="1.8"
          fill="#000"
          fillOpacity={0.35}
        />
      ))}
    </svg>
  );
}

/** Bobine de fil */
export function Spool(props: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <path d="M14 10h36M14 54h36" strokeWidth={4} />
        <path d="M18 12v40M46 12v40" />
        {[18, 23, 28, 33, 38, 43, 48].map((y) => (
          <path key={y} d={`M18 ${y}c9 2 19 -2 28 0`} opacity={0.75} />
        ))}
        <path d="M46 40c6 2 10 8 8 14" strokeDasharray="3 3" />
      </g>
    </svg>
  );
}

/** Rouleau de tissu */
export function FabricRoll(props: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <ellipse cx="16" cy="22" rx="8" ry="12" />
        <ellipse cx="16" cy="22" rx="3" ry="4.5" />
        <path d="M16 10h30a8 12 0 0 1 0 24H24" />
        <path d="M24 34v18l6-4 6 4 6-4 6 4 6-4V30" />
        <path d="M30 40h20M30 45h14" opacity={0.6} strokeDasharray="2 3" />
      </g>
    </svg>
  );
}

/** Ciseaux de tailleur */
export function Scissors(props: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <circle cx="14" cy="46" r="7" />
        <circle cx="28" cy="52" r="7" />
        <path d="M19 41 L54 10" />
        <path d="M33 47 L58 14" />
        <circle cx="30" cy="33" r="1.4" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Pied-de-biche et aiguille de machine */
export function PresserFoot(props: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <path d="M22 4v22M36 4v30" />
        <path d="M18 26h10v8H14l-4 4h18" />
        <path d="M36 34v4" />
        <path d="M4 46h56" />
        <path
          d="M8 46l4 6M16 46l4 6M24 46l4 6M32 46l4 6M40 46l4 6M48 46l4 6"
          opacity={0.55}
        />
        <path d="M6 58h52" strokeDasharray="5 4" />
      </g>
    </svg>
  );
}

/** Colis ficelé */
export function Parcel(props: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <path d="M8 22 32 12l24 10v26L32 58 8 48z" />
        <path d="M8 22l24 10 24-10M32 32v26" />
        <path d="M20 17l24 10v8" />
        <path
          d="M44 27c4-6 10-6 10-2s-6 4-10 2c-2 4-8 6-8 2s6-4 8-2"
          opacity={0.8}
        />
      </g>
    </svg>
  );
}

/** Petite fleur à cinq pétales, reprise du logo */
export function Flower({
  petal = '#e59e78',
  heart = '#f5efe3',
  ...props
}: SvgProps & { petal?: string; heart?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden {...props}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse
          key={r}
          cx="20"
          cy="10"
          rx="6"
          ry="9"
          fill={petal}
          transform={`rotate(${r} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="4.5" fill={heart} />
      <circle cx="20" cy="20" r="2" fill={petal} opacity={0.6} />
    </svg>
  );
}

/** Feuille, reprise du logo */
export function Leaf({
  color = '#7d9470',
  ...props
}: SvgProps & { color?: string }) {
  return (
    <svg viewBox="0 0 24 40" aria-hidden {...props}>
      <path d="M12 39C3 28 2 12 12 1c10 11 9 27 0 38z" fill={color} />
      <path d="M12 6v30" stroke="#f5efe3" strokeOpacity={0.5} strokeWidth={1} />
    </svg>
  );
}

/** Drapeau tricolore minuscule */
export function FrenchFlag(props: SvgProps) {
  return (
    <svg viewBox="0 0 15 10" aria-hidden {...props}>
      <rect width="5" height="10" fill="#002395" />
      <rect x="5" width="5" height="10" fill="#fff" />
      <rect x="10" width="5" height="10" fill="#ED2939" />
    </svg>
  );
}
