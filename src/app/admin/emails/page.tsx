'use client';

import { useState } from 'react';
import {
  HiOutlineMail,
  HiOutlineUsers,
  HiOutlineSpeakerphone,
} from 'react-icons/hi';
import { emailAudience } from '@/content/admin';
import { useDemoWrite } from '@/lib/stores/demoStore';

type EmailType = 'personal' | 'marketing' | 'all';

const TYPES: {
  value: EmailType;
  label: string;
  desc: string;
  icon: React.ElementType;
}[] = [
  {
    value: 'personal',
    label: 'Email personnalisé',
    desc: 'Envoyer un email à une adresse précise',
    icon: HiOutlineMail,
  },
  {
    value: 'marketing',
    label: 'Email promotionnel',
    desc: 'Envoyé uniquement aux abonnés aux emails promo',
    icon: HiOutlineSpeakerphone,
  },
  {
    value: 'all',
    label: 'Email à tous',
    desc: 'Envoyé à l’ensemble des utilisateurs inscrits',
    icon: HiOutlineUsers,
  },
];

export default function AdminEmailsPage() {
  const refuse = useDemoWrite((s) => s.refuse);
  const [type, setType] = useState<EmailType>('personal');
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    refuse(
      type === 'personal'
        ? `Envoyer cet email à ${to}`
        : type === 'marketing'
          ? `Envoyer cet email à ${emailAudience.marketing} abonnés`
          : `Envoyer cet email à ${emailAudience.total} utilisateurs`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-charcoal">Emails</h1>
        <p className="mt-1 text-sm text-text-muted">
          Envoyez des emails à vos clientes depuis l&apos;espace admin.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-white p-5">
          <p className="mb-1 text-xs uppercase tracking-widest text-text-light">
            Utilisateurs total
          </p>
          <p className="text-3xl font-light text-charcoal">
            {emailAudience.total}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-white p-5">
          <p className="mb-1 text-xs uppercase tracking-widest text-text-light">
            Abonnés promo
          </p>
          <p className="text-3xl font-light text-charcoal">
            {emailAudience.marketing}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {TYPES.map(({ value, label, desc, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setType(value)}
            className={`rounded-2xl border p-4 text-left transition-colors ${
              type === value
                ? 'border-charcoal bg-charcoal text-linen'
                : 'border-border bg-white hover:border-charcoal/40'
            }`}
          >
            <Icon
              className={`mb-2 h-5 w-5 ${type === value ? 'text-linen' : 'text-text-muted'}`}
            />
            <p
              className={`text-sm font-medium ${type === value ? 'text-linen' : 'text-charcoal'}`}
            >
              {label}
            </p>
            <p
              className={`mt-0.5 text-xs ${type === value ? 'text-linen/70' : 'text-text-light'}`}
            >
              {desc}
            </p>
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-border bg-white p-6"
      >
        <h2 className="text-base font-medium text-charcoal">
          {TYPES.find((t) => t.value === type)?.label}
        </h2>

        {type === 'personal' && (
          <div>
            <label className="mb-1.5 block text-xs text-text-light">
              Adresse email du destinataire
            </label>
            <input
              type="email"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              required
              placeholder="cliente@exemple.fr"
              className="w-full rounded-xl border border-border px-4 py-2.5 text-sm text-charcoal transition focus:border-charcoal focus:outline-none"
            />
          </div>
        )}

        {type !== 'personal' && (
          <p className="rounded-xl bg-linen px-4 py-3 text-xs text-text-muted">
            {type === 'marketing'
              ? `Cet email sera envoyé à ${emailAudience.marketing} abonnés aux emails promotionnels.`
              : `Cet email sera envoyé à ${emailAudience.total} utilisateurs (tous les comptes).`}
          </p>
        )}

        <div>
          <label className="mb-1.5 block text-xs text-text-light">Objet</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            placeholder="Nouveauté - Découvrez notre dernière création"
            className="w-full rounded-xl border border-border px-4 py-2.5 text-sm text-charcoal transition focus:border-charcoal focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-text-light">
            Corps du message
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={8}
            placeholder="Rédigez votre message ici…"
            className="w-full resize-none rounded-xl border border-border px-4 py-3 text-sm text-charcoal transition focus:border-charcoal focus:outline-none"
          />
        </div>

        <button type="submit" className="btn-primary px-6 py-3 text-sm">
          Envoyer
        </button>
      </form>
    </div>
  );
}
