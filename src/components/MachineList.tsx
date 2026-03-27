'use client';

import { Machine } from '@/lib/types';
import MachineRow from './MachineRow';

interface MachineListProps {
  machines: Machine[];
}

const MAX_DISPLAY = 50;

export default function MachineList({ machines }: MachineListProps) {
  const displayed = machines.slice(0, MAX_DISPLAY);
  const hasMore = machines.length > MAX_DISPLAY;

  if (machines.length === 0) {
    return (
      <div className="text-center py-16">
        <svg className="w-12 h-12 mx-auto text-text-muted mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-text-muted text-sm">Žiadne stroje nezodpovedajú filtrom</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="hidden md:grid grid-cols-[140px_1fr_160px_100px_auto] gap-4 px-4 py-2 text-xs text-text-muted font-medium uppercase tracking-wider">
        <span>Inv. číslo</span>
        <span>Model / Typ</span>
        <span>Lokalita</span>
        <span>Výška</span>
        <span className="justify-self-end">Status</span>
      </div>
      {/* Rows */}
      <div className="space-y-2">
        {displayed.map(m => (
          <MachineRow key={m.id} machine={m} />
        ))}
      </div>
      {/* More indicator */}
      {hasMore && (
        <div className="text-center py-6">
          <p className="text-sm text-text-muted">
            Zobrazených <span className="font-mono text-mateco-red">{MAX_DISPLAY}</span> z{' '}
            <span className="font-mono text-mateco-red">{machines.length}</span> strojov.{' '}
            Použite vyhľadávanie pre presnejšie výsledky.
          </p>
        </div>
      )}
    </div>
  );
}
