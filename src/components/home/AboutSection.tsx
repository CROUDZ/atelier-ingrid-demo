import Link from 'next/link';
import { ThreadPoint } from '@/components/atelier/Thread';
import { Flower, Leaf } from '@/components/atelier/Illustrations';

/**
 * Carte dessinée à la main : la ville, la rivière, le canal et l'atelier.
 * Volontairement sans noms de lieux : l'atelier présenté ici est fictif.
 */
export function AtelierMap() {
  const ink = 'var(--color-encre)';
  return (
    <svg
      viewBox="0 0 460 400"
      className="w-full h-auto"
      role="img"
      aria-label="Carte dessinée à la main : l'atelier, à une demi-heure de la ville"
    >
      {/* Collines */}
      <g
        fill="none"
        stroke="var(--color-sauge)"
        strokeWidth={1.4}
        strokeLinecap="round"
        opacity={0.8}
      >
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${200 + i * 18} ${250 + i * 26} q30 -26 60 0 q30 -22 60 0 q24 -18 48 0`}
          />
        ))}
      </g>

      {/* La rivière */}
      <path
        d="M10 360 C70 320 60 260 100 220 C140 180 120 120 160 70 C180 44 170 20 190 0"
        fill="none"
        stroke={ink}
        strokeOpacity={0.35}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <text
        x="40"
        y="300"
        className="font-hand"
        fontSize="22"
        fill={ink}
        opacity={0.6}
        transform="rotate(-50 40 300)"
      >
        la rivière
      </text>

      {/* Le canal, vers le sud-est */}
      <path
        d="M150 150 C210 170 250 200 300 220 C350 240 390 270 450 300"
        fill="none"
        stroke={ink}
        strokeWidth={1.6}
        strokeDasharray="10 6"
      />
      <text
        x="360"
        y="244"
        className="font-hand"
        fontSize="22"
        fill={ink}
        transform="rotate(24 360 244)"
      >
        le canal
      </text>

      {/* La ville */}
      <circle cx="150" cy="150" r="9" fill={ink} />
      <text
        x="70"
        y="132"
        fontFamily="var(--font-serif)"
        fontSize="22"
        fill="var(--color-fil)"
      >
        la ville
      </text>

      {/* Trajet */}
      <path
        d="M158 158 C210 220 250 260 296 286"
        fill="none"
        stroke="var(--color-fil)"
        strokeWidth={1.4}
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      <text
        x="168"
        y="246"
        className="font-hand"
        fontSize="26"
        fill="var(--color-fil)"
        transform="rotate(32 168 246)"
      >
        30 min
      </text>

      {/* L'atelier : une fleur du logo */}
      <g transform="translate(286 272)">
        <Flower width={34} height={34} x={-3} y={-3} />
      </g>
      <g transform="translate(276 282) rotate(-30)">
        <Leaf width={10} height={18} />
      </g>
      <text
        x="324"
        y="300"
        fontFamily="var(--font-serif)"
        fontSize="22"
        fill="var(--color-fil)"
      >
        l’atelier
      </text>

      {/* Rose des vents */}
      <g
        transform="translate(410 60)"
        fill="none"
        stroke="var(--color-fil)"
        strokeWidth={1.2}
        opacity={0.7}
      >
        <circle r="18" strokeDasharray="2 3" />
        <path
          d="M0 -26 L4 0 L0 26 L-4 0 Z"
          fill="var(--color-fil)"
          fillOpacity={0.15}
        />
        <text
          textAnchor="middle"
          y="-32"
          fontSize="13"
          fill="var(--color-fil)"
          stroke="none"
        >
          N
        </text>
      </g>
    </svg>
  );
}

export default function AboutSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <ThreadPoint x={0.975} className="absolute top-8" />
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1 stitched p-4 sm:p-8 tex-patron">
          <AtelierMap />
        </div>

        <div className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2">
          <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] text-fil">
            Un défi devenu passion
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-text-muted max-w-[36rem]">
            <p>
              Ici, tout a commencé par un défi lancé en famille : ce qui ne
              devait durer qu’un hiver est devenu un atelier.
            </p>
            <p>
              Il tient dans une pièce de la maison, à la campagne, à une
              demi-heure de la ville. Le travail part d’un tissu, de ce qu’il
              pourrait devenir, puis le transforme petit à petit en une pièce
              unique.
            </p>
          </div>
          <p className="mt-6 font-hand text-encre text-[30px] leading-tight -rotate-1 origin-left">
            « Produire moins, mais mieux. »
          </p>
          <Link
            href="/a-propos"
            className="link-stitch mt-8 inline-block font-medium text-fil"
          >
            Lire l’histoire de l’atelier
          </Link>
        </div>
      </div>
      <ThreadPoint x={0.975} className="absolute bottom-8" />
    </section>
  );
}
