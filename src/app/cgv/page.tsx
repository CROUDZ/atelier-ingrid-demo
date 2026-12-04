import type { Metadata } from 'next';
import Link from 'next/link';

import LegalDemoNote from '@/components/demo/LegalDemoNote';
import { baseUrl, legal, siteName } from '@/lib/config';

const Name = siteName;
const domain = new URL(baseUrl).host;

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente',
  description:
    'Conditions Générales de Vente applicables aux achats effectués sur ' +
    Name +
    '.',
};

export default function CGVPage() {
  return (
    <div className="min-h-screen bg-linen py-16 sm:py-24 px-4">
      {/* En-tête */}
      <div className="max-w-3xl mx-auto mb-12 pb-8 border-b border-border">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-text-light mb-2">
          Informations légales
        </p>
        <h1 className="text-4xl sm:text-5xl text-charcoal mb-3 font-display">
          Conditions Générales de Vente
        </h1>
        <p className="text-sm text-text-muted">
          Dernière mise à jour : 25 mai 2026
        </p>
      </div>

      <LegalDemoNote />

      {/* Contenu */}
      <div className="max-w-3xl mx-auto space-y-10 text-[15px] text-text-muted leading-relaxed">
        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            1. Champ d'application
          </h2>
          <p className="mb-3">
            Les présentes Conditions Générales de Vente (ci-après « CGV »)
            s'appliquent à toutes les ventes conclues entre{' '}
            <strong className="text-charcoal font-medium">{Name}</strong>{' '}
            (ci-après « le Vendeur ») et tout client non professionnel (ci-après
            « le Client ») à travers le site internet{' '}
            <strong className="text-charcoal font-medium">{domain}</strong>.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Toute
            commande passée sur le site implique l'acceptation sans réserve des
            présentes CGV par le Client. Le Vendeur se réserve le droit de
            modifier les CGV à tout moment. Les CGV applicables sont celles en
            vigueur à la date de la commande.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            2. Produits et disponibilité
          </h2>
          <p className="mb-3">
            Les produits proposés à la vente sont des créations artisanales
            confectionnées à la main. Chaque pièce est unique ou fabriquée en
            très petite série.
          </p>
          <p className="mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Les
            photographies et descriptions des produits sont présentées à titre
            indicatif. De légères variations de teintes peuvent exister entre la
            photographie et le produit réel, en raison des conditions
            d'éclairage et des paramètres de calibration des écrans.
          </p>
          <p>
            En cas d'indisponibilité d'un produit après passation de la
            commande, le Vendeur s'engage à en informer le Client dans les
            meilleurs délais et à lui proposer un avoir, un produit de
            remplacement ou le remboursement intégral de la commande.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">3. Prix</h2>
          <p className="mb-3">
            Les prix des produits sont indiqués en euros (€), toutes taxes
            comprises (TTC). Le Vendeur se réserve le droit de modifier ses prix
            à tout moment, étant entendu que les produits seront facturés sur la
            base des tarifs en vigueur au moment de l'enregistrement de la
            commande.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Les frais
            de livraison sont indiqués séparément lors du processus de commande
            et sont à la charge du Client, sauf promotion spécifique en cours.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            4. Commande
          </h2>
          <p className="mb-3">
            Le Client sélectionne les produits qu'il souhaite acquérir dans la
            boutique en ligne, les ajoute au panier et procède au paiement. La
            commande est enregistrée dès réception du paiement et le Client
            reçoit un email de confirmation récapitulant les articles commandés
            et le montant total.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Le Vendeur
            se réserve le droit de refuser toute commande pour des motifs
            légitimes, notamment en cas de fourniture de données erronées, de
            commande anormalement élevée ou de litige antérieur avec le Client.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            5. Paiement
          </h2>
          <p className="mb-3">
            Le règlement s'effectue en ligne par carte bancaire (Visa,
            Mastercard) via une plateforme de paiement sécurisée. Les données
            bancaires du Client sont traitées par notre prestataire de paiement
            et ne sont jamais stockées sur nos serveurs.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Le paiement
            est exigible immédiatement à la commande. En cas d'échec du
            paiement, la commande est automatiquement annulée.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            6. Livraison
          </h2>
          <p className="mb-3">
            Les commandes sont expédiées sous 3 à 7 jours ouvrés à compter de la
            confirmation du paiement. Les délais de livraison indiqués sont
            donnés à titre indicatif ; tout retard raisonnable n'engage pas la
            responsabilité du Vendeur.
          </p>
          <p className="mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Les
            livraisons sont effectuées à l'adresse indiquée par le Client lors
            de la commande. Le Client doit s'assurer de l'exactitude des
            informations de livraison fournies.
          </p>
          <p>
            En cas de colis endommagé ou de livraison non conforme, le Client
            doit formuler ses réserves dans les 3 jours suivant la réception,
            par email à{' '}
            <a
              href={`${legal.publisherUrl}/#contact`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              {legal.publisherUrl.replace('https://', '')}/#contact
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            7. Droit de rétractation
          </h2>
          <p className="mb-3">
            Conformément à l'article L.221-18 du Code de la consommation, le
            Client dispose d'un délai de 14 jours francs à compter de la
            réception de sa commande pour exercer son droit de rétractation,
            sans avoir à justifier de motifs ni à payer de pénalités.
          </p>
          <p className="mb-3">
            Pour exercer ce droit, le Client doit notifier sa décision de
            rétractation par email à{' '}
            <a
              href={`${legal.publisherUrl}/#contact`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              {legal.publisherUrl.replace('https://', '')}/#contact
            </a>{' '}
            avant l'expiration du délai.
          </p>
          <div className="bg-cream rounded-xl p-5 text-sm border border-border">
            <p className="text-charcoal font-medium mb-2">
              Exception importante
            </p>
            <p>
              Conformément à l'article L.221-28 du Code de la consommation, le
              droit de rétractation ne s'applique pas aux commandes sur-mesure
              ou personnalisées, c'est-à-dire les créations réalisées selon les
              spécifications du Client.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            8. Retours et remboursements
          </h2>
          <p className="mb-3">
            Les retours de produits doivent être effectués dans leur état
            d'origine et complets (emballage, accessoires, notice). Les frais de
            retour sont à la charge du Client.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Le
            remboursement sera effectué dans un délai de 14 jours à compter de
            la réception du produit retourné, sur le même moyen de paiement que
            celui utilisé lors de la commande.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            9. Garanties légales
          </h2>
          <p className="mb-3">
            Tous les produits bénéficient de la garantie légale de conformité
            (articles L.217-4 et suivants du Code de la consommation) et de la
            garantie contre les vices cachés (articles 1641 et suivants du Code
            civil).
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. En cas de
            défaut de conformité constaté dans les 24 mois suivant la livraison,
            le Client peut demander la réparation ou le remplacement du bien, ou
            à défaut, la réduction du prix ou la résolution du contrat.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            10. Protection des données
          </h2>
          <p>
            Les données personnelles collectées lors de la commande sont
            traitées conformément à notre{' '}
            <Link
              href="/politique-de-confidentialite"
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              Politique de confidentialité
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            11. Règlement des litiges
          </h2>
          <p className="mb-3">
            En cas de litige, le Client est invité à contacter en priorité le
            service client par email afin de trouver une solution amiable.
          </p>
          <p className="mb-3">
            Conformément aux dispositions du Code de la consommation sur le
            règlement amiable des litiges, le Client peut avoir recours à un
            médiateur de la consommation dans le délai d'un an à compter de sa
            réclamation écrite.
          </p>
          <p>
            Les présentes CGV sont soumises au droit français. À défaut de
            résolution amiable, les tribunaux français seront seuls compétents.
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
