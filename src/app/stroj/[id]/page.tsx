import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import MachineDetail from '@/components/MachineDetail';
import { machines, getMachineById, getInspectionsForMachine, getIncidentsForMachine } from '@/lib/seed';

interface PageProps {
  params: { id: string };
}

export default function MachineDetailPage({ params }: PageProps) {
  const machineId = parseInt(params.id, 10);
  const machine = getMachineById(machineId);

  if (!machine) {
    notFound();
  }

  const inspections = getInspectionsForMachine(machine.id);
  const incidents = getIncidentsForMachine(machine.id);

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

export function generateStaticParams() {
  return machines.map(m => ({ id: String(m.id) }));
}
