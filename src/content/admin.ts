// Données de l'administration de démonstration.
//
// Le site complet lit tout ça dans PostgreSQL : commandes, retours, comptes,
// codes promo, demandes sur mesure, statistiques de visite. Cette copie n'a
// pas de base, alors l'instantané est écrit ici, en dur, comme le catalogue
// (src/content/catalogue.ts).
//
// Rien n'est réel : ni les noms, ni les adresses, ni les e-mails, ni les
// montants. Les adresses reprennent la rue de la Paix et des codes postaux
// plausibles ; les e-mails sont tous en @exemple.fr, un domaine qui n'envoie
// nulle part.

import type {
  AdminUser,
  CustomRequest,
  Order,
  PromoCode,
  ReturnRequest,
} from '@/types';
import { products } from '@/content/catalogue';

/**
 * Le « aujourd'hui » de la démonstration. Tout est daté par rapport à lui :
 * l'instantané reste cohérent (une commande d'« il y a deux jours » le reste)
 * et le rendu est identique à chaque build, comme pour le catalogue.
 */
export const DEMO_TODAY = new Date('2026-11-24T10:00:00.000Z');

/** Une date à N jours (et M heures) avant le jour de référence. */
function daysAgo(days: number, hours = 0): Date {
  return new Date(DEMO_TODAY.getTime() - (days * 24 + hours) * 3600 * 1000);
}

// ── Commandes ───────────────────────────────────────────────────────────────

