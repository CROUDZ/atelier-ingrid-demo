import Link from 'next/link';
import { portfolio } from '@/lib/config';
import { Pin } from '@/components/atelier/Illustrations';

/** La phrase affichée partout où le vrai site aurait besoin d'un serveur. */
export const DEMO_MESSAGE =
  'Non disponible dans la version de démo, me contacter en cas de question.';

type DemoNoticeProps = {
  /** Titre de la page, comme sur le vrai site (« Mon compte », « Paiement »…) */
  title: string;
  /** Ce que fait cette partie du site en vrai, en une phrase */
  intro: string;
  /** Le détail de ce qui existe sur le site de production */
  bullets?: string[];
};

/**
 * Page de remplacement pour tout ce qui demande une base de données :
 * comptes, commandes, paiement, administration.
 */
export default function DemoNotice({ title, intro, bullets }: DemoNoticeProps) {
  return (
    <div className="min-h-screen">
      <header className="tex-patron border-b border-encre/15">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16">
          <p className="font-hand text-encre text-[30px] leading-none -rotate-1">
            Version de démonstration
          </p>
          <h1 className="mt-3 text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] tracking-[-0.025em] text-fil">
            {title}
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-text-muted">
            {intro}
          </p>
        </div>
      </header>

      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <section
          className="stitched tex-kraft relative max-w-[46rem] px-7 sm:px-12 py-12 sm:py-14"
          style={{ '--stitch-inset': '10px' } as React.CSSProperties}
        >
          <Pin className="absolute left-8 -top-2 z-10 w-5 -rotate-12" />
          <Pin
            className="absolute right-10 -top-2 z-10 w-5 rotate-[16deg]"
            color="#7d9470"
          />

          <p className="text-[clamp(1.5rem,3.4vw,2.2rem)] leading-tight text-fil">
            {DEMO_MESSAGE}
          </p>

          {bullets && bullets.length > 0 && (
            <>
              <div aria-hidden className="stitch-line my-8 text-fil/40" />
              <p className="text-sm font-medium uppercase tracking-[0.15em] text-fil/60">
                Sur le site livré à la cliente
              </p>
              <ul className="mt-4 space-y-2.5 text-fil/85 leading-relaxed">
                {bullets.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-fil/50"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a href={`${portfolio.url}/#contact`} className="btn-primary">
              Me contacter
            </a>
            <Link href="/boutique" className="link-stitch font-medium text-fil">
              Retour à la boutique
            </Link>
          </div>
        </section>

        <p className="mt-10 max-w-[46rem] text-sm leading-relaxed text-text-muted">
          Cette démonstration tourne sans base de données : le catalogue est
          fixe et rien n’est enregistré.{' '}
          <Link href="/demonstration" className="link-stitch text-fil">
            Ce qui marche et ce qui ne marche pas
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
