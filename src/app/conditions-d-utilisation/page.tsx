import type { Metadata } from 'next';
import Link from 'next/link';

import LegalDemoNote from '@/components/demo/LegalDemoNote';
import { legal, siteName } from '@/lib/config';

const Name = siteName;

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description:
    "Conditions générales d'utilisation (CGU) du site et des services de " +
    Name +
    '.',
};

export default function ConditionsUtilisationPage() {
  return (
    <div className="min-h-screen bg-linen py-16 sm:py-24 px-4">
      {/* En-tête */}
      <div className="max-w-3xl mx-auto mb-12 pb-8 border-b border-border">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-text-light mb-2">
          Informations légales
        </p>
        <h1 className="text-4xl sm:text-5xl text-charcoal mb-3 font-display">
          Conditions d'utilisation
        </h1>
        <p className="text-sm text-text-muted">
          Dernière mise à jour : 4 août 2026
        </p>
      </div>

      <LegalDemoNote />

      {/* Contenu */}
      <div className="max-w-3xl mx-auto space-y-10 text-[15px] text-text-muted leading-relaxed">
        <section>
          <p className="text-[15px] leading-relaxed bg-cream rounded-xl p-5 border border-border text-charcoal/70">
            Les présentes Conditions Générales d'Utilisation (ci-après « CGU »)
            ont pour objet de définir les modalités et conditions dans
            lesquelles les utilisateurs accèdent et utilisent le site{' '}
            <strong className="text-charcoal font-medium">{Name}</strong>. En
            naviguant sur ce site ou en utilisant nos services (notamment la
            création de compte et l'authentification), vous acceptez pleinement
            et sans réserve les présentes conditions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            1. Objet et accès au site
          </h2>
          <p className="mb-3">
            Le site{' '}
            <strong className="text-charcoal font-medium">{Name}</strong> permet
            de consulter des présentations de créations artisanales, d'accéder à
            un espace client personnel et de passer des commandes en ligne.
          </p>
          <p>
            L'accès au site est gratuit pour tout utilisateur disposant d'un
            accès à Internet. Tous les coûts afférents à l'accès au service
            (matériel informatique, logiciels, connexion Internet) sont
            exclusivement à la charge de l'utilisateur.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            2. Inscription et authentification (dont Google OAuth)
          </h2>
          <p className="mb-3">
            Pour accéder à certaines fonctionnalités (suivi de commande, espace
            client, historique d'achats), l'utilisateur peut créer un compte
            personnel. La création de compte s'effectue soit par formulaire
            classique (adresse email et mot de passe), soit par l'intermédiaire
            d'un service d'authentification tiers tel que{' '}
            <strong className="text-charcoal font-medium">Google OAuth</strong>.
          </p>

          <div className="bg-cream rounded-xl p-5 space-y-3 text-sm border border-border my-4">
            <h3 className="text-base font-medium text-charcoal">
              Utilisation des données Google OAuth
            </h3>
            <p>
              Lorsque vous choisissez de vous connecter avec votre compte Google
              :
            </p>
            <ul className="list-disc pl-5 space-y-1 text-charcoal/80">
              <li>
                Nous collectons uniquement vos informations de profil publiques
                de base : votre prénom, votre nom, votre adresse e-mail et votre
                photo de profil.
              </li>
              <li>
                Ces données sont strictement utilisées pour créer et sécuriser
                votre compte utilisateur sur{' '}
                <strong className="text-charcoal font-medium">{Name}</strong>.
              </li>
              <li>
                Nous ne demandons aucun accès à vos contacts, vos emails Gmail
                ou à d'autres données privées de votre compte Google.
              </li>
              <li>
                Aucune donnée issue de Google OAuth n'est vendue, cédée ou
                réutilisée à des fins publicitaires ou d'analyse commerciale
                tierce.
              </li>
            </ul>
          </div>

          <p>
            L'utilisateur s'engage à fournir des informations exactes et à jour
            lors de son inscription, et à maintenir la confidentialité de ses
            identifiants de connexion.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            3. Propriété intellectuelle
          </h2>
          <p className="mb-3">
            L'ensemble des éléments constituant le site (textes, visuels,
            photographies des créations, logos, charte graphique, éléments
            interactifs) est protégé par les lois relatives à la propriété
            intellectuelle et le droit d'auteur.
          </p>
          <p>
            Toute reproduction, représentation, modification ou adaptation
            totale ou partielle de ces éléments sans l'autorisation préalable et
            écrite de{' '}
            <strong className="text-charcoal font-medium">{Name}</strong> est
            strictement interdite et peut constituer une contrefaçon sanctionnée
            par le Code de la propriété intellectuelle.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            4. Engagements et obligations de l'utilisateur
          </h2>
          <p className="mb-3">
            L'utilisateur s'engage à utiliser le site et ses services de manière
            loyale et conforme aux lois et règlements en vigueur. Sont notamment
            proscrits :
          </p>
          <ul className="space-y-2 list-none pl-0">
            {[
              "Toute tentative d'accès non autorisé aux systèmes d'information ou aux comptes tiers.",
              "L'utilisation d'outils automatisés (robots, scrapers) sans autorisation préalable.",
              "La diffusion de contenus malveillants, d'usurpation d'identité ou de propos injurieux.",
              'Toute action susceptible de perturber le bon fonctionnement de la plateforme.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <span className="w-1.5 h-1.5 bg-terracotta/50 rounded-full mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            5. Protection des données personnelles
          </h2>
          <p>
            La collecte et le traitement de vos données personnelles (y compris
            les données récoltées via Google OAuth) sont régis par notre{' '}
            <Link
              href="/politique-de-confidentialite"
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors font-medium"
            >
              Politique de confidentialité
            </Link>
            , élaborée en conformité avec le Règlement Général sur la Protection
            des Données (RGPD) et la CNIL.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            6. Responsabilité et disponibilité
          </h2>
          <p className="mb-3">
            <strong className="text-charcoal font-medium">{Name}</strong>{' '}
            s'efforce d'assurer la disponibilité et le bon fonctionnement du
            site 24h/24 et 7j/7. Cependant, nous ne pouvons garantir une
            disponibilité ininterrompue et nous déclinons toute responsabilité
            en cas d'interruption temporaire pour des raisons de maintenance, de
            mise à jour ou de dysfonctionnement du réseau Internet.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            7. Modification des conditions
          </h2>
          <p>
            Nous nous réservons le droit de modifier les présentes Conditions
            d'Utilisation à tout moment afin de les adapter aux évolutions
            légales ou techniques. Les utilisateurs sont invités à consulter
            régulièrement cette page.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            8. Droit applicable
          </h2>
          <p>
            Les présentes CGU sont régies par le droit français. En cas de
            contestation ou de litige relatifs à leur interprétation ou
            exécution, les tribunaux français seront seuls compétents.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            9. Contact
          </h2>
          <p>
            Pour toute question concernant les présentes conditions
            d'utilisation, vous pouvez nous contacter par email à{' '}
            <a
              href={`${legal.publisherUrl}/#contact`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              {legal.publisherUrl.replace('https://', '')}/#contact
            </a>
            .
          </p>
        </section>
      </div>

      {/* Retour */}
      <div className="max-w-3xl mx-auto mt-16 pt-8 border-t border-border flex flex-wrap gap-6 text-sm text-text-muted">
        <Link href="/" className="hover:text-charcoal transition-colors">
          ← Retour à l'accueil
        </Link>
        <Link
          href="/politique-de-confidentialite"
          className="hover:text-charcoal transition-colors"
        >
          Politique de confidentialité →
        </Link>
        <Link href="/cgv" className="hover:text-charcoal transition-colors">
          CGV →
        </Link>
      </div>
    </div>
  );
}