export const orders: Order[] = [
  {
    id: 'cmdq0001atelier7f3a2b91',
    firstName: 'Camille',
    lastName: 'Renaud',
    guestEmail: 'camille.renaud@exemple.fr',
    phone: '06 12 34 56 78',
    address: '14 rue des Lilas',
    postalCode: '35000',
    city: 'Rennes',
    notes: 'C’est un cadeau : un petit mot dans le colis si c’est possible.',
    status: 'PENDING',
    paymentStatus: 'PAID',
    paymentMethod: 'stripe',
    total: 63,
    discountAmount: null,
    promoCode: null,
    trackingNumber: null,
    carrier: null,
    labelUrl: null,
    parcelPoint: null,
    items: [
      {
        id: 'art-1',
        productName: 'Pochette en lin brodée',
        quantity: 1,
        unitPrice: 35,
      },
      {
        id: 'art-2',
        productName: 'Trousse de toilette doublée',
        quantity: 1,
        unitPrice: 28,
      },
    ],
    createdAt: daysAgo(1, 3),
  },
  {
    id: 'cmdq0002atelier5c8d4e02',
    firstName: 'Hélène',
    lastName: 'Marchand',
    guestEmail: 'helene.marchand@exemple.fr',
    phone: null,
    address: '2 place du Marché',
    postalCode: '44000',
    city: 'Nantes',
    notes: null,
    status: 'PENDING',
    paymentStatus: 'PAID',
    paymentMethod: 'paypal',
    total: 42,
    discountAmount: null,
    promoCode: null,
    trackingNumber: null,
    carrier: null,
    labelUrl: null,
    parcelPoint: null,
    items: [
      {
        id: 'art-3',
        productName: 'Tote bag en coton épais',
        quantity: 1,
        unitPrice: 42,
      },
    ],
    createdAt: daysAgo(2, 6),
  },
  {
    id: 'cmdq0003atelier9a1f7c53',
    firstName: 'Sophie',
    lastName: 'Delaunay',
    guestEmail: 'sophie.delaunay@exemple.fr',
    phone: '07 98 76 54 32',
    address: '8 impasse des Tisserands',
    postalCode: '69004',
    city: 'Lyon',
    notes: 'Tissus plutôt dans les verts, si vous en avez.',
    status: 'PROCESSING',
    paymentStatus: 'PAID',
    paymentMethod: 'stripe',
    total: 49.5,
    discountAmount: 5.5,
    promoCode: 'BIENVENUE10',
    trackingNumber: null,
    carrier: null,
    labelUrl: null,
    parcelPoint: null,
    items: [
      {
        id: 'art-4',
        productName: 'Coussin patchwork',
        quantity: 1,
        unitPrice: 55,
      },
    ],
    createdAt: daysAgo(4),
  },
  {
    id: 'cmdq0004atelier3b6e8d14',
    firstName: 'Nadia',
    lastName: 'Bouchard',
    guestEmail: 'nadia.bouchard@exemple.fr',
    phone: '06 45 67 89 01',
    address: '21 rue de la Paix',
    postalCode: '75002',
    city: 'Paris',
    notes: null,
    status: 'SHIPPED',
    paymentStatus: 'PAID',
    paymentMethod: 'stripe',
    total: 70,
    discountAmount: null,
    promoCode: null,
    trackingNumber: '6A2187334501X',
    carrier: 'colissimo',
    labelUrl: null,
    parcelPoint: null,
    items: [
      {
        id: 'art-5',
        productName: 'Panière en lin',
        quantity: 1,
        unitPrice: 38,
      },
      {
        id: 'art-6',
        productName: 'Sac à tarte réversible',
        quantity: 1,
        unitPrice: 32,
      },
    ],
    createdAt: daysAgo(7),
  },
  {
    id: 'cmdq0005atelier8e4c2a75',
    firstName: 'Lucie',
    lastName: 'Perrin',
    guestEmail: 'lucie.perrin@exemple.fr',
    phone: null,
    address: '5 chemin du Lavoir',
    postalCode: '33000',
    city: 'Bordeaux',
    notes: null,
    status: 'DELIVERED',
    paymentStatus: 'PAID',
    paymentMethod: 'alma',
    total: 97,
    discountAmount: null,
    promoCode: null,
    trackingNumber: '6A2187201884X',
    carrier: 'mondial_relay',
    labelUrl: null,
    parcelPoint: 'Relais Le Comptoir — 12 cours Victor Hugo, 33000 Bordeaux',
    items: [
      {
        id: 'art-7',
        productName: 'Coussin patchwork',
        quantity: 1,
        unitPrice: 55,
      },
      {
        id: 'art-8',
        productName: 'Tote bag en coton épais',
        quantity: 1,
        unitPrice: 42,
      },
    ],
    createdAt: daysAgo(12),
  },
  {
    id: 'cmdq0006atelier1d9b5f36',
    firstName: 'Margaux',
    lastName: 'Thibault',
    guestEmail: 'margaux.thibault@exemple.fr',
    phone: '06 23 45 67 89',
    address: '33 avenue des Peupliers',
    postalCode: '59000',
    city: 'Lille',
    notes: null,
    status: 'DELIVERED',
    paymentStatus: 'PAID',
    paymentMethod: 'paypal',
    total: 24.3,
    discountAmount: 2.7,
    promoCode: 'PRINTEMPS',
    trackingNumber: '6A2186998210X',
    carrier: 'colissimo',
    labelUrl: null,
    parcelPoint: null,
    items: [
      {
        id: 'art-9',
        productName: 'Trousse de toilette doublée',
        quantity: 1,
        unitPrice: 28,
      },
    ],
    createdAt: daysAgo(16),
  },
  {
    id: 'cmdq0007atelier4f7a3e27',
    firstName: 'Inès',
    lastName: 'Favreau',
    guestEmail: 'ines.favreau@exemple.fr',
    phone: null,
    address: '7 rue du Pressoir',
    postalCode: '49000',
    city: 'Angers',
    notes: 'Prénom à broder : Jade.',
    status: 'DELIVERED',
    paymentStatus: 'PAID',
    paymentMethod: 'stripe',
    total: 24,
    discountAmount: null,
    promoCode: null,
    trackingNumber: '6A2186774093X',
    carrier: 'colissimo',
    labelUrl: null,
    parcelPoint: null,
    items: [
      {
        id: 'art-10',
        productName: 'Bavoir et serviette brodés',
        quantity: 1,
        unitPrice: 24,
      },
    ],
    createdAt: daysAgo(21),
  },
  {
    id: 'cmdq0008atelier6c2d9b48',
    firstName: 'Aurélie',
    lastName: 'Mercier',
    guestEmail: 'aurelie.mercier@exemple.fr',
    phone: null,
    address: '18 rue Basse',
    postalCode: '67000',
    city: 'Strasbourg',
    notes: null,
    status: 'CANCELLED',
    paymentStatus: 'REFUNDED',
    paymentMethod: 'stripe',
    total: 11,
    discountAmount: null,
    promoCode: null,
    trackingNumber: null,
    carrier: null,
    labelUrl: null,
    parcelPoint: null,
    items: [
      {
        id: 'art-11',
        productName: 'Chouchous en coton, lot de 3',
        quantity: 1,
        unitPrice: 11,
      },
    ],
    createdAt: daysAgo(26),
  },
];

