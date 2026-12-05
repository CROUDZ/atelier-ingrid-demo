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

// ── Administration ──────────────────────────────────────────────────────────
// Ce que la base de données du site complet contient, et que la démonstration
// écrit en dur dans src/content/admin.ts.

export type OrderStatus =
  'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export type OrderItem = {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  firstName: string;
  lastName: string;
  guestEmail: string | null;
  phone: string | null;
  address: string;
  postalCode: string;
  city: string;
  notes: string | null;
  status: OrderStatus;
  paymentStatus: 'PAID' | 'PENDING' | 'REFUNDED';
  paymentMethod: 'stripe' | 'paypal' | 'alma';
  total: number;
  discountAmount: number | null;
  promoCode: string | null;
  trackingNumber: string | null;
  carrier: string | null;
  labelUrl: string | null;
  parcelPoint: string | null;
  items: OrderItem[];
  createdAt: Date;
};

export type ReturnStatus =
  'PENDING' | 'APPROVED' | 'REJECTED' | 'LABEL_SENT' | 'RECEIVED' | 'REFUNDED';

export type ReturnRequest = {
  id: string;
  orderId: string;
  status: ReturnStatus;
  reason: string;
  adminNote: string | null;
  returnCarrier: string | null;
  returnTrackingNumber: string | null;
  returnLabelUrl: string | null;
  refundId: string | null;
  createdAt: Date;
};

export type PromoCode = {
  id: string;
  code: string;
  description: string | null;
  type: 'PERCENTAGE' | 'FIXED';
  value: number;
  minOrderAmount: number | null;
  maxUses: number | null;
  usedCount: number;
  expiresAt: Date | null;
  active: boolean;
  createdAt: Date;
};

export type AdminUser = {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  role: 'USER' | 'ADMIN';
  emailVerified: Date | null;
  createdAt: Date;
  ordersCount: number;
};

export type RequestStatus =
  'NEW' | 'REVIEWING' | 'ACCEPTED' | 'DECLINED' | 'COMPLETED';

export type RequestMessage = {
  id: string;
  content: string;
  isAdmin: boolean;
  createdAt: string;
};

export type CustomRequest = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  status: RequestStatus;
  description: string;
  imageUrl: string | null;
  createdAt: string;
  messages: RequestMessage[];
};
