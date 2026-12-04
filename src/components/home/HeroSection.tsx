import Link from 'next/link';
import WovenLabel from '@/components/atelier/WovenLabel';
import {
  FrenchFlag,
  Pin,
  Scissors,
  Flower,
  Leaf,
} from '@/components/atelier/Illustrations';
import { ThreadPoint } from '@/components/atelier/Thread';

/** Pièce de patron « pochette », tracée au chargement */
function PatternPiece() {
  const ink = 'var(--color-encre)';
  const d = (s: number) => ({ '--d': `${s}s` }) as React.CSSProperties;

  return (
    <svg
      viewBox="0 0 520 600"
      className="w-full h-auto"
      role="img"
      aria-label="Patron de pochette annoté"
    >
      {/* Feuille de papier de soie */}
      <g transform="rotate(-3 260 300)">
        <path
          d="M52 160 L104 58 L416 58 L468 160 L468 508 Q468 532 444 532 L76 532 Q52 532 52 508 Z"
          fill="#fbf7ee"
          opacity={0.92}
          style={{ filter: 'drop-shadow(0 18px 24px rgb(51 36 27 / .16))' }}
        />

        {/* Ligne de coupe */}
        <path
          className="trace"
          pathLength={1}
          d="M52 160 L104 58 L416 58 L468 160 L468 508 Q468 532 444 532 L76 532 Q52 532 52 508 Z"
          fill="none"
          stroke={ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        <g className="appear" style={d(1.3)}>
          {/* Marge de couture */}
          <path
            d="M70 164 L116 74 L404 74 L450 164 L450 500 Q450 514 436 514 L84 514 Q70 514 70 500 Z"
            fill="none"
            stroke={ink}
            strokeOpacity={0.55}
            strokeWidth={1.2}
            strokeDasharray="7 5"
          />
          {/* Pliure du rabat */}
          <path
            d="M52 160 H468"
            stroke={ink}
            strokeWidth={1.2}
            strokeDasharray="14 4 2 4"
          />
          {/* Crans */}
          <path
            d="M52 320 l14 -7 v14 Z M468 320 l-14 -7 v14 Z M260 532 l-7 -14 h14 Z"
            fill={ink}
          />
          {/* Repère bouton pression */}
          <circle
            cx="260"
            cy="118"
            r="10"
            fill="none"
            stroke={ink}
            strokeWidth={1.2}
          />
          <path
            d="M248 118 H272 M260 106 V130"
            stroke={ink}
            strokeWidth={1.2}
          />
          {/* Droit fil */}
          <path
            d="M260 210 V440 M252 222 L260 208 L268 222 M252 428 L260 442 L268 428"
            fill="none"
            stroke={ink}
            strokeWidth={1.4}
          />
        </g>

        <g className="appear" style={d(1.6)} fill={ink}>
          <text
            textAnchor="middle"
            x="290"
            y="330"
            className="font-hand"
            fontSize="30"
            transform="rotate(-90 290 330)"
          >
            droit fil
          </text>
          <text
            x="120"
            y="250"
            fontFamily="var(--font-serif)"
            fontSize="30"
            fill="var(--color-fil)"
          >
            Pochette
          </text>
          <text
            x="120"
            y="282"
            className="font-hand"
            fontSize="28"
            fill="var(--color-fil)"
            opacity={0.75}
          >
            devant et dos
          </text>
          <text x="120" y="470" className="font-hand" fontSize="28">
            couper 2× dans le lin
          </text>
          <text
            x="330"
            y="150"
            className="font-hand"
            fontSize="24"
            opacity={0.8}
          >
            pliure du rabat
          </text>
        </g>

        {/* Petite broderie au coin */}
        <g className="appear" style={d(2)}>
          <g transform="translate(360 420)">
            <Leaf x={-4} y={10} width={12} height={20} />
            <Flower x={2} y={0} width={30} height={30} />
            <Flower
              x={30}
              y={26}
              width={22}
              height={22}
              petal="#7d9470"
              heart="#f5efe3"
            />
          </g>
        </g>
      </g>

      {/* Épingles qui tiennent le patron */}
      <g className="appear" style={d(1.9)}>
        <g transform="rotate(-28 89 170)">
          <Pin x={78} y={150} width={22} height={40} />
        </g>
        <g transform="rotate(24 441 500)">
          <Pin x={430} y={480} width={22} height={40} color="#7d9470" />
        </g>
      </g>

      {/* Note au crayon, hors du patron */}
      <g className="appear" style={d(2.2)} fill="none" stroke={ink}>
        <path d="M474 238 C500 250 506 278 486 296" strokeWidth={1.3} />
        <path d="M486 296 l2 -10 M486 296 l-9 -3" strokeWidth={1.3} />
        <text
          textAnchor="end"
          x="512"
          y="226"
          className="font-hand"
          fontSize="24"
          fill={ink}
          stroke="none"
        >
          marge 1 cm
        </text>
      </g>
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden tex-patron border-b border-encre/15">
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        <div className="lg:col-span-6 relative">
          <WovenLabel className="appear mb-8" tone="papier">
            Fait main en France
            <FrenchFlag className="w-4 h-3 rounded-[1px]" />
          </WovenLabel>

          <h1
            className="appear text-fil text-[clamp(2.7rem,6.4vw,5.6rem)] leading-[0.98] tracking-[-0.025em] [&>span]:block [&>span]:whitespace-nowrap"
            style={{ '--d': '0.15s' } as React.CSSProperties}
          >
            <span>Cousu main,</span>
            <span>une pièce</span>
            <span>à la fois.</span>
          </h1>

          <p
            className="appear mt-8 max-w-[34rem] text-lg leading-relaxed text-text-muted"
            style={{ '--d': '0.35s' } as React.CSSProperties}
          >
            Sacs, pochettes, coussins et accessoires imaginés puis cousus à la
            main, dans un petit atelier de campagne. Les tissus sont choisis un
            par un, la plupart certifiés Oeko-Tex.
          </p>

          <div
            className="appear mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
            style={{ '--d': '0.5s' } as React.CSSProperties}
          >
            <Link href="/boutique" className="btn-primary">
              Voir les créations
            </Link>
            <Link href="/contact" className="link-stitch text-fil font-medium">
              Demander une pièce sur mesure
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative max-w-[560px] w-full mx-auto">
          <PatternPiece />
          <Scissors
            className="appear absolute -left-6 bottom-2 w-24 sm:w-32 text-fil/70 -rotate-12 hidden sm:block"
            style={{ '--d': '2.1s' } as React.CSSProperties}
          />
        </div>
      </div>

      {/* Départ du fil */}
      <ThreadPoint x={0.5} className="absolute bottom-6" />
    </section>
  );
}