// ── Retours ─────────────────────────────────────────────────────────────────

export const returnRequests: ReturnRequest[] = [
  {
    id: 'ret-0001',
    orderId: 'cmdq0006atelier1d9b5f36',
    status: 'PENDING',
    reason:
      'La trousse est magnifique mais trop petite pour ce que j’en espérais. Est-ce qu’un échange contre un modèle plus grand est possible ?',
    adminNote: null,
    returnCarrier: null,
    returnTrackingNumber: null,
    returnLabelUrl: null,
    refundId: null,
    createdAt: daysAgo(3),
  },
  {
    id: 'ret-0002',
    orderId: 'cmdq0007atelier4f7a3e27',
    status: 'LABEL_SENT',
    reason: 'Erreur de prénom sur la broderie : « Jade » au lieu de « Jade ».',
    adminNote:
      'Ma faute, la broderie part en reprise. Étiquette retour envoyée, frais à ma charge.',
    returnCarrier: 'colissimo',
    returnTrackingNumber: '6R1140293318X',
    returnLabelUrl: null,
    refundId: null,
    createdAt: daysAgo(9),
  },
  {
    id: 'ret-0003',
    orderId: 'cmdq0008atelier6c2d9b48',
    status: 'REFUNDED',
    reason: 'Commande passée en double par erreur.',
    adminNote: 'Remboursement immédiat, le colis n’était pas encore parti.',
    returnCarrier: null,
    returnTrackingNumber: null,
    returnLabelUrl: null,
    refundId: 're_3QfictifDemo0001',
    createdAt: daysAgo(25),
  },
];

/** La commande d'un retour, pour les pages qui affichent les deux ensemble. */
export function getOrder(orderId: string): Order | undefined {
  return orders.find((o) => o.id === orderId);
}

// ── Codes promo ─────────────────────────────────────────────────────────────

export const promoCodes: PromoCode[] = [
  {
    id: 'promo-bienvenue',
    code: 'BIENVENUE10',
    description: 'Code de bienvenue, première commande',
    type: 'PERCENTAGE',
    value: 10,
    minOrderAmount: null,
    maxUses: null,
    usedCount: 34,
    expiresAt: null,
    active: true,
    createdAt: daysAgo(240),
  },
  {
    id: 'promo-printemps',
    code: 'PRINTEMPS',
    description: 'Opération de printemps',
    type: 'PERCENTAGE',
    value: 10,
    minOrderAmount: 25,
    maxUses: 50,
    usedCount: 18,
    expiresAt: daysAgo(-4),
    active: true,
    createdAt: daysAgo(70),
  },
  {
    id: 'promo-marche',
    code: 'MARCHE5',
    description: 'Distribué sur le marché de créateurs',
    type: 'FIXED',
    value: 5,
    minOrderAmount: 30,
    maxUses: 40,
    usedCount: 40,
    expiresAt: null,
    active: true,
    createdAt: daysAgo(120),
  },
  {
    id: 'promo-noel',
    code: 'NOEL15',
    description: 'Fêtes de fin d’année',
    type: 'PERCENTAGE',
    value: 15,
    minOrderAmount: 40,
    maxUses: null,
    usedCount: 0,
    expiresAt: daysAgo(-38),
    active: true,
    createdAt: daysAgo(8),
  },
  {
    id: 'promo-ete',
    code: 'ETE2026',
    description: 'Soldes d’été, terminées',
    type: 'PERCENTAGE',
    value: 20,
    minOrderAmount: null,
    maxUses: 100,
    usedCount: 27,
    expiresAt: daysAgo(90),
    active: false,
    createdAt: daysAgo(180),
  },
];

