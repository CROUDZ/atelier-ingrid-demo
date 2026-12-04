import type { Metadata } from 'next';
import DemoNotice from '@/components/demo/DemoNotice';

export const metadata: Metadata = { title: 'Créer un compte' };

export default function Page() {
  return (
    <DemoNotice
      title="Créer un compte"
      intro="Créer un compte suppose d’enregistrer quelqu’un quelque part : la démonstration ne garde rien."
      bullets={[
        'Inscription avec vérification de l’adresse e-mail.',
        'Mot de passe exigeant : 12 caractères, majuscule, chiffre et caractère spécial.',
        'Code de parrainage accepté à l’inscription.',
        'Consentement séparé pour les e-mails d’actualité.',
      ]}
    />
  );
}
