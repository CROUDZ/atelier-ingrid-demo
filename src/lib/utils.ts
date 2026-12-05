import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number | string): string {
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(num);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

// Libellés et couleurs des statuts, repris du site complet : l'administration
// de démonstration affiche les mêmes.

export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING: 'En attente',
  PROCESSING: 'En fabrication',
  SHIPPED: 'Expédiée',
  DELIVERED: 'Livrée',
  CANCELLED: 'Annulée',
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  PROCESSING: 'bg-blue-50 text-blue-700 border-blue-200',
  SHIPPED: 'bg-purple-50 text-purple-700 border-purple-200',
  DELIVERED: 'bg-green-50 text-green-700 border-green-200',
  CANCELLED: 'bg-red-50 text-red-700 border-red-200',
};

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  stripe: 'Carte bancaire',
  paypal: 'PayPal',
  alma: 'Paiement en 3 fois sans frais avec Alma',
};

export const RETURN_STATUS_LABELS: Record<string, string> = {
  PENDING: 'En attente',
  APPROVED: 'Accepté',
  REJECTED: 'Refusé',
  LABEL_SENT: 'Étiquette envoyée',
  RECEIVED: 'Colis reçu',
  REFUNDED: 'Remboursé',
};

export const RETURN_STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  APPROVED: 'bg-blue-50 text-blue-700 border-blue-200',
  REJECTED: 'bg-red-50 text-red-700 border-red-200',
  LABEL_SENT: 'bg-purple-50 text-purple-700 border-purple-200',
  RECEIVED: 'bg-orange-50 text-orange-700 border-orange-200',
  REFUNDED: 'bg-green-50 text-green-700 border-green-200',
};

export const REQUEST_STATUS_LABELS: Record<string, string> = {
  NEW: 'Nouvelle',
  REVIEWING: 'En examen',
  ACCEPTED: 'Acceptée',
  DECLINED: 'Refusée',
  COMPLETED: 'Terminée',
};
