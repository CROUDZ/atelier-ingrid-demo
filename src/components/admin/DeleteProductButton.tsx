'use client';

import { useDemoWrite } from '@/lib/stores/demoStore';

type Props = { productName: string };

export default function DeleteProductButton({ productName }: Props) {
  const refuse = useDemoWrite((s) => s.refuse);

  return (
    <button
      onClick={() => refuse(`Supprimer « ${productName} »`)}
      className="text-sm font-medium text-red-500 hover:text-red-700"
    >
      Supprimer
    </button>
  );
}