// ── Comptes clients ─────────────────────────────────────────────────────────

export const users: AdminUser[] = [
  {
    id: 'user-admin',
    name: 'L’Atelier (administration)',
    email: 'atelier@exemple.fr',
    phone: null,
    role: 'ADMIN',
    emailVerified: daysAgo(400),
    createdAt: daysAgo(400),
    ordersCount: 0,
  },
  {
    id: 'user-camille',
    name: 'Camille Renaud',
    email: 'camille.renaud@exemple.fr',
    phone: '06 12 34 56 78',
    role: 'USER',
    emailVerified: daysAgo(60),
    createdAt: daysAgo(60),
    ordersCount: 3,
  },
  {
    id: 'user-helene',
    name: 'Hélène Marchand',
    email: 'helene.marchand@exemple.fr',
    phone: null,
    role: 'USER',
    emailVerified: daysAgo(48),
    createdAt: daysAgo(48),
    ordersCount: 2,
  },
  {
    id: 'user-sophie',
    name: 'Sophie Delaunay',
    email: 'sophie.delaunay@exemple.fr',
    phone: '07 98 76 54 32',
    role: 'USER',
    emailVerified: daysAgo(30),
    createdAt: daysAgo(30),
    ordersCount: 1,
  },
  {
    id: 'user-nadia',
    name: 'Nadia Bouchard',
    email: 'nadia.bouchard@exemple.fr',
    phone: '06 45 67 89 01',
    role: 'USER',
    emailVerified: null,
    createdAt: daysAgo(14),
    ordersCount: 1,
  },
  {
    id: 'user-lucie',
    name: 'Lucie Perrin',
    email: 'lucie.perrin@exemple.fr',
    phone: null,
    role: 'USER',
    emailVerified: daysAgo(12),
    createdAt: daysAgo(12),
    ordersCount: 1,
  },
  {
    id: 'user-ines',
    name: null,
    email: 'ines.favreau@exemple.fr',
    phone: null,
    role: 'USER',
    emailVerified: null,
    createdAt: daysAgo(5),
    ordersCount: 1,
  },
];

/** Le compte avec lequel on est censé être connecté dans la démonstration. */
export const currentUserId = 'user-admin';

// ── Demandes sur mesure et messagerie ───────────────────────────────────────

