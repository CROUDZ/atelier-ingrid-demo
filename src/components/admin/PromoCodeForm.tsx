'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDemoWrite } from '@/lib/stores/demoStore';
import type { PromoCode } from '@/types';

type Props = { initial?: PromoCode };

export default function PromoCodeForm({ initial }: Props) {
  const router = useRouter();
  const refuse = useDemoWrite((s) => s.refuse);
  const isEdit = Boolean(initial);

  const [form, setForm] = useState({
    code: initial?.code ?? '',
    description: initial?.description ?? '',
    type: initial?.type ?? 'PERCENTAGE',
    value: initial ? String(initial.value) : '',
    minOrderAmount: initial?.minOrderAmount
      ? String(initial.minOrderAmount)
      : '',
    maxUses: initial?.maxUses ? String(initial.maxUses) : '',
    expiresAt: initial?.expiresAt
      ? initial.expiresAt.toISOString().slice(0, 16)
      : '',
    active: initial?.active ?? true,
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const code = form.code.toUpperCase() || 'ce code';
    refuse(isEdit ? `Mettre à jour ${code}` : `Créer le code ${code}`);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Code promo <span className="text-red-500">*</span>
        </label>
        <input
          name="code"
          value={form.code}
          onChange={handleChange}
          required
          placeholder="NOEL20"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 font-mono text-sm uppercase tracking-wider focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
          style={{ textTransform: 'uppercase' }}
        />
        <p className="mt-1 text-xs text-gray-400">
          Majuscules, chiffres, tirets et underscores uniquement.
        </p>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Description (optionnel)
        </label>
        <input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Code de bienvenue - 10% de réduction"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Type de réduction <span className="text-red-500">*</span>
          </label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
          >
            <option value="PERCENTAGE">Pourcentage (%)</option>
            <option value="FIXED">Montant fixe (€)</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Valeur <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              name="value"
              type="number"
              min="0"
              max={form.type === 'PERCENTAGE' ? '100' : undefined}
              step="0.01"
              value={form.value}
              onChange={handleChange}
              required
              placeholder={form.type === 'PERCENTAGE' ? '10' : '5.00'}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-10 text-sm focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
              {form.type === 'PERCENTAGE' ? '%' : '€'}
            </span>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Montant minimum de commande (optionnel)
        </label>
        <div className="relative max-w-xs">
          <input
            name="minOrderAmount"
            type="number"
            min="0"
            step="0.01"
            value={form.minOrderAmount}
            onChange={handleChange}
            placeholder="0.00"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-10 text-sm focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
            €
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-400">
          Laisser vide pour aucun minimum.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Nombre max d&apos;utilisations
          </label>
          <input
            name="maxUses"
            type="number"
            min="1"
            step="1"
            value={form.maxUses}
            onChange={handleChange}
            placeholder="Illimité"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Date d&apos;expiration
          </label>
          <input
            name="expiresAt"
            type="datetime-local"
            value={form.expiresAt}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          id="active"
          name="active"
          type="checkbox"
          checked={form.active}
          onChange={handleChange}
          className="h-4 w-4 rounded accent-charcoal"
        />
        <label htmlFor="active" className="text-sm font-medium text-gray-700">
          Code actif (utilisable immédiatement)
        </label>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          className="rounded-lg bg-charcoal px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brown"
        >
          {isEdit ? 'Mettre à jour' : 'Créer le code'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2.5 text-sm text-gray-500 transition-colors hover:text-gray-800"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
