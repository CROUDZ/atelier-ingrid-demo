// Catalogue de la démonstration.
//
// Le vrai site lit ses produits, ses catégories et ses avis dans une base de
// données administrable. Cette version de démonstration n'a pas de base : le
// catalogue est écrit ici, en dur, et tout est fictif (pièces, prix, avis).

import type { Category, Product, ProductImage, Review } from '@/types';

export const categories: Category[] = [
  {
    id: 'cat-sacs',
    name: 'Sacs & pochettes',
    slug: 'sacs-pochettes',
    order: 1,
  },
  { id: 'cat-accessoires', name: 'Accessoires', slug: 'accessoires', order: 2 },
  { id: 'cat-deco', name: 'Décoration', slug: 'decoration', order: 3 },
  {
    id: 'cat-enfants',
    name: 'Pour les petits',
    slug: 'pour-les-petits',
    order: 4,
  },
];

const categoryById = new Map(categories.map((c) => [c.id, c]));

// Date figée : le catalogue ne bouge pas, et le rendu reste identique entre
// le serveur et le navigateur.
const CATALOGUE_DATE = new Date('2026-09-01T09:00:00.000Z');

type ProductSeed = {
  slug: string;
  name: string;
  categoryId: string;
  description: string;
  price: number;
  salePrice?: number;
  stock?: number;
  isOnDemand?: boolean;
  featured?: boolean;
  leadTime: string;
  materials: string;
  dimensions: string;
  // Photos de la pièce, rangées sous public/produits/. Sans photo, le site
  // affiche un échantillon de tissu dessiné
  // (src/components/atelier/FabricSwatch.tsx).
  photos?: { file: string; alt: string }[];
};

