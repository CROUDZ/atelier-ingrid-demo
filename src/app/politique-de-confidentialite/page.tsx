import type { Metadata } from 'next';
import Link from 'next/link';

import LegalDemoNote from '@/components/demo/LegalDemoNote';
import { legal, siteName } from '@/lib/config';

const Name = siteName;

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    'Politique de confidentialité et de protection des données personnelles de ' +
    Name +
    '.',
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen bg-linen py-16 sm:py-24 px-4">
      {/* En-tête */}
      <div className="max-w-3xl mx-auto mb-12 pb-8 border-b border-border">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-text-light mb-2">
          Informations légales
        </p>
        <h1 className="text-4xl sm:text-5xl text-charcoal mb-3 font-display">
          Politique de confidentialité
        </h1>
        <p className="text-sm text-text-muted">
          Dernière mise à jour : 25 mai 2026
        </p>
      </div>

      <LegalDemoNote />

      {/* Contenu */}
      <div className="max-w-3xl mx-auto space-y-10 text-[15px] text-text-muted leading-relaxed">
        <section>
          <p className="text-[15px] leading-relaxed bg-cream rounded-xl p-5 border border-border text-charcoal/70">
            Nous attachons une importance particulière à la protection de vos
            données personnelles. Cette politique décrit comment{' '}
            <strong className="text-charcoal font-medium">{Name}</strong>{' '}
            collecte, utilise et protège vos informations, conformément au
            Règlement Général sur la Protection des Données (RGPD) et à la loi
            Informatique et Libertés.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            1. Responsable du traitement
          </h2>
          <p className="mb-3">
            Le responsable du traitement des données à caractère personnel est :
          </p>
          <div className="bg-cream rounded-xl p-5 space-y-1.5 text-sm border border-border">
            <p>
              <span className="text-charcoal font-medium">Éditeur :</span>{' '}
              {legal.publisher}
            </p>
            <p>
              <span className="text-charcoal font-medium">Adresse :</span>{' '}
              {legal.address}
            </p>
            <p>
              <span className="text-charcoal font-medium">Email :</span>{' '}
              <a
                href={`${legal.publisherUrl}/#contact`}
                className="hover:text-charcoal transition-colors underline underline-offset-2"
              >
                {legal.publisherUrl.replace('https://', '')}/#contact
              </a>
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            2. Données collectées et finalités
          </h2>
          <p className="mb-4">
            Nous collectons les données personnelles suivantes, selon les
            interactions que vous avez avec notre site :
          </p>

          <div className="space-y-4">
            <div className="border border-border rounded-xl overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-border">
                <h3 className="text-sm font-medium text-charcoal">
                  Création de compte et authentification
                </h3>
              </div>
              <div className="px-5 py-4 text-sm space-y-1.5">
                <p>
                  <span className="text-charcoal">Données :</span> nom, adresse
                  email, mot de passe (chiffré)
                </p>
                <p>
                  <span className="text-charcoal">Finalité :</span> gestion de
                  votre espace client, accès à l'historique des commandes
                </p>
                <p>
                  <span className="text-charcoal">Base légale :</span> exécution
                  du contrat
                </p>
              </div>
            </div>

            <div className="border border-border rounded-xl overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-border">
                <h3 className="text-sm font-medium text-charcoal">
                  Commandes et paiements
                </h3>
              </div>
              <div className="px-5 py-4 text-sm space-y-1.5">
                <p>
                  <span className="text-charcoal">Données :</span> nom, prénom,
                  adresse de livraison, email, téléphone (optionnel)
                </p>
                <p>
                  <span className="text-charcoal">Finalité :</span> traitement
                  et suivi de votre commande, facturation
                </p>
                <p>
                  <span className="text-charcoal">Base légale :</span> exécution
                  du contrat, obligation légale
                </p>
              </div>
            </div>

            <div className="border border-border rounded-xl overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-border">
                <h3 className="text-sm font-medium text-charcoal">
                  Demandes et messagerie
                </h3>
              </div>
              <div className="px-5 py-4 text-sm space-y-1.5">
                <p>
                  <span className="text-charcoal">Données :</span> nom, email,
                  contenu des messages
                </p>
                <p>
                  <span className="text-charcoal">Finalité :</span> répondre à
                  vos demandes et assurer le suivi
                </p>
                <p>
                  <span className="text-charcoal">Base légale :</span> intérêt
                  légitime, consentement
                </p>
              </div>
            </div>

            <div className="border border-border rounded-xl overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-border">
                <h3 className="text-sm font-medium text-charcoal">
                  Données de navigation (analytique)
                </h3>
              </div>
              <div className="px-5 py-4 text-sm space-y-1.5">
                <p>
                  <span className="text-charcoal">Données :</span> pages
                  visitées, durée de visite, pays d'origine, type d'appareil
                  (anonymisées)
                </p>
                <p>
                  <span className="text-charcoal">Finalité :</span> mesure
                  d'audience et amélioration du site
                </p>
                <p>
                  <span className="text-charcoal">Base légale :</span>{' '}
                  consentement
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            3. Durée de conservation
          </h2>
          <p className="mb-3">
            Vos données personnelles sont conservées pendant la durée
            strictement nécessaire aux finalités pour lesquelles elles ont été
            collectées :
          </p>
          <ul className="space-y-2 list-none pl-0">
            {[
              {
                label: 'Données de compte',
                duration: '3 ans après la dernière activité',
              },
              {
                label: 'Données de commande',
                duration: '10 ans (obligation comptable)',
              },
              {
                label: 'Données de messagerie',
                duration: '3 ans après la clôture du dossier',
              },
              { label: 'Données analytiques', duration: '13 mois maximum' },
            ].map((item) => (
              <li key={item.label} className="flex items-start gap-3 text-sm">
                <span className="w-1.5 h-1.5 bg-terracotta/50 rounded-full mt-2 shrink-0" />
                <span>
                  <span className="text-charcoal font-medium">
                    {item.label} :
                  </span>{' '}
                  {item.duration}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            4. Destinataires des données
          </h2>
          <p className="mb-3">
            Vos données personnelles sont traitées par{' '}
            <strong className="text-charcoal font-medium">{Name}</strong> et
            peuvent être transmises aux sous-traitants suivants, uniquement dans
            la mesure nécessaire à l'exécution de leurs services :
          </p>
          <ul className="space-y-2 list-none pl-0">
            {[
              'Prestataire de paiement sécurisé (traitement des transactions)',
              'Transporteur (livraison des commandes)',
              'Hébergeur du site (infrastructure technique)',
              "Service d'emailing transactionnel (confirmation de commande)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <span className="w-1.5 h-1.5 bg-terracotta/50 rounded-full mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aucune
            donnée personnelle n'est vendue, louée ou cédée à des tiers à des
            fins commerciales.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            5. Vos droits
          </h2>
          <p className="mb-3">
            Conformément au RGPD, vous disposez des droits suivants concernant
            vos données personnelles :
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                droit: "Droit d'accès",
                desc: 'Obtenir une copie de vos données',
              },
              {
                droit: 'Droit de rectification',
                desc: 'Corriger des données inexactes',
              },
              {
                droit: "Droit à l'effacement",
                desc: 'Demander la suppression de vos données',
              },
              {
                droit: 'Droit à la portabilité',
                desc: 'Recevoir vos données dans un format structuré',
              },
              {
                droit: "Droit d'opposition",
                desc: "S'opposer à certains traitements",
              },
              {
                droit: 'Droit à la limitation',
                desc: 'Restreindre le traitement de vos données',
              },
            ].map((item) => (
              <div
                key={item.droit}
                className="bg-cream rounded-xl p-4 border border-border text-sm"
              >
                <p className="text-charcoal font-medium mb-0.5">{item.droit}</p>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-4">
            Pour exercer vos droits, contactez-nous à{' '}
            <a
              href={`${legal.publisherUrl}/#contact`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              {legal.publisherUrl.replace('https://', '')}/#contact
            </a>
            . Nous répondrons dans un délai d'un mois. Vous avez également le
            droit d'introduire une réclamation auprès de la{' '}
            <span className="text-charcoal font-medium">CNIL</span> (Commission
            Nationale de l'Informatique et des Libertés).
          </p>
        </section>

        <section id="cookies">
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            6. Cookies
          </h2>
          <p className="mb-3">
            Notre site utilise des cookies. Un cookie est un petit fichier texte
            déposé sur votre terminal lors de votre visite.
          </p>

          <div className="space-y-3 mb-4">
            <div className="border border-border rounded-xl overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-border flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                <h3 className="text-sm font-medium text-charcoal">
                  Cookies essentiels
                </h3>
                <span className="ml-auto text-xs text-text-light">
                  Toujours actifs
                </span>
              </div>
              <div className="px-5 py-3 text-sm">
                Nécessaires au fonctionnement du site (session, panier,
                authentification). Ils ne nécessitent pas votre consentement.
              </div>
            </div>

            <div className="border border-border rounded-xl overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-border flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-400 rounded-full" />
                <h3 className="text-sm font-medium text-charcoal">
                  Cookies analytiques
                </h3>
                <span className="ml-auto text-xs text-text-light">
                  Soumis à consentement
                </span>
              </div>
              <div className="px-5 py-3 text-sm">
                Nous utilisons des cookies analytiques anonymes pour mesurer la
                fréquentation du site (pages visitées, durée de visite, pays
                d'origine). Ces données sont agrégées et ne permettent pas de
                vous identifier personnellement.
              </div>
            </div>
          </div>

          <p>
            Vous pouvez à tout moment modifier vos préférences en matière de
            cookies depuis la bannière de consentement ou en effaçant les
            cookies de votre navigateur.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            7. Sécurité
          </h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nous
            mettons en œuvre des mesures techniques et organisationnelles
            appropriées pour protéger vos données contre tout accès non
            autorisé, toute divulgation, altération ou destruction. Les
            communications entre votre navigateur et notre serveur sont
            chiffrées via le protocole HTTPS.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            8. Modifications
          </h2>
          <p>
            La présente politique de confidentialité peut être modifiée à tout
            moment. En cas de modification substantielle, nous vous en
            informerons par email ou par une notification sur le site. La date
            de dernière mise à jour est indiquée en haut de cette page.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            9. Contact
          </h2>
          <p>
            Pour toute question relative à cette politique ou à l'exercice de
            vos droits, contactez-nous à{' '}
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
      <div className="max-w-3xl mx-auto mt-16 pt-8 border-t border-border flex gap-6">
        <Link
          href="/"
          className="text-sm text-text-muted hover:text-charcoal transition-colors"
        >
          ← Retour à l'accueil
        </Link>
        <Link
          href="/mentions-legales"
          className="text-sm text-text-muted hover:text-charcoal transition-colors"
        >
          Mentions légales →
        </Link>
      </div>
    </div>
  );
}
