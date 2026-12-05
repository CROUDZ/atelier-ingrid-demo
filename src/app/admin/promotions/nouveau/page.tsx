import type { Metadata } from 'next';
import PromoCodeForm from '@/components/admin/PromoCodeForm';

export const metadata: Metadata = { title: 'Nouveau code promo' };

export default function NouveauPromoPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Nouveau code promo
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Configurez un code de réduction pour vos clients.
        </p>
      </div>
      <PromoCodeForm />
    </div>
  );
}
