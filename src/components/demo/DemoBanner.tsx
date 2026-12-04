import Link from 'next/link';

/**
 * Bandeau permanent en haut du site : personne ne doit prendre cette boutique
 * pour une vraie, ni tenter d'y acheter quoi que ce soit.
 */
export default function DemoBanner() {
  return (
    <div className="bg-encre text-papier">
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[13px] leading-snug">
        <span>
          Démonstration&nbsp;: boutique fictive, aucun achat possible, aucune
          donnée enregistrée.
        </span>
        <Link
          href="/demonstration"
          className="underline underline-offset-2 decoration-dashed hover:text-peche"
        >
          En savoir plus
        </Link>
      </div>
    </div>
  );
}