const seeds: ProductSeed[] = [
  {
    slug: 'pochette-lin-brodee',
    name: 'Pochette en lin brodée',
    categoryId: 'cat-sacs',
    description:
      'Une pochette en lin naturel, brodée à la main de motifs floraux. Doublée en coton, fermée par un zip assorti. Elle se glisse dans un sac ou se porte seule, le soir venu.',
    price: 35,
    stock: 3,
    featured: true,
    leadTime: '3 à 5 jours ouvrés',
    materials: 'Lin lavé, fil de coton, doublure coton',
    dimensions: '20 × 15 cm',
    photos: [
      {
        file: 'pochette-lin-brodee-1.jpg',
        alt: 'Pochette en lin naturel brodée d’abeilles, fermée par un zip.',
      },
      {
        file: 'pochette-lin-brodee-2.jpg',
        alt: 'Deux mains tiennent la pochette ouverte sur sa broderie florale.',
      },
    ],
  },
  {
    slug: 'tote-bag-coton-naturel',
    name: 'Tote bag en coton épais',
    categoryId: 'cat-sacs',
    description:
      "Un grand cabas en toile de coton épaisse, coutures rabattues et anses renforcées. Il supporte le marché du samedi, les cahiers de la semaine et le sable de l'été.",
    price: 42,
    stock: 2,
    featured: true,
    leadTime: '5 à 7 jours ouvrés',
    materials: 'Toile de coton 340 g, fil polycoton',
    dimensions: '38 × 42 cm, anses 30 cm',
    photos: [
      {
        file: 'tote-bag-coton-naturel-1.jpg',
        alt: 'Cabas en toile de coton écrue, posé à plat, anses vers le haut.',
      },
      {
        file: 'tote-bag-coton-naturel-2.jpg',
        alt: 'Détail de la sangle d’une anse et de la couture rabattue du bord.',
      },
    ],
  },
  {
    slug: 'coussin-patchwork',
    name: 'Coussin patchwork',
    categoryId: 'cat-deco',
    description:
      "Une housse de coussin assemblée à partir de chutes de tissus gardées à l'atelier. Chaque exemplaire est différent : les tissus sont choisis au moment de la commande.",
    price: 55,
    isOnDemand: true,
    featured: true,
    leadTime: '1 à 2 semaines',
    materials: 'Coton, lin, tissus chinés',
    dimensions: '45 × 45 cm, housse seule',
    photos: [
      {
        file: 'coussin-patchwork-1.jpg',
        alt: 'Coussin crème aux tissus terracotta appliqués, posé sur une malle.',
      },
      {
        file: 'coussin-patchwork-2.jpg',
        alt: 'Gros plan sur des chutes de tissus cousues les unes aux autres.',
      },
    ],
  },
  {
    slug: 'trousse-toilette-toile',
    name: 'Trousse de toilette doublée',
    categoryId: 'cat-accessoires',
    description:
      'Une trousse spacieuse, doublée d’une toile enduite qui se nettoie d’un coup d’éponge. Fermeture à glissière robuste et fond plat pour qu’elle tienne debout.',
    price: 28,
    stock: 5,
    leadTime: '3 à 4 jours ouvrés',
    materials: 'Coton imprimé, doublure enduite',
    dimensions: '22 × 12 × 8 cm',
    photos: [
      {
        file: 'trousse-toilette-toile-1.jpg',
        alt: 'Trousse à fond plat en toile imprimée de feuillages, fermée par une glissière.',
      },
    ],
  },
  {
    slug: 'sac-a-tarte-reversible',
    name: 'Sac à tarte réversible',
    categoryId: 'cat-accessoires',
    description:
      'Deux tissus, deux ambiances : le sac se retourne selon l’envie. Il tient le plat à plat et se ferme par deux anses en bois.',
    price: 32,
    stock: 4,
    leadTime: '4 à 6 jours ouvrés',
    materials: 'Coton enduit, anses en hêtre',
    dimensions: 'Plats jusqu’à 32 cm',
    photos: [
      {
        file: 'sac-a-tarte-reversible-1.jpg',
        alt: 'Un linge à rayures rouges rabattu sur un plat à tarte, prêt à être emporté.',
      },
    ],
  },
  {
    slug: 'chouchous-coton-lot-3',
    name: 'Chouchous en coton, lot de 3',
    categoryId: 'cat-accessoires',
    description:
      'Trois chouchous cousus dans des chutes de coton, élastique souple, bien fronçés. Les tissus varient d’un lot à l’autre.',
    price: 14,
    salePrice: 11,
    stock: 12,
    leadTime: '2 à 3 jours ouvrés',
    materials: 'Coton, élastique gainé',
    dimensions: 'Taille unique',
    photos: [
      {
        file: 'chouchous-coton-lot-3-1.jpg',
        alt: 'Trois chouchous en coton fleuri, vert, écru et rose, posés côte à côte.',
      },
      {
        file: 'chouchous-coton-lot-3-2.jpg',
        alt: 'Une pile de chouchous dans des tissus de couleurs différentes.',
      },
    ],
  },
  {
    slug: 'bavoir-serviette-brodes',
    name: 'Bavoir et serviette brodés',
    categoryId: 'cat-enfants',
    description:
      'Un duo pour la cantine : bavoir à pressions et serviette élastiquée, brodés au prénom de l’enfant. Le prénom est demandé après la commande.',
    price: 24,
    isOnDemand: true,
    leadTime: '1 semaine',
    materials: 'Éponge de coton, biais coton',
    dimensions: 'Bavoir 24 × 30 cm, serviette 35 × 35 cm',
    photos: [
      {
        file: 'bavoir-serviette-brodes-1.jpg',
        alt: 'Broderie fleurie ton sur ton sur un tissu écru, à côté d’un biais ourlé.',
      },
    ],
  },
  {
    slug: 'paniere-lin-rangement',
    name: 'Panière en lin',
    categoryId: 'cat-deco',
    description:
      'Une panière souple qui tient debout toute seule, pour les pelotes, les jouets ou le linge à repriser. Bord rabattable pour régler la hauteur.',
    price: 38,
    isOnDemand: true,
    featured: true,
    leadTime: '1 à 2 semaines',
    materials: 'Lin épais, entoilage, fond cartonné',
    dimensions: '30 × 30 × 28 cm',
    photos: [
      {
        file: 'paniere-lin-rangement-1.jpg',
        alt: 'Panière en lin écru à bord rabattu, tenue par deux poignées en bois.',
      },
    ],
  },
];

