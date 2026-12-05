import type { Metadata } from 'next';
import Link from 'next/link';
import { portfolio, siteName } from '@/lib/config';
import { DEMO_MESSAGE } from '@/components/demo/DemoNotice';
import WovenLabel from '@/components/atelier/WovenLabel';

export const metadata: Metadata = {
  title: 'À propos de cette démonstration',
  description:
    'Ce que cette boutique de démonstration montre, et ce qui y est désactivé.',
};

const working = [
  'L’accueil, la boutique et les fiches de chaque création.',
  'Le filtre par catégorie et le panier, gardé dans votre navigateur.',
  'Les pages À propos, Contact et les mentions légales.',
  'L’administration en entier : tableau de bord, produits, commandes, retours, promotions, comptes, demandes, avis, e-mails et statistiques.',
  'La mise en page sur téléphone, tablette et ordinateur.',
];

const disabled = [
  'Créer un compte, se connecter, la double authentification.',
  'Passer commande et payer, par carte, PayPal ou en trois fois.',
  'L’espace client : commandes, retours, messagerie, parrainage.',
  'Enregistrer quoi que ce soit depuis l’administration : les écrans sont là, les boutons disent pourquoi ils ne font rien.',
];

export default function DemonstrationPage() {
  return (
    <div className="min-h-screen">
      <header className="tex-patron border-b border-encre/15">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16">
          <WovenLabel tone="encre">Démonstration</WovenLabel>
          <h1 className="mt-6 text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] tracking-[-0.025em] text-fil">
            Une vraie boutique,
            <br />
            des données inventées
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-text-muted">
            {siteName} est la copie publique d’une boutique en ligne que j’ai
            conçue et livrée à une cliente. Le nom, les créations, les prix et
            les avis affichés ici sont fictifs, et les photos viennent d’une
            banque d’images libres : aucune information réelle, ni sur la
            cliente, ni sur ses acheteuses, n’a été reprise.
          </p>
        </div>
      </header>

      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-14 sm:py-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <section>
          <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] text-fil">
            Ce que vous pouvez visiter
          </h2>
          <ul className="mt-6 space-y-3 text-fil/85 leading-relaxed">
            {working.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-sauge"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] text-fil">
            Ce qui est désactivé
          </h2>
          <ul className="mt-6 space-y-3 text-fil/85 leading-relaxed">
            {disabled.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-peche"
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-hand text-encre text-[26px] leading-tight">
            {DEMO_MESSAGE}
          </p>
        </section>
      </div>

      <section className="tex-lin border-y border-fil/10">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-14 sm:py-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] text-fil">
              Pourquoi tout n’est pas ouvert
            </h2>
            <p className="mt-5 max-w-[38rem] text-text-muted leading-relaxed">
              Les comptes, les commandes et l’administration vivent dans une
              base de données. Ouvrir celle d’une vraie boutique à tout le monde
              reviendrait à exposer ses clientes ; en monter une copie publique
              reviendrait à l’entretenir, la surveiller et la nettoyer en
              permanence. Cette démonstration s’en passe : son catalogue est
              écrit dans le code, elle ne reçoit rien, n’enregistre rien et ne
              garde aucune donnée personnelle.
            </p>
            <p className="mt-5 max-w-[38rem] text-text-muted leading-relaxed">
              L’administration fait exception : ses écrans sont ceux du site
              livré, remplis d’un instantané inventé et écrit dans le code. Vous
              pouvez la visiter entièrement, seule l’écriture est coupée. Pour
              voir le reste en fonctionnement, écrivez-moi : je le montre
              volontiers, captures ou démonstration en direct.
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end flex flex-col gap-5">
            <a href={`${portfolio.url}/#contact`} className="btn-primary">
              Me contacter
            </a>
            <a
              href={portfolio.projectUrl}
              className="link-stitch font-medium text-fil"
            >
              Lire l’étude de cas du projet
            </a>
            <a
              href={portfolio.url}
              className="link-stitch font-medium text-fil"
            >
              Voir le portfolio, {portfolio.label}
            </a>
            <Link href="/boutique" className="link-stitch font-medium text-fil">
              Entrer dans la boutique
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
