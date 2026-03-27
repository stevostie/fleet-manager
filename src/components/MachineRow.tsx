import Link from 'next/link';
import { Machine } from '@/lib/types';
import StatusBadge from './StatusBadge';

export default function MachineRow({ machine }: { machine: Machine }) {
  return (
    <Link
      href={`/stroj/${machine.id}`}
      className="grid grid-cols-[1fr_1fr_auto] md:grid-cols-[140px_1fr_160px_100px_auto] gap-4 items-center px-4 py-3 bg-bg-surface border border-border rounded-xl hover:border-mateco-red/40 transition-all group"
    >
      <div>
        <span className="font-mono text-sm font-semibold text-mateco-red group-hover:text-mateco-red">
          {machine.inventory_no}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-text truncate">{machine.model}</p>
        <p className="text-xs text-text-muted truncate">{machine.type}</p>
      </div>
      <div className="hidden md:flex items-center gap-1.5 text-sm text-text-muted">
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="truncate">{machine.current_location}</span>
      </div>
      <div className="hidden md:block">
        <span className="text-sm font-mono text-text-muted">{machine.max_height_m} m</span>
      </div>
      <div className="justify-self-end">
        <StatusBadge status={machine.status} />
      </div>
    </Link>
  );
}