function toImages(slug: string, photos: ProductSeed['photos']): ProductImage[] {
  return (photos ?? []).map((photo, i) => ({
    id: `${slug}-img-${i + 1}`,
    url: `/produits/${photo.file}`,
    alt: photo.alt,
    position: i,
    productId: slug,
  }));
}

export const products: Product[] = seeds.map((s) => ({
  id: s.slug,
  name: s.name,
  slug: s.slug,
  description: s.description,
  price: s.price,
  salePrice: s.salePrice ?? null,
  images: toImages(s.slug, s.photos),
  category: categoryById.get(s.categoryId) ?? null,
  categoryId: s.categoryId,
  stock: s.stock ?? 0,
  isOnDemand: s.isOnDemand ?? false,
  leadTime: s.leadTime,
  materials: s.materials,
  dimensions: s.dimensions,
  featured: s.featured ?? false,
  active: true,
  createdAt: CATALOGUE_DATE,
  updatedAt: CATALOGUE_DATE,
}));

export function getProducts(categorySlug?: string): Product[] {
  if (!categorySlug) return products;
  return products.filter((p) => p.category?.slug === categorySlug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(limit = 3): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.categoryId === product.categoryId
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.categoryId !== product.categoryId
  );
  return [...sameCategory, ...others].slice(0, limit);
}

// ── Avis clients ────────────────────────────────────────────────────────────
// Fictifs eux aussi : sur le vrai site, ils sont déposés par les clientes
// puis validés depuis l'administration.

export const reviews: Review[] = [
  {
    id: 'avis-1',
    userId: 'cliente-1',
    productId: 'pochette-lin-brodee',
    rating: 5,
    comment:
      'La broderie est d’une finesse remarquable, et la doublure est cousue aussi proprement que l’extérieur. On sent la pièce faite à la main.',
    approved: true,
    createdAt: new Date('2026-08-12T10:00:00.000Z'),
    user: { name: 'Camille R.' },
    product: { name: 'Pochette en lin brodée' },
  },
  {
    id: 'avis-2',
    userId: 'cliente-2',
    productId: 'tote-bag-coton-naturel',
    rating: 5,
    comment:
      'Je l’utilise tous les jours depuis six mois, les anses n’ont pas bougé d’un fil. J’en ai recommandé un pour ma sœur.',
    approved: true,
    createdAt: new Date('2026-07-30T10:00:00.000Z'),
    user: { name: 'Hélène M.' },
    product: { name: 'Tote bag en coton épais' },
  },
  {
    id: 'avis-3',
    userId: 'cliente-3',
    productId: 'coussin-patchwork',
    rating: 5,
    comment:
      'J’ai envoyé une photo de mon canapé, les tissus ont été choisis en fonction. Le résultat est exactement ce que j’espérais.',
    approved: true,
    createdAt: new Date('2026-07-05T10:00:00.000Z'),
    user: { name: 'Sophie D.' },
    product: { name: 'Coussin patchwork' },
  },
  {
    id: 'avis-4',
    userId: 'cliente-4',
    productId: 'trousse-toilette-toile',
    rating: 4,
    comment:
      'Très belle finition et la doublure se nettoie vraiment d’un coup d’éponge. Je l’aurais aimée un centimètre plus haute.',
    approved: true,
    createdAt: new Date('2026-06-18T10:00:00.000Z'),
    user: { name: 'Nadia B.' },
    product: { name: 'Trousse de toilette doublée' },
  },
];

export function getApprovedReviews(limit = 3): Review[] {
  return reviews.filter((r) => r.approved).slice(0, limit);
}

export function getProductReviews(productId: string): Review[] {
  return reviews.filter((r) => r.approved && r.productId === productId);
}
