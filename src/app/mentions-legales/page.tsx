import type { Metadata } from 'next';
import Link from 'next/link';

import LegalDemoNote from '@/components/demo/LegalDemoNote';
import { baseUrl, legal, siteName } from '@/lib/config';

const Name = siteName;
const domain = new URL(baseUrl).host;

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Informations légales relatives au site ' + Name + '.',
};

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-linen py-16 sm:py-24 px-4">
      {/* En-tête */}
      <div className="max-w-3xl mx-auto mb-12 pb-8 border-b border-border">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-text-light mb-2">
          Informations légales
        </p>
        <h1 className="text-4xl sm:text-5xl text-charcoal mb-3 font-display">
          Mentions légales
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
            1. Éditeur du site
          </h2>
          <p className="mb-3">
            Le présent site{' '}
            <strong className="text-charcoal font-medium">{Name}</strong>,
            accessible à l'adresse{' '}
            <strong className="text-charcoal font-medium">{domain}</strong>, est
            édité par :
          </p>
          <div className="bg-cream rounded-xl p-5 space-y-1.5 text-sm border border-border">
            <p>
              <span className="text-charcoal font-medium">Éditeur :</span>{' '}
              {legal.publisher}
            </p>
            <p>
              <span className="text-charcoal font-medium">
                Nature du site :
              </span>{' '}
              {legal.activity}
            </p>
            <p>
              <span className="text-charcoal font-medium">SIRET :</span>{' '}
              {legal.siret}
            </p>
            <p>
              <span className="text-charcoal font-medium">TVA :</span>{' '}
              {legal.vat}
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
            2. Directeur de la publication
          </h2>
          <p>
            Le directeur de la publication est {legal.publisher}, qui a conçu la
            boutique dont ce site est la démonstration.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            3. Hébergement
          </h2>
          <p className="mb-3">Le site est hébergé par :</p>
          <div className="bg-cream rounded-xl p-5 space-y-1.5 text-sm border border-border">
            <p>
              <span className="text-charcoal font-medium">Hébergeur :</span>{' '}
              {legal.host}
            </p>
            <p>
              <span className="text-charcoal font-medium">Site web :</span>{' '}
              vercel.com
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            4. Propriété intellectuelle
          </h2>
          <p className="mb-3">
            L'ensemble du contenu de ce site (textes, photographies,
            illustrations, logos, icônes, etc.) est protégé par le droit
            d'auteur et constitue la propriété exclusive de {Name} ou de ses
            partenaires.
          </p>
          <p className="mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Toute
            reproduction, représentation, modification, publication,
            transmission, dénaturation, totale ou partielle du site ou de son
            contenu, par quelque procédé que ce soit, et sur quelque support que
            ce soit est interdite sans l'autorisation préalable et écrite de
            l'éditeur.
          </p>
          <p>
            Toute exploitation non autorisée du site ou de l'un quelconque des
            éléments qu'il contient est susceptible de donner lieu à des
            poursuites judiciaires.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            5. Limitation de responsabilité
          </h2>
          <p className="mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. L'éditeur
            s'efforce d'assurer l'exactitude et la mise à jour des informations
            diffusées sur ce site, dont il se réserve le droit de corriger le
            contenu à tout moment et sans préavis.
          </p>
          <p className="mb-3">
            Cependant, l'éditeur ne peut garantir l'exactitude, la précision ou
            l'exhaustivité des informations mises à la disposition sur ce site.
            En conséquence, l'utilisateur reconnaît utiliser ces informations
            sous sa responsabilité exclusive.
          </p>
          <p>
            Le site peut contenir des liens vers d'autres sites internet.
            L'éditeur ne peut être tenu responsable du contenu de ces sites
            tiers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            6. Protection des données personnelles
          </h2>
          <p>
            Le traitement de vos données personnelles est décrit dans notre{' '}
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
            7. Cookies
          </h2>
          <p>
            Les informations relatives à l'utilisation des cookies sur ce site
            sont disponibles dans notre{' '}
            <Link
              href="/politique-de-confidentialite#cookies"
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              Politique de confidentialité
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl text-charcoal mb-4 font-display">
            8. Droit applicable
          </h2>
          <p>
            Les présentes mentions légales sont soumises au droit français. En
            cas de litige, les tribunaux français seront seuls compétents.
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
          href="/cgv"
          className="text-sm text-text-muted hover:text-charcoal transition-colors"
        >
          CGV →
        </Link>
      </div>
    </div>
  );
}
