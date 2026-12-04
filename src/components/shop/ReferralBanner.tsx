import Link from 'next/link';

/**
 * Bandeau parrainage. Sur le site livré, chaque cliente a un code personnel et
 * suit ses récompenses depuis son espace. Sans base de données, il ne reste
 * que l'explication du mécanisme.
 */
export default function ReferralBanner() {
  return (
    <section
      className="stitched tex-kraft relative mt-24 sm:mt-32 px-7 sm:px-14 py-12 sm:py-14 grid lg:grid-cols-12 gap-8 items-center"
      style={{ '--stitch-inset': '10px' } as React.CSSProperties}
    >
      {/* Trou d'étiquette */}
      <span
        aria-hidden
        className="absolute left-1/2 -top-3 h-6 w-6 -translate-x-1/2 rounded-full bg-papier ring-[6px] ring-kraft"
      />

      <div className="lg:col-span-7">
        <h2 className="text-[clamp(2rem,4vw,3.2rem)] text-fil leading-tight">
          Faites découvrir l’atelier à une amie
        </h2>
        <p className="mt-4 text-fil/75 text-lg leading-relaxed max-w-[34rem]">
          Chaque cliente reçoit un lien de parrainage : une récompense pour
          elle, une pour son amie, à l’inscription puis à la première commande.
          L’atelier règle les montants depuis son administration.
        </p>
      </div>

      <div className="lg:col-span-5 lg:justify-self-end">
        <p className="font-hand text-encre text-[26px] leading-tight max-w-[22rem]">
          Le parrainage demande un compte : il est désactivé dans cette
          démonstration.
        </p>
        <Link
          href="/demonstration"
          className="link-stitch mt-5 inline-block font-medium text-fil"
        >
          Ce qui marche dans cette démo
        </Link>
      </div>
    </section>
  );
}
