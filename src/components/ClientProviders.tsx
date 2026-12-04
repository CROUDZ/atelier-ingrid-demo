'use client';

import { LazyMotion, domAnimation } from 'framer-motion';

// Pas de session ni de requêtes serveur dans la démonstration : seules les
// animations ont besoin d'un fournisseur.
export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
