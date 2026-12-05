'use client';

import { useState } from 'react';
import {
  HiOutlineShieldCheck,
  HiOutlineUser,
  HiOutlineTrash,
  HiOutlinePencil,
  HiOutlineX,
  HiOutlineCheck,
} from 'react-icons/hi';
import { formatDate } from '@/lib/utils';
import { useDemoWrite } from '@/lib/stores/demoStore';
import type { AdminUser } from '@/types';

type EditForm = {
  name: string;
  email: string;
  phone: string;
  role: 'USER' | 'ADMIN';
};

function EditModal({
  user,
  onClose,
}: {
  user: AdminUser;
  onClose: () => void;
}) {
  const refuse = useDemoWrite((s) => s.refuse);
  const [form, setForm] = useState<EditForm>({
    name: user.name ?? '',
    email: user.email,
    phone: user.phone ?? '',
    role: user.role,
  });

  function set(field: keyof EditForm, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    refuse(`Enregistrer le compte de ${form.email}`);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <h2 className="font-semibold text-gray-900">
            Modifier l&apos;utilisateur
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
            aria-label="Fermer"
          >
            <HiOutlineX className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500">
              Nom complet
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Nom de l'utilisateur"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 transition focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500">
              Adresse email <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 transition focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500">
              Téléphone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => set('phone', e.target.value)}
              placeholder="Ex : 06 12 34 56 78"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-300 transition focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500">
              Rôle
            </label>
            <select
              value={form.role}
              onChange={(e) => set('role', e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 transition focus:border-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal/20"
            >
              <option value="USER">Client</option>
              <option value="ADMIN">Administrateur</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-charcoal py-2.5 text-sm font-medium text-white transition-colors hover:bg-brown"
            >
              <HiOutlineCheck className="h-4 w-4" />
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function UsersClient({
  users,
  currentUserId,
}: {
  users: AdminUser[];
  currentUserId: string;
}) {
  const refuse = useDemoWrite((s) => s.refuse);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);

  return (
    <>
      {editingUser && (
        <EditModal user={editingUser} onClose={() => setEditingUser(null)} />
      )}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                {[
                  'Utilisateur',
                  'Téléphone',
                  'Rôle',
                  'Email vérifié',
                  'Commandes',
                  'Inscrit le',
                ].map((head) => (
                  <th
                    key={head}
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500"
                  >
                    {head}
                  </th>
                ))}
                <th className="px-6 py-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => {
                const isSelf = user.id === currentUserId;

                return (
                  <tr
                    key={user.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {user.name ?? '-'}
                        {isSelf && (
                          <span className="ml-2 text-xs text-gray-400">
                            (vous)
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-400">
                        {user.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-xs text-gray-500">
                      {user.phone ?? <span className="text-gray-300">-</span>}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                          user.role === 'ADMIN'
                            ? 'border-amber-200 bg-amber-50 text-amber-700'
                            : 'border-gray-200 bg-gray-50 text-gray-500'
                        }`}
                      >
                        {user.role === 'ADMIN' ? (
                          <HiOutlineShieldCheck className="h-3.5 w-3.5" />
                        ) : (
                          <HiOutlineUser className="h-3.5 w-3.5" />
                        )}
                        {user.role === 'ADMIN' ? 'Administrateur' : 'Client'}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      {user.emailVerified ? (
                        <span className="inline-flex items-center gap-1 text-xs text-green-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                          Oui
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                          Non
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {user.ordersCount}
                    </td>

                    <td className="px-6 py-4 text-xs text-gray-400">
                      {formatDate(user.createdAt)}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setEditingUser(user)}
                          title="Modifier"
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-blue-50 hover:text-blue-600"
                        >
                          <HiOutlinePencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() =>
                            refuse(
                              `Supprimer le compte de ${user.name ?? user.email}`
                            )
                          }
                          disabled={isSelf}
                          title="Supprimer le compte"
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <HiOutlineTrash className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
