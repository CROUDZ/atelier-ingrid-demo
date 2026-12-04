import {
  FabricRoll,
  Scissors,
  PresserFoot,
  Parcel,
} from '@/components/atelier/Illustrations';
import { ThreadPoint } from '@/components/atelier/Thread';

const steps = [
  {
    Icon: FabricRoll,
    title: 'Le tissu',
    text: 'Chaque tissu est choisi pour sa qualité, sa douceur et son motif. La plupart sont certifiés Oeko‑Tex.',
    note: 'choisi un par un',
  },
  {
    Icon: Scissors,
    title: 'La coupe',
    text: 'Le patron est posé sur le tissu, épinglé, puis découpé à la main.',
    note: 'aux ciseaux',
  },
  {
    Icon: PresserFoot,
    title: 'La couture',
    text: 'Assemblage et finitions faits avec patience et minutie, en petites quantités.',
    note: 'point par point',
  },
  {
    Icon: Parcel,
    title: 'L’envoi',
    text: 'La pièce est emballée à l’atelier et expédiée partout en France.',
    note: '~2 semaines sur commande',
  },
];

/**
 * Le parcours d'une pièce, présenté comme un plan de fabrication imprimé
 * en tirage de plan clair : papier bleuté, tracés à l'encre bleue.
 */
export default function ProcessSection() {
  return (
    <section
      className="relative text-fil overflow-hidden"
      style={{
        backgroundColor: '#e9e9ec',
        backgroundImage:
          'linear-gradient(rgb(44 63 143 / .09) 1px, transparent 1px), linear-gradient(90deg, rgb(44 63 143 / .09) 1px, transparent 1px), linear-gradient(rgb(44 63 143 / .04) 1px, transparent 1px), linear-gradient(90deg, rgb(44 63 143 / .04) 1px, transparent 1px)',
        backgroundSize: '80px 80px, 80px 80px, 16px 16px, 16px 16px',
      }}
    >
      <ThreadPoint x={0.975} className="absolute top-0" />

      {/* Lisière cousue en haut et en bas */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-3 stitch-line text-encre/25"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-3 stitch-line text-encre/25"
      />

      <div className="max-w-[76rem] mx-auto px-5 sm:px-6 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-5 mb-12 sm:mb-16 lg:mb-20">
          <h2 className="lg:col-span-6 text-[clamp(2.2rem,4.6vw,3.8rem)] text-encre">
            De la bobine à vos mains
          </h2>
          <p className="lg:col-span-5 lg:col-start-8 self-end text-lg leading-relaxed text-text-muted">
            Pas d’usine ni d’entrepôt entre l’atelier et vous. Voici le chemin
            que suit chaque pièce, du rouleau de tissu jusqu’à votre boîte aux
            lettres.
          </p>
        </div>

        <ol className="relative grid lg:grid-cols-4 gap-x-8 gap-y-10 lg:gap-y-14">
          {/* Fil qui relie les étapes (horizontal sur desktop) */}
          <span
            aria-hidden
            className="hidden lg:block absolute left-[12%] right-[12%] top-[52px] stitch-line text-encre/40"
          />
          {steps.map(({ Icon, title, text, note }, i) => (
            <li
              key={title}
              className="relative grid grid-cols-[64px_1fr] sm:grid-cols-[80px_1fr] lg:block gap-x-5 sm:gap-x-7"
            >
              {/* Fil vers l'étape suivante (vertical sur mobile) */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="lg:hidden absolute left-[31px] sm:left-[39px] top-16 sm:top-20 -bottom-10 w-[1.5px] bg-[repeating-linear-gradient(180deg,rgb(44_63_143/0.4)_0_7px,transparent_7px_12px)]"
                />
              )}
              <div className="relative z-10 grid place-items-center rounded-full border-[1.5px] border-dashed border-encre/45 bg-[#e9e9ec] h-16 w-16 sm:h-20 sm:w-20 lg:h-[104px] lg:w-[104px] lg:mb-7">
                <Icon className="w-9 h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 text-encre" />
                <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 lg:h-8 lg:w-8 place-items-center rounded-full bg-peche text-fil text-xs lg:text-sm font-semibold">
                  {i + 1}
                </span>
              </div>
              <div className="pt-1 lg:pt-0">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-[1.6rem] lg:text-2xl lg:mb-3 text-fil">
                    {title}
                  </h3>
                  <p className="lg:hidden font-hand text-terracotta text-[24px] leading-none">
                    {note}
                  </p>
                </div>
                <p className="mt-1.5 lg:mt-0 leading-relaxed max-w-[38ch] lg:max-w-[30ch] text-text-muted">
                  {text}
                </p>
                <p className="hidden lg:block font-hand text-terracotta text-[26px] mt-3 -rotate-2 origin-left">
                  {note}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Cartouche, comme sur un plan technique */}
        <dl className="hidden lg:grid mt-16 ml-auto w-fit grid-cols-[auto_auto] border-[1.5px] border-encre/40 text-sm text-encre/80 [&>*]:px-4 [&>*]:py-1.5 [&>dt]:border-r [&>dt]:border-encre/25 [&>*:not(:nth-last-child(-n+2))]:border-b [&>*:not(:nth-last-child(-n+2))]:border-encre/25">
          <dt>Plan</dt>
          <dd className="font-hand text-[22px] leading-none self-center">
            parcours d’une pièce
          </dd>
          <dt>Atelier</dt>
          <dd className="font-hand text-[22px] leading-none self-center">
            une pièce de la maison
          </dd>
          <dt>Échelle</dt>
          <dd className="font-hand text-[22px] leading-none self-center">
            une pièce à la fois
          </dd>
        </dl>
      </div>

      <ThreadPoint x={0.025} className="absolute bottom-0" />
    </section>
  );
}
