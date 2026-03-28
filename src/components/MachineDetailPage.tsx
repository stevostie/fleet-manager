'use client';

import { useParams } from 'next/navigation';
import TopBar from './TopBar';
import MachineDetail from './MachineDetail';
import { useData } from '@/lib/DataContext';

export default function MachineDetailPage() {
  const params = useParams();
  const machineId = parseInt(params.id as string, 10);
  const { machines, getMachine, getInspections, getIncidents } = useData();

  const machine = getMachine(machineId);

  if (!machine) {
    return (
      <>
        <TopBar totalMachines={machines.length} />
        <main className="max-w-5xl mx-auto px-4 py-16 text-center">
          <p className="text-text-muted">Stroj sa nenašiel</p>
        </main>
      </>
    );
  }

  const inspections = getInspections(machine.id);
  const incidents = getIncidents(machine.id);

  return (
    <>
      <TopBar totalMachines={machines.length} />
      <main className="max-w-5xl mx-auto px-4 py-6">
        <MachineDetail
          machine={machine}
          inspections={inspections}
          incidents={incidents}
        />
      </main>
    </>
  );
}
