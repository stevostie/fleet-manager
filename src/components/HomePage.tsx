'use client';

import TopBar from './TopBar';
import Dashboard from './Dashboard';
import { useData } from '@/lib/DataContext';

export default function HomePage() {
  const { machines } = useData();
  return (
    <>
      <TopBar totalMachines={machines.length} />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Dashboard />
      </main>
    </>
  );
}
