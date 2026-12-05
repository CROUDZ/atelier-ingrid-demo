// Identité du site. Tout y est fictif : cette boutique est une démonstration
// publique, elle ne représente aucune entreprise ni aucune personne réelle.

export const siteName = process.env.NEXT_PUBLIC_NAME || "L'Atelier";

export const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

/** Le portfolio d'où vient cette démonstration. */
export const portfolio = {
  url: 'https://www.giovweb.fr',
  projectUrl: 'https://www.giovweb.fr/projets/atelier-ingrid',
  label: 'giovweb.fr',
};

/**
 * Mentions légales. Des valeurs volontairement vides ou fictives : un site de
 * démonstration n'a ni SIRET, ni adresse, ni service client.
 */
export const legal = {
  company: `${siteName}, boutique de démonstration`,
  activity: 'Aucune : ce site ne vend rien et n’encaisse aucun paiement.',
  siret: 'aucun (boutique fictive)',
  vat: 'aucune (boutique fictive)',
  address: 'aucune adresse réelle (boutique fictive)',
  publisher: 'Giovanni, développeur web indépendant',
  publisherUrl: 'https://www.giovweb.fr',
  host: 'Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis',
};
