'use client';

import { Machine } from '@/lib/types';

interface StatsBarProps {
  machines: Machine[];
  activeFilter: string | null;
  onFilterChange: (filter: string | null) => void;
}

export default function StatsBar({ machines, activeFilter, onFilterChange }: StatsBarProps) {
  const total = machines.length;
  const available = machines.filter(m => m.status === 'available').length;
  const rented = machines.filter(m => m.status === 'rented').length;
  const service = machines.filter(m => m.status === 'service').length;

  const today = new Date();
  const in30Days = new Date(today);
  in30Days.setDate(in30Days.getDate() + 30);
  const stkSoon = machines.filter(m => {
    const next = new Date(m.next_inspection_date);
    return next <= in30Days;
  }).length;

  const stats = [
    { key: null, label: 'Celkom', value: total, color: 'text-text', bgActive: 'bg-text/10', border: 'border-text/20' },
    { key: 'available', label: 'K dispozícii', value: available, color: 'text-success', bgActive: 'bg-success/10', border: 'border-success/20' },
    { key: 'rented', label: 'Vypožičané', value: rented, color: 'text-info', bgActive: 'bg-info/10', border: 'border-info/20' },
    { key: 'service', label: 'V servise', value: service, color: 'text-warning', bgActive: 'bg-warning/10', border: 'border-warning/20' },
    { key: 'stk', label: 'Blíži sa STK', value: stkSoon, color: 'text-danger', bgActive: 'bg-danger/10', border: 'border-danger/20' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {stats.map(s => {
        const isActive = activeFilter === s.key;
        return (
          <button
            key={s.key ?? 'all'}
            onClick={() => onFilterChange(isActive ? null : s.key)}
            className={`rounded-xl border p-4 text-left transition-all hover:scale-[1.02] ${
              isActive
                ? `${s.bgActive} ${s.border} border`
                : 'bg-bg-surface border-border hover:border-border'
            }`}
          >
            <p className="text-xs text-text-muted mb-1">{s.label}</p>
            <p className={`text-2xl font-bold font-mono ${s.color}`}>{s.value}</p>
          </button>
        );
      })}
    </div>
  );
}
