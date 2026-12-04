import type { Metadata } from 'next';
import DemoNotice from '@/components/demo/DemoNotice';

export const metadata: Metadata = { title: 'Administration' };

export default function Page() {
  return (
    <DemoNotice
      title="Administration"
      intro="L’administration pilote toute la boutique. Sans base de données, il n’y a rien à piloter."
      bullets={[
        'Produits, photos, stocks, mises en avant et promotions.',
        'Commandes : suivi, préparation, étiquettes d’expédition et retours.',
        'Avis à valider, demandes sur mesure, codes promo et parrainage.',
        'E-mails aux clientes et statistiques de fréquentation.',
      ]}
    />
  );
}
