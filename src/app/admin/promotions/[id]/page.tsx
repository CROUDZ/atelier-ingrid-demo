import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { promoCodes } from '@/content/admin';
import PromoCodeForm from '@/components/admin/PromoCodeForm';

export const metadata: Metadata = { title: 'Modifier le code promo' };

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return promoCodes.map((c) => ({ id: c.id }));
}

export default async function EditPromoPage({ params }: Props) {
  const { id } = await params;
  const promo = promoCodes.find((c) => c.id === id);
  if (!promo) notFound();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Modifier{' '}
          <span className="font-mono tracking-widest">{promo.code}</span>
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Utilisé {promo.usedCount} fois
          {promo.maxUses ? ` sur ${promo.maxUses} autorisés` : ''}.
        </p>
      </div>
      <PromoCodeForm initial={promo} />
    </div>
  );
}
