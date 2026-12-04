import Link from 'next/link';

/**
 * Encart posé en tête de chaque page légale : le texte qui suit est un modèle,
 * pas l'engagement d'un vrai commerçant.
 */
export default function LegalDemoNote() {
  return (
    <aside className="max-w-3xl mx-auto mb-12 border-[1.5px] border-dashed border-encre/50 bg-[#fbf7ee] px-6 py-5">
      <p className="font-hand text-encre text-[26px] leading-none mb-2">
        Page de démonstration
      </p>
      <p className="text-[15px] leading-relaxed text-text-muted">
        Cette boutique est une démonstration : elle ne vend rien, n’encaisse
        rien et n’a pas d’exploitant. Le texte ci-dessous reprend la structure
        de celui du site livré à la cliente, avec une identité fictive ; il n’a
        aucune valeur contractuelle.{' '}
        <Link href="/demonstration" className="link-stitch text-fil">
          En savoir plus
        </Link>
        .
      </p>
    </aside>
  );
}
