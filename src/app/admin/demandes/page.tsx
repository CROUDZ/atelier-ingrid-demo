import { customRequests } from '@/content/admin';
import DemandesClient from '@/components/admin/DemandesClient';

export const metadata = { title: 'Demandes' };

export default function AdminDemandesPage() {
  return <DemandesClient requests={customRequests} />;
}
