import { currentUserId, users } from '@/content/admin';
import UsersClient from '@/components/admin/UsersClient';

export const metadata = { title: 'Utilisateurs' };

export default function AdminUtilisateursPage() {
  const adminCount = users.filter((u) => u.role === 'ADMIN').length;
  const userCount = users.filter((u) => u.role === 'USER').length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Utilisateurs</h1>
        <p className="mt-1 text-gray-500">
          {users.length} compte{users.length > 1 ? 's' : ''} · {adminCount}{' '}
          admin{adminCount > 1 ? 's' : ''} · {userCount} client
          {userCount > 1 ? 's' : ''}
        </p>
      </div>

      <UsersClient users={users} currentUserId={currentUserId} />
    </div>
  );
}
