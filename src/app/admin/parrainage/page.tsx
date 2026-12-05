'use client';

import { useState } from 'react';
import { HiOutlineUsers, HiOutlineGift, HiOutlineSave } from 'react-icons/hi';
import { referralConfig, referralStats } from '@/content/admin';
import { useDemoWrite } from '@/lib/stores/demoStore';

type Config = typeof referralConfig;
type ConfigKey = keyof Config;

function RewardRow({
  label,
  typeKey,
  amountKey,
  config,
  onChange,
}: {
  label: string;
  typeKey: ConfigKey;
  amountKey: ConfigKey;
  config: Config;
  onChange: (k: ConfigKey, v: unknown) => void;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-border py-3 last:border-0">
      <span className="flex-1 text-sm text-charcoal">{label}</span>
      <select
        value={config[typeKey] as string}
        onChange={(e) => onChange(typeKey, e.target.value)}
        className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-charcoal"
      >
        <option value="PERCENTAGE">%</option>
        <option value="FIXED">€ fixe</option>
      </select>
      <input
        type="number"
        min={0}
        max={100}
        step={0.5}
        value={config[amountKey] as number}
        onChange={(e) => onChange(amountKey, parseFloat(e.target.value) || 0)}
        className="w-24 rounded-lg border border-border px-3 py-2 text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-charcoal"
      />
    </div>
  );
}

export default function AdminParrainagePage() {
  const refuse = useDemoWrite((s) => s.refuse);
  const [config, setConfig] = useState<Config>(referralConfig);

  const onChange = (k: ConfigKey, v: unknown) =>
    setConfig((c) => ({ ...c, [k]: v }));

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="mb-1 font-display text-3xl text-charcoal">Parrainage</h1>
        <p className="text-sm text-text-muted">
          Configuration des récompenses de parrainage.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          {
            label: 'Total parrainages',
            value: referralStats.totalReferrals,
            icon: HiOutlineUsers,
          },
          {
            label: 'Récomp. inscription',
            value: referralStats.signupRewarded,
            icon: HiOutlineGift,
          },
          {
            label: 'Récomp. achat',
            value: referralStats.purchaseRewarded,
            icon: HiOutlineGift,
          },
          {
            label: 'Codes émis',
            value: referralStats.totalRewards,
            icon: HiOutlineGift,
          },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <Icon className="mb-2 h-4 w-4 text-text-muted" />
            <p className="font-display text-2xl text-charcoal">{value}</p>
            <p className="mt-0.5 text-xs text-text-muted">{label}</p>
          </div>
        ))}
      </div>

      {/* Récompenses inscription */}
      <div className="rounded-2xl border border-border bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-medium text-charcoal">
              Récompenses à l&apos;inscription
            </h2>
            <p className="mt-0.5 text-xs text-text-muted">
              Codes promo générés quand un filleul crée un compte.
            </p>
          </div>
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={config.signupRewardEnabled}
              onChange={(e) =>
                onChange('signupRewardEnabled', e.target.checked)
              }
              className="peer sr-only"
            />
            <div className="h-6 w-10 rounded-full bg-border transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-charcoal peer-checked:after:translate-x-4" />
          </label>
        </div>

        <div
          className={
            config.signupRewardEnabled ? '' : 'pointer-events-none opacity-40'
          }
        >
          <RewardRow
            label="Pour le parrain"
            typeKey="signupReferrerType"
            amountKey="signupReferrerAmount"
            config={config}
            onChange={onChange}
          />
          <RewardRow
            label="Pour le filleul"
            typeKey="signupReferredType"
            amountKey="signupReferredAmount"
            config={config}
            onChange={onChange}
          />
        </div>
      </div>

      {/* Récompenses achat */}
      <div className="rounded-2xl border border-border bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-medium text-charcoal">
              Récompenses au premier achat
            </h2>
            <p className="mt-0.5 text-xs text-text-muted">
              Codes promo générés lors du premier achat payé du filleul.
            </p>
          </div>
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={config.purchaseRewardEnabled}
              onChange={(e) =>
                onChange('purchaseRewardEnabled', e.target.checked)
              }
              className="peer sr-only"
            />
            <div className="h-6 w-10 rounded-full bg-border transition-colors after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-charcoal peer-checked:after:translate-x-4" />
          </label>
        </div>

        <div
          className={
            config.purchaseRewardEnabled ? '' : 'pointer-events-none opacity-40'
          }
        >
          <RewardRow
            label="Pour le parrain"
            typeKey="purchaseReferrerType"
            amountKey="purchaseReferrerAmount"
            config={config}
            onChange={onChange}
          />
          <RewardRow
            label="Pour le filleul"
            typeKey="purchaseReferredType"
            amountKey="purchaseReferredAmount"
            config={config}
            onChange={onChange}
          />

          <div className="flex items-center gap-4 pt-3">
            <span className="flex-1 text-sm text-charcoal">
              Montant minimum de commande (€)
            </span>
            <input
              type="number"
              min={0}
              step={1}
              placeholder="Aucun"
              value={config.purchaseMinOrderAmount ?? ''}
              onChange={(e) =>
                onChange(
                  'purchaseMinOrderAmount',
                  e.target.value ? parseFloat(e.target.value) : null
                )
              }
              className="w-24 rounded-lg border border-border px-3 py-2 text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-charcoal"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => refuse('Enregistrer la configuration du parrainage')}
          className="flex items-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-sm text-linen transition-colors hover:bg-brown"
        >
          <HiOutlineSave className="h-4 w-4" />
          Enregistrer
        </button>
      </div>
    </div>
  );
}
