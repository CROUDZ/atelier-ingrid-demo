import type { Metadata } from 'next';
import Link from 'next/link';
import { DEMO_MESSAGE } from '@/components/demo/DemoNotice';
import { portfolio } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Écrire à l’atelier',
  description:
    'Le formulaire de demande sur mesure du site, et ce qu’il devient dans ' +
    'cette version de démonstration.',
};

const steps = [
  'La cliente décrit sa demande et joint une photo si besoin.',
  'La demande arrive dans l’administration et par e-mail à l’atelier.',
  'L’échange se poursuit dans une messagerie, demande par demande.',
  'Une fois d’accord, la pièce est cousue puis expédiée comme une commande.',
];

export default function ContactPage() {
  return (
    <div className="min-h-screen tex-patron py-16 sm:py-24 px-4">
      <div className="max-w-[76rem] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <h1 className="text-[clamp(2.6rem,6vw,4.8rem)] leading-[1] tracking-[-0.02em] text-fil">
            Écrire à l’atelier
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted max-w-[32rem]">
            Une question sur une création, une pièce sur mesure, une adaptation
            ou une réparation : sur le site livré à la cliente, tout part de ce
            formulaire.
          </p>
          <p className="mt-6 font-hand text-encre text-[30px] -rotate-1 origin-left">
            Réponse sous 48 h
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="stitched bg-[#fbf7ee] p-7 sm:p-10 shadow-[0_2px_3px_rgb(51_36_27/0.1),0_30px_50px_-28px_rgb(51_36_27/0.5)]">
            <p className="text-[clamp(1.4rem,3vw,1.9rem)] leading-tight text-fil">
              {DEMO_MESSAGE}
            </p>
            <p className="mt-5 leading-relaxed text-text-muted">
              Un formulaire doit déposer son message quelque part et prévenir
              l’atelier. Cette démonstration n’a ni base de données ni envoi
              d’e-mails : le formulaire a été retiré plutôt que de faire
              semblant de recevoir vos messages.
            </p>

            <div aria-hidden className="stitch-line my-8 text-fil/30" />

            <p className="text-sm font-medium uppercase tracking-[0.15em] text-text-light">
              Le parcours sur le vrai site
            </p>
            <ol className="mt-5 space-y-4">
              {steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="font-hand text-encre text-[28px] leading-none w-5 shrink-0">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed text-fil/85">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a href={`${portfolio.url}/#contact`} className="btn-primary">
                Me contacter
              </a>
              <Link
                href="/boutique"
                className="link-stitch font-medium text-fil"
              >
                Voir les créations
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
