import type { Metadata } from 'next';
import DemoNotice from '@/components/demo/DemoNotice';

export const metadata: Metadata = { title: 'Mon compte' };

export default function Page() {
  return (
    <DemoNotice
      title="Mon compte"
      intro="L’espace client affiche des données propres à chaque cliente : commandes, retours, messages."
      bullets={[
        'Suivi des commandes et de leur fabrication, étape par étape.',
        'Demandes de retour et suivi du remboursement.',
        'Messagerie avec l’atelier pour les pièces sur mesure.',
        'Cartes enregistrées, parrainage, préférences et sécurité du compte.',
      ]}
    />
  );
}