export const customRequests: CustomRequest[] = [
  {
    id: 'dem-0001',
    name: 'Claire Vasseur',
    email: 'claire.vasseur@exemple.fr',
    phone: '06 78 90 12 34',
    status: 'NEW',
    description:
      'Bonjour, je cherche une housse de coussin 50 × 50 dans un lin un peu épais, plutôt ocre, pour aller avec un canapé beige. Est-ce que c’est quelque chose que vous faites sur mesure ?',
    imageUrl: null,
    createdAt: daysAgo(1).toISOString(),
    messages: [],
  },
  {
    id: 'dem-0002',
    name: 'Thomas Léger',
    email: 'thomas.leger@exemple.fr',
    phone: null,
    status: 'REVIEWING',
    description:
      'J’aimerais faire réparer une veste en jean : la doublure est déchirée au niveau de l’épaule. Vous prenez ce genre de retouche ?',
    imageUrl: null,
    createdAt: daysAgo(5).toISOString(),
    messages: [
      {
        id: 'msg-1',
        content:
          'Bonjour, oui je prends les retouches de ce genre. Vous pourriez m’envoyer une photo de la déchirure ?',
        isAdmin: true,
        createdAt: daysAgo(4, 20).toISOString(),
      },
      {
        id: 'msg-2',
        content:
          'Je vous envoie ça ce soir. C’est une déchirure d’environ 10 cm le long de la couture.',
        isAdmin: false,
        createdAt: daysAgo(4, 12).toISOString(),
      },
    ],
  },
  {
    id: 'dem-0003',
    name: 'Amandine Royer',
    email: 'amandine.royer@exemple.fr',
    phone: '07 11 22 33 44',
    status: 'ACCEPTED',
    description:
      'Je voudrais six pochettes assorties pour mes témoins de mariage, en lin naturel avec un prénom brodé sur chacune. Mariage le 6 juin.',
    imageUrl: null,
    createdAt: daysAgo(18).toISOString(),
    messages: [
      {
        id: 'msg-3',
        content:
          'Bonjour, c’est tout à fait faisable. Comptez 35 € la pochette avec la broderie, et trois semaines de délai.',
        isAdmin: true,
        createdAt: daysAgo(17).toISOString(),
      },
      {
        id: 'msg-4',
        content: 'Parfait, je valide pour six. Je vous envoie les prénoms.',
        isAdmin: false,
        createdAt: daysAgo(16).toISOString(),
      },
      {
        id: 'msg-5',
        content: 'Bien reçu, je lance la découpe cette semaine.',
        isAdmin: true,
        createdAt: daysAgo(15).toISOString(),
      },
    ],
  },
  {
    id: 'dem-0004',
    name: 'Julien Barbier',
    email: 'julien.barbier@exemple.fr',
    phone: null,
    status: 'DECLINED',
    description:
      'Bonjour, je cherche quelqu’un pour produire 300 tote bags brodés pour une entreprise. Quel serait votre tarif ?',
    imageUrl: null,
    createdAt: daysAgo(34).toISOString(),
    messages: [
      {
        id: 'msg-6',
        content:
          'Bonjour, merci de votre message. Je couds seule, à l’atelier : 300 pièces, c’est au-delà de ce que je peux produire. Je préfère être honnête plutôt que de vous faire attendre.',
        isAdmin: true,
        createdAt: daysAgo(33).toISOString(),
      },
    ],
  },
  {
    id: 'dem-0005',
    name: 'Fatou Ndiaye',
    email: 'fatou.ndiaye@exemple.fr',
    phone: null,
    status: 'COMPLETED',
    description:
      'Une panière de rangement un peu plus haute que celle de la boutique, pour des pelotes de laine.',
    imageUrl: null,
    createdAt: daysAgo(52).toISOString(),
    messages: [
      {
        id: 'msg-7',
        content: 'Livrée la semaine dernière, elle est parfaite. Merci !',
        isAdmin: false,
        createdAt: daysAgo(44).toISOString(),
      },
    ],
  },
];

// ── Avis clients (le catalogue ne garde que ceux qui sont publiés) ──────────

export type AdminReview = {
  id: string;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: string;
  user: { name: string | null; email: string | null } | null;
  product: { name: string; slug: string } | null;
};

export const adminReviews: AdminReview[] = [
  {
    id: 'avis-5',
    rating: 5,
    comment:
      'Reçu ce matin, la panière tient parfaitement debout et le lin est très agréable. Je vais en reprendre une pour la chambre.',
    approved: false,
    createdAt: daysAgo(1).toISOString(),
    user: { name: 'Lucie P.', email: 'lucie.perrin@exemple.fr' },
    product: { name: 'Panière en lin', slug: 'paniere-lin-rangement' },
  },
  {
    id: 'avis-6',
    rating: 4,
    comment:
      'Très joli lot de chouchous, les tissus sont gais. L’élastique du troisième est un peu lâche.',
    approved: false,
    createdAt: daysAgo(4).toISOString(),
    user: { name: 'Margaux T.', email: 'margaux.thibault@exemple.fr' },
    product: {
      name: 'Chouchous en coton, lot de 3',
      slug: 'chouchous-coton-lot-3',
    },
  },
  {
    id: 'avis-1',
    rating: 5,
    comment:
      'La broderie est d’une finesse remarquable, et la doublure est cousue aussi proprement que l’extérieur. On sent la pièce faite à la main.',
    approved: true,
    createdAt: daysAgo(14).toISOString(),
    user: { name: 'Camille R.', email: 'camille.renaud@exemple.fr' },
    product: { name: 'Pochette en lin brodée', slug: 'pochette-lin-brodee' },
  },
  {
    id: 'avis-2',
    rating: 5,
    comment:
      'Je l’utilise tous les jours depuis six mois, les anses n’ont pas bougé d’un fil. J’en ai recommandé un pour ma sœur.',
    approved: true,
    createdAt: daysAgo(27).toISOString(),
    user: { name: 'Hélène M.', email: 'helene.marchand@exemple.fr' },
    product: {
      name: 'Tote bag en coton épais',
      slug: 'tote-bag-coton-naturel',
    },
  },
  {
    id: 'avis-3',
    rating: 5,
    comment:
      'J’ai envoyé une photo de mon canapé, les tissus ont été choisis en fonction. Le résultat est exactement ce que j’espérais.',
    approved: true,
    createdAt: daysAgo(52).toISOString(),
    user: { name: 'Sophie D.', email: 'sophie.delaunay@exemple.fr' },
    product: { name: 'Coussin patchwork', slug: 'coussin-patchwork' },
  },
  {
    id: 'avis-4',
    rating: 4,
    comment:
      'Très belle finition et la doublure se nettoie vraiment d’un coup d’éponge. Je l’aurais aimée un centimètre plus haute.',
    approved: true,
    createdAt: daysAgo(69).toISOString(),
    user: { name: 'Nadia B.', email: 'nadia.bouchard@exemple.fr' },
    product: {
      name: 'Trousse de toilette doublée',
      slug: 'trousse-toilette-toile',
    },
  },
];

