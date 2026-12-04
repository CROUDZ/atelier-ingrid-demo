import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-linen flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-8xl text-tan mb-6 font-display">404</p>
        <h1 className="text-3xl text-charcoal mb-4 font-display">
          Cette page n'existe pas
        </h1>
        <p className="text-text-muted mb-8">
          Peut-être a-t-elle été déplacée ou n'a-t-elle jamais existé.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/boutique" className="btn-primary">
            Voir la boutique
          </Link>
          <Link href="/" className="btn-secondary">
            Accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
