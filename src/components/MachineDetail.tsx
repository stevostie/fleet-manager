'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Machine, Inspection, Incident } from '@/lib/types';
import StatusBadge from './StatusBadge';
import QRCode from './QRCode';
import InspectionTimeline from './InspectionTimeline';
import IncidentList from './IncidentList';

function formatDate(dateStr: string): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('sk-SK', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

interface MachineDetailProps {
  machine: Machine;
  inspections: Inspection[];
  incidents: Incident[];
}

export default function MachineDetail({ machine, inspections, incidents }: MachineDetailProps) {
  const [activeTab, setActiveTab] = useState<'inspections' | 'incidents'>('inspections');

  // Inspection alert
  const today = new Date();
  const nextInsp = new Date(machine.next_inspection_date);
  const daysUntil = Math.ceil((nextInsp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const inspectionWarning = daysUntil <= 30;

  const specs = [
    { label: 'Max. výška', value: `${machine.max_height_m} m`, icon: '↕' },
    { label: 'Nosnosť', value: `${machine.capacity_kg} kg`, icon: '⚖' },
    { label: 'Motohodiny', value: `${machine.operating_hours.toLocaleString('sk-SK')} h`, icon: '⏱' },
    { label: 'Lokalita', value: machine.current_location, icon: '📍' },
    { label: 'Posledná prehliadka', value: formatDate(machine.last_inspection_date), icon: '✓' },
    { label: 'Rok výroby', value: String(machine.year_manufactured), icon: '📅' },
  ];

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-mateco-red transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Späť na zoznam
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-lg font-bold text-mateco-red">{machine.inventory_no}</span>
            <StatusBadge status={machine.status} />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-text mb-1">{machine.model}</h1>
          <p className="text-text-muted">
            {machine.type} &middot; {machine.year_manufactured} &middot; SN: <span className="font-mono">{machine.serial_no}</span>
          </p>
          <p className="text-text-muted text-sm mt-1">
            {machine.manufacturer} &middot; {machine.power_source} &middot; {machine.weight_kg.toLocaleString('sk-SK')} kg
          </p>
        </div>
        <QRCode url={machine.qr_code_url} />
      </div>

      {/* Inspection Alert */}
      {inspectionWarning ? (
        <div className="flex items-center gap-3 p-4 bg-warning/10 border border-warning/20 rounded-xl">
          <svg className="w-5 h-5 text-warning flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <div>
            <p className="text-sm font-medium text-warning">
              Blíži sa prehliadka — {daysUntil <= 0 ? 'po termíne!' : `zostáva ${daysUntil} dní`}
            </p>
            <p className="text-xs text-text-muted">Ďalšia prehliadka: {formatDate(machine.next_inspection_date)}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/20 rounded-xl">
          <svg className="w-5 h-5 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm font-medium text-success">Prehliadka v poriadku</p>
            <p className="text-xs text-text-muted">Ďalšia prehliadka: {formatDate(machine.next_inspection_date)} (za {daysUntil} dní)</p>
          </div>
        </div>
      )}

      {/* Specs Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {specs.map(s => (
          <div key={s.label} className="p-4 bg-bg-surface border border-border rounded-xl">
            <p className="text-xs text-text-muted mb-1">{s.icon} {s.label}</p>
            <p className="text-lg font-semibold font-mono text-text">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div>
        <div className="flex gap-1 border-b border-border mb-4">
          <button
            onClick={() => setActiveTab('inspections')}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'inspections'
                ? 'border-mateco-red text-mateco-red'
                : 'border-transparent text-text-muted hover:text-text'
            }`}
          >
            Prehliadky
            <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-bg-surface">{inspections.length}</span>
          </button>
          <button
            onClick={() => setActiveTab('incidents')}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'incidents'
                ? 'border-mateco-red text-mateco-red'
                : 'border-transparent text-text-muted hover:text-text'
            }`}
          >
            Incidenty
            <span className={`ml-2 px-1.5 py-0.5 text-xs rounded-full ${
              incidents.length > 0 ? 'bg-danger/20 text-danger' : 'bg-bg-surface'
            }`}>{incidents.length}</span>
          </button>
        </div>

        {activeTab === 'inspections' ? (
          <InspectionTimeline inspections={inspections} />
        ) : (
          <IncidentList incidents={incidents} />
        )}
      </div>
    </div>
  );
}
