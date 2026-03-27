import TopBar from '@/components/TopBar';
import Dashboard from '@/components/Dashboard';
import { machines } from '@/lib/seed';

export default function Home() {
  return (
    <>
      <TopBar totalMachines={machines.length} />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Dashboard />
      </main>
    </>
  );
}
