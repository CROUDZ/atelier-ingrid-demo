import type { Metadata } from 'next';
import DemoNotice from '@/components/demo/DemoNotice';

export const metadata: Metadata = { title: 'Connexion' };

export default function Page() {
  return (
    <DemoNotice
      title="Connexion"
      intro="Se connecter demande un compte, donc une base de données : la démonstration n’en a pas."
      bullets={[
        'Connexion par mot de passe ou avec un compte Google.',
        'Double authentification au choix de la cliente : application d’authentification ou code par e-mail.',
        'Mot de passe oublié, vérification de l’adresse e-mail, changement de mot de passe.',
        'Les droits sont vérifiés sur le serveur à chaque page et à chaque action.',
      ]}
    />
  );
}
