import { cn } from '@/lib/utils';
import { siteName } from '@/lib/config';

/**
 * Logo de l'atelier : un bouton de couture cousu d'un fil pêche, posé sur un
 * badge rond piqué au point de surjet.
 *
 * Dessiné en SVG plutôt que posé en image : la boutique de démonstration
 * n'emprunte aucun visuel à la boutique réelle.
 */
export default function Logo({
  size = 56,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role="img"
      aria-label={`${siteName}, couture faite main`}
      className={cn(
        'rounded-full shadow-[0_2px_8px_-3px_rgb(51_36_27/0.35)]',
        className
      )}
    >
      {/* Badge */}
      <circle cx="32" cy="32" r="32" fill="#fbf7ef" />
      <circle
        cx="32"
        cy="32"
        r="31.3"
        fill="none"
        stroke="#33241b"
        strokeOpacity="0.18"
        strokeWidth="1.4"
      />

      {/* Piqûre, au point tiré */}
      <circle
        cx="32"
        cy="32"
        r="26.5"
        fill="none"
        stroke="#2c3f8f"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        strokeDasharray="3.2 3.8"
        strokeLinecap="round"
      />

      {/* Feuille et fleur, comme sur une étiquette cousue */}
      <ellipse
        cx="19"
        cy="21.5"
        rx="3"
        ry="6.2"
        fill="#7d9470"
        fillOpacity="0.9"
        transform="rotate(-38 19 21.5)"
      />
      <circle cx="45" cy="44" r="4.2" fill="#e59e78" fillOpacity="0.95" />
      <circle cx="45" cy="44" r="1.5" fill="#fbf7ef" />

      {/* Bouton à quatre trous */}
      <circle cx="32" cy="32" r="12.6" fill="#d8c19c" />
      <circle
        cx="32"
        cy="32"
        r="8.8"
        fill="none"
        stroke="#33241b"
        strokeOpacity="0.16"
        strokeWidth="1.3"
      />
      {[
        [28.6, 28.6],
        [35.4, 28.6],
        [28.6, 35.4],
        [35.4, 35.4],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="1.8"
          fill="#33241b"
          fillOpacity="0.4"
        />
      ))}

      {/* Le fil qui le coud */}
      <g stroke="#e59e78" strokeWidth="1.7" strokeLinecap="round">
        <path d="M28.6 28.6 L35.4 35.4" />
        <path d="M35.4 28.6 L28.6 35.4" />
      </g>
    </svg>
  );
}