// ── Parrainage ──────────────────────────────────────────────────────────────

export const referralConfig = {
  signupRewardEnabled: true,
  signupReferrerType: 'PERCENTAGE',
  signupReferrerAmount: 10,
  signupReferredType: 'PERCENTAGE',
  signupReferredAmount: 10,
  purchaseRewardEnabled: true,
  purchaseReferrerType: 'FIXED',
  purchaseReferrerAmount: 5,
  purchaseReferredType: 'PERCENTAGE',
  purchaseReferredAmount: 5,
  purchaseMinOrderAmount: 30 as number | null,
};

export const referralStats = {
  totalReferrals: 12,
  signupRewarded: 9,
  purchaseRewarded: 4,
  totalRewards: 21,
};

// ── Envoi d'e-mails ─────────────────────────────────────────────────────────

export const emailAudience = {
  total: users.filter((u) => u.role === 'USER').length,
  marketing: 4,
};

// ── Statistiques de visite ──────────────────────────────────────────────────
// Le site complet compte les pages vues dans sa base. Ici, un jeu de chiffres
// cohérent écrit à la main : des totaux par page, par pays, et une courbe
// quotidienne générée de façon déterministe (pas de hasard, le rendu doit
// être le même à chaque build).

const PAGE_WEIGHTS: { path: string; weight: number; duration: number }[] = [
  { path: '/', weight: 100, duration: 52 },
  { path: '/boutique', weight: 74, duration: 96 },
  { path: '/boutique/pochette-lin-brodee', weight: 41, duration: 128 },
  { path: '/boutique/coussin-patchwork', weight: 33, duration: 141 },
  { path: '/boutique/tote-bag-coton-naturel', weight: 29, duration: 112 },
  { path: '/a-propos', weight: 24, duration: 74 },
  { path: '/contact', weight: 19, duration: 63 },
  { path: '/boutique/paniere-lin-rangement', weight: 16, duration: 119 },
  { path: '/commande', weight: 11, duration: 185 },
  { path: '/compte/commandes', weight: 7, duration: 88 },
];

const COUNTRY_WEIGHTS: { country: string; weight: number }[] = [
  { country: 'FR', weight: 243 },
  { country: 'BE', weight: 31 },
  { country: 'CH', weight: 17 },
  { country: 'CA', weight: 9 },
  { country: 'LU', weight: 5 },
  { country: 'DE', weight: 4 },
];

/**
 * Courbe de fréquentation : une base qui monte doucement, un creux le
 * dimanche, une bosse le samedi. Déterministe, sans Math.random().
 */
function visitorsOn(dayIndex: number, weekday: number): number {
  const base = 14 + Math.round(dayIndex * 0.12);
  const weekly = [-3, 1, 2, 1, 3, 6, -4][weekday];
  const wave = Math.round(3 * Math.sin(dayIndex / 3.5));
  return Math.max(2, base + weekly + wave);
}

