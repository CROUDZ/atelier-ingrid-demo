// Types du catalogue, partagés entre le contenu (src/content/catalogue.ts)
// et les composants. Sur le site complet, ils décrivent ce que renvoie la
// base de données ; ici, ce que contient le catalogue écrit en dur.

export type ProductImage = {
  id: string;
  url: string;
  alt: string | null;
  position: number;
  productId: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice: number | null;
  images: ProductImage[];
  category: Category | null;
  categoryId: string | null;
  /** Nombre de pièces disponibles. 0 et `isOnDemand` faux = plus disponible. */
  stock: number;
  /** Cousue à la commande : pas de stock, mais toujours commandable. */
  isOnDemand: boolean;
  leadTime: string | null;
  materials: string | null;
  dimensions: string | null;
  featured: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type Review = {
  id: string;
  userId: string;
  productId: string | null;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: Date;
  user?: { name: string | null };
  product?: { name: string } | null;
};

/** Panier, gardé dans le navigateur (src/lib/stores/cartStore.ts). */
export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  slug: string;
};
