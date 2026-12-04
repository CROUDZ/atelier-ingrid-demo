import type { Metadata } from 'next';
import DemoNotice from '@/components/demo/DemoNotice';

export const metadata: Metadata = { title: 'Paiement' };

export default function Page() {
  return (
    <DemoNotice
      title="Paiement"
      intro="Le paiement met en jeu une commande enregistrée et un prestataire de paiement : les deux sont absents de la démonstration."
      bullets={[
        'Paiement par carte, par PayPal ou en trois fois.',
        'Les coordonnées bancaires ne passent jamais par le serveur de la boutique.',
        'Nom, adresse et téléphone sont chiffrés en base avant d’être enregistrés.',
        'Choix d’un point relais et calcul de la livraison.',
      ]}
    />
  );
}
