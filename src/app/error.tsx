'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { HiOutlineScissors } from 'react-icons/hi';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-linen flex items-center justify-center px-4">
      <div className="text-center">
        <HiOutlineScissors className="w-16 h-16 mx-auto mb-6 text-charcoal opacity-20" />
        <h1 className="text-4xl text-charcoal mb-4 font-display">
          Quelque chose s'est dénoué…
        </h1>
        <p className="text-text-muted mb-8">
          Une erreur est survenue. Essayez de recharger la page.
        </p>
        <div className="flex gap-4 justify-center">
          <button onClick={reset} className="btn-primary">
            Réessayer
          </button>
          <Link href="/" className="btn-secondary">
            Accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
