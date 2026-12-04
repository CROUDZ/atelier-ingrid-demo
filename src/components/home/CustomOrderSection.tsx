import Link from 'next/link';
import { siteName } from '@/lib/config';
import { ThreadPoint } from '@/components/atelier/Thread';
import { SewingButton } from '@/components/atelier/Illustrations';

const lines = [
  { label: 'Pour', value: 'vous, ou quelqu’un à qui l’offrir' },
  { label: 'Pièce', value: 'celle que vous imaginez' },
  { label: 'Tissu', value: 'à choisir ensemble' },
  { label: 'Taille', value: 'à vos mesures' },
  { label: 'Délai', value: 'environ 2 semaines' },
];

/** Bon de commande à souche, rempli au crayon */
function OrderSlip() {
  return (
    <div className="relative -rotate-[1.5deg]">
      <div className="relative flex bg-[#fbf7ee] shadow-[0_2px_3px_rgb(51_36_27/0.1),0_24px_40px_-20px_rgb(51_36_27/0.45)]">
        {/* Souche détachable */}
        <div className="hidden sm:flex w-24 shrink-0 flex-col items-center justify-between py-6 border-r-2 border-dotted border-fil/30 tex-kraft">
          <span className="[writing-mode:vertical-rl] rotate-180 font-display text-fil/70 text-lg">
            Bon de commande
          </span>
          <SewingButton className="w-8" color="#e59e78" />
        </div>

        <div className="flex-1 p-6 sm:p-9">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <p className="font-display text-2xl text-fil">{siteName}</p>
            <p className="text-sm text-text-light tabular-nums">n° à venir</p>
          </div>
          <dl className="space-y-4">
            {lines.map((l) => (
              <div
                key={l.label}
                className="grid grid-cols-[4.5rem_1fr] items-end gap-3"
              >
                <dt className="text-sm text-text-muted">{l.label}</dt>
                <dd className="font-hand text-encre text-[26px] leading-none pb-1 border-b border-dotted border-fil/35">
                  {l.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

export default function CustomOrderSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <ThreadPoint x={0.025} className="absolute top-8" />
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] text-fil">
            Une pièce qui n’existe pas encore ?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-text-muted max-w-[34rem]">
            Une couleur précise, une autre taille, un tissu qui vous ressemble :
            décrivez votre idée, photo à l’appui si vous voulez. L’atelier vous
            répond, et vous suivez l’échange depuis votre espace client.
          </p>
          <p className="mt-4 text-text-muted max-w-[34rem]">
            L’atelier peut aussi adapter ou réparer une pièce existante.
          </p>
          <Link href="/contact" className="btn-primary mt-9">
            Décrire ma pièce
          </Link>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <OrderSlip />
        </div>
      </div>
      <ThreadPoint x={0.025} className="absolute bottom-8" />
    </section>
  );
}
