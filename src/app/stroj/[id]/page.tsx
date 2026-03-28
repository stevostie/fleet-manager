import MachineDetailPage from '@/components/MachineDetailPage';
import { machines } from '@/lib/seed';

export default function Page() {
  return <MachineDetailPage />;
}

export function generateStaticParams() {
  return machines.map(m => ({ id: String(m.id) }));
}
