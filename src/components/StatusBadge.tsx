import { MachineStatus, STATUS_LABELS } from '@/lib/types';

const statusStyles: Record<MachineStatus, { dot: string; bg: string; text: string }> = {
  available: { dot: 'bg-success', bg: 'bg-success/10', text: 'text-success' },
  rented: { dot: 'bg-info', bg: 'bg-info/10', text: 'text-info' },
  service: { dot: 'bg-warning', bg: 'bg-warning/10', text: 'text-warning' },
  decommissioned: { dot: 'bg-text-muted', bg: 'bg-text-muted/10', text: 'text-text-muted' },
};

export default function StatusBadge({ status }: { status: MachineStatus }) {
  const s = statusStyles[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {STATUS_LABELS[status]}
    </span>
  );
}
