import { HiOutlineExternalLink } from 'react-icons/hi';

export const metadata = { title: 'Services tiers' };

// Les raccourcis vers les consoles des services que la boutique utilise.
//
// Cette page est publique : elle ne nomme ni l'hébergeur ni le registraire de
// la vraie boutique, et surtout aucun nom de variable d'environnement. Même
// sans leur valeur, publier la liste des clés attendues revient à publier la
// carte de ce qu'il faudrait voler. On décrit ce que fait chaque console, pas
// comment elle est câblée.

type Service = {
  name: string;
  description: string;
  detail: string;
  href: string;
  category: string;
};

const CATEGORIES: { label: string; color: string }[] = [
  {
    label: 'Authentification',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
  },
  {
    label: 'Paiements',
    color: 'bg-violet-50 text-violet-600 border-violet-100',
  },
  { label: 'Email', color: 'bg-amber-50 text-amber-600 border-amber-100' },
  {
    label: 'Domaine & DNS',
    color: 'bg-sky-50 text-sky-600 border-sky-100',
  },
  {
    label: 'Hébergement',
    color: 'bg-gray-100 text-gray-600 border-gray-200',
  },
  {
    label: 'Livraison',
    color: 'bg-orange-50 text-orange-600 border-orange-100',
  },
];

const SERVICES: Service[] = [
  {
    name: 'Google Cloud Console',
    description: 'Connexion avec Google (OAuth)',
    detail:
      'Identifiants OAuth 2.0, origines JavaScript autorisées et URI de redirection.',
    href: 'https://console.cloud.google.com',
    category: 'Authentification',
  },
  {
    name: 'Stripe Dashboard',
    description: 'Paiements par carte bancaire',
    detail:
      'Clés API, webhooks, remboursements, anti-fraude Radar et activation des moyens de paiement.',
    href: 'https://dashboard.stripe.com',
    category: 'Paiements',
  },
  {
    name: 'PayPal Developer',
    description: 'Paiements PayPal',
    detail:
      'Applications sandbox et live, identifiants, webhooks et comptes de test.',
    href: 'https://developer.paypal.com/dashboard',
    category: 'Paiements',
  },
  {
    name: 'Alma',
    description: 'Paiement en 3 fois sans frais',
    detail:
      'Clé API, identifiant marchand public et webhooks IPN pour les paiements en plusieurs fois.',
    href: 'https://docs.almapay.com/',
    category: 'Paiements',
  },
  {
    name: 'Mots de passe d’application Google',
    description: 'SMTP sortant (emails transactionnels)',
    detail:
      'Génération et révocation du mot de passe d’application qui sert à l’envoi SMTP. La double authentification doit être active sur le compte.',
    href: 'https://myaccount.google.com/apppasswords',
    category: 'Email',
  },
  {
    name: 'Registraire du nom de domaine',
    description: 'Nom de domaine de la boutique',
    detail:
      'Renouvellements et contacts WHOIS. Les DNS sont délégués au service ci-dessous.',
    href: '#',
    category: 'Domaine & DNS',
  },
  {
    name: 'Cloudflare',
    description: 'DNS, sécurité et email',
    detail:
      'Serveurs de noms, enregistrements DNS, protection WAF / DDoS, certificat SSL et routage des emails entrants.',
    href: 'https://dash.cloudflare.com',
    category: 'Domaine & DNS',
  },
  {
    name: 'Hébergeur du serveur',
    description: 'VPS de l’application et de la base',
    detail:
      'Le serveur qui fait tourner l’application Next.js et PostgreSQL : ressources, sauvegardes et accès SSH.',
    href: '#',
    category: 'Hébergement',
  },
  {
    name: 'Boxtal',
    description: 'Expédition multi-transporteurs',
    detail:
      'Génération d’étiquettes Colissimo, Mondial Relay, Chronopost… et suivi des envois.',
    href: 'https://shipping.boxtal.com/fr/fr/accueil',
    category: 'Livraison',
  },
];

export default function TiersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Services tiers</h1>
        <p className="mt-1 text-sm text-gray-400">
          Accès rapide aux consoles des services externes utilisés par le site.
        </p>
      </div>

      {CATEGORIES.map(({ label, color }) => {
        const services = SERVICES.filter((s) => s.category === label);
        if (services.length === 0) return null;
        return (
          <div key={label} className="space-y-3">
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${color}`}
              >
                {label}
              </span>
              <div className="h-px flex-1 bg-gray-100" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-5"
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {service.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      {service.description}
                    </p>
                  </div>
                  <p className="flex-1 text-xs leading-relaxed text-gray-500">
                    {service.detail}
                  </p>
                  {service.href !== '#' ? (
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline"
                    >
                      Ouvrir la console
                      <HiOutlineExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex cursor-not-allowed items-center gap-1.5 self-start text-xs font-medium text-gray-300">
                      Lien à configurer
                      <HiOutlineExternalLink className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