export type AnalyticsSnapshot = {
  totalViews: number;
  totalSessions: number;
  bounceRate: number;
  avgSessionDuration: number;
  avgPagesPerSession: number;
  topPages: { path: string; count: number }[];
  byCountry: { country: string; count: number }[];
  pageDurations: { path: string; avgDuration: number; views: number }[];
  trend: { label: string; views: number; visitors: number }[];
};

/** Les chiffres de fréquentation sur les N derniers jours. */
export function getAnalytics(period: number): AnalyticsSnapshot {
  const days = Array.from({ length: period }, (_, i) => {
    const date = new Date(
      DEMO_TODAY.getTime() - (period - 1 - i) * 24 * 3600 * 1000
    );
    const visitors = visitorsOn(i, date.getDay());
    return { date, visitors, views: Math.round(visitors * 2.6) };
  });

  const totalSessions = days.reduce((s, d) => s + d.visitors, 0);
  const totalViews = days.reduce((s, d) => s + d.views, 0);

  // La courbe est quotidienne jusqu'à 30 jours, hebdomadaire au-delà.
  const trend =
    period > 30
      ? Array.from({ length: Math.ceil(period / 7) }, (_, w) => {
          const slice = days.slice(w * 7, w * 7 + 7);
          return {
            label: slice[0].date.toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'short',
            }),
            views: slice.reduce((s, d) => s + d.views, 0),
            visitors: slice.reduce((s, d) => s + d.visitors, 0),
          };
        })
      : days.map((d) => ({
          label: d.date.toLocaleDateString(
            'fr-FR',
            period <= 7
              ? { weekday: 'short' }
              : { day: 'numeric', month: 'short' }
          ),
          views: d.views,
          visitors: d.visitors,
        }));

  const weightTotal = PAGE_WEIGHTS.reduce((s, p) => s + p.weight, 0);
  const topPages = PAGE_WEIGHTS.map((p) => ({
    path: p.path,
    count: Math.max(1, Math.round((totalViews * p.weight) / weightTotal)),
  }));

  const countryTotal = COUNTRY_WEIGHTS.reduce((s, c) => s + c.weight, 0);
  const byCountry = COUNTRY_WEIGHTS.map((c) => ({
    country: c.country,
    count: Math.max(1, Math.round((totalSessions * c.weight) / countryTotal)),
  }));

  const pageDurations = [...PAGE_WEIGHTS]
    .sort((a, b) => b.duration - a.duration)
    .slice(0, 8)
    .map((p) => ({
      path: p.path,
      avgDuration: p.duration,
      views: Math.max(1, Math.round((totalViews * p.weight) / weightTotal)),
    }));

  return {
    totalViews,
    totalSessions,
    bounceRate: 46,
    avgSessionDuration: 134,
    avgPagesPerSession: Math.round((totalViews / totalSessions) * 10) / 10,
    topPages,
    byCountry,
    pageDurations,
    trend,
  };
}

/** Les commandes payées de la période, pour les statistiques de promotions. */
export function paidOrdersSince(period: number): Order[] {
  const start = new Date(DEMO_TODAY.getTime() - period * 24 * 3600 * 1000);
  return orders.filter(
    (o) => o.paymentStatus === 'PAID' && o.createdAt >= start
  );
}

// ── Tableau de bord ─────────────────────────────────────────────────────────

export function getDashboard() {
  const startOfMonth = new Date(
    DEMO_TODAY.getFullYear(),
    DEMO_TODAY.getMonth(),
    1
  );
  const ofMonth = orders.filter((o) => o.createdAt >= startOfMonth);

  return {
    pendingOrders: orders.filter((o) => o.status === 'PENDING').length,
    pendingReviews: adminReviews.filter((r) => !r.approved).length,
    activeProducts: products.filter((p) => p.active).length,
    revenueMonth: ofMonth
      .filter((o) => o.status === 'DELIVERED' || o.status === 'SHIPPED')
      .reduce((s, o) => s + o.total, 0),
    ordersMonth: ofMonth.length,
    recentOrders: orders.slice(0, 6),
  };
}
