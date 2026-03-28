'use client';

import { useState } from 'react';
import type { IncidentSeverity } from '@/lib/types';
import { SEVERITY_LABELS } from '@/lib/types';

interface NewIncidentModalProps {
  machineId: number;
  onSave: (data: {
    machine_id: number;
    severity: IncidentSeverity;
    status: 'open';
    description: string;
    reported_by_name: string;
    reported_at: string;
    resolved_by_name: null;
    resolved_at: null;
    resolution_notes: null;
    photos: string[];
  }) => void;
  onClose: () => void;
}

const TECHNICIANS = ['Ján Novák', 'Peter Horváth', 'Martin Kováč', 'Tomáš Baláž', 'Michal Varga', 'Lukáš Tóth', 'Andrej Molnár', 'Juraj Szabó'];

const COMMON_ISSUES = [
  'Únik hydraulického oleja',
  'Nefunkčný koncový spínač',
  'Poškodené zábradlie koša',
  'Chybová hláška na displeji',
  'Opotrebované pneumatiky',
  'Nefunkčný klaksón',
  'Prasklá hydraulická hadica',
  'Korózia na podvozku',
  'Poškodený ovládací panel',
  'Nespoľahlivý štart motora',
  'Nefunkčný núdzový stop',
  'Opotrebované brzdové obloženie',
  'Netesnosť chladiaceho systému',
  'Poškodený bezpečnostný postroj',
  'Nefunkčné osvetlenie',
];

const severityColors: Record<IncidentSeverity, string> = {
  low: 'bg-success/20 text-success border-success/30',
  medium: 'bg-warning/20 text-warning border-warning/30',
  high: 'bg-danger/20 text-danger border-danger/30',
  critical: 'bg-danger/30 text-danger border-danger/50',
};

const severityInactive = 'bg-bg border-border text-text-muted';

export default function NewIncidentModal({ machineId, onSave, onClose }: NewIncidentModalProps) {
  const [severity, setSeverity] = useState<IncidentSeverity>('medium');
  const [description, setDescription] = useState('');
  const [reporter, setReporter] = useState(TECHNICIANS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    onSave({
      machine_id: machineId,
      severity,
      status: 'open',
      description: description.trim(),
      reported_by_name: reporter,
      reported_at: new Date().toISOString(),
      resolved_by_name: null,
      resolved_at: null,
      resolution_notes: null,
      photos: [],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-bg-surface border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-bg-surface rounded-t-2xl">
          <h2 className="text-lg font-semibold text-text">Nový incident</h2>
          <button onClick={onClose} className="text-text-muted hover:text-text">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs text-text-muted mb-2">Závažnosť</label>
            <div className="grid grid-cols-4 gap-2">
              {(Object.entries(SEVERITY_LABELS) as [IncidentSeverity, string][]).map(([k, v]) => (
                <button key={k} type="button" onClick={() => setSeverity(k)}
                  className={`py-2 rounded-lg text-xs font-medium border transition-colors ${severity === k ? severityColors[k] : severityInactive}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-text-muted mb-1">Popis problému</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} placeholder="Opíšte problém..."
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-mateco-red resize-none" />
          </div>

          <div>
            <label className="block text-xs text-text-muted mb-2">Alebo vyberte z bežných problémov:</label>
            <div className="flex flex-wrap gap-1.5">
              {COMMON_ISSUES.map(issue => (
                <button key={issue} type="button" onClick={() => setDescription(issue)}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${description === issue ? 'bg-mateco-red text-white' : 'bg-bg border border-border text-text-muted hover:text-text hover:border-mateco-red/50'}`}>
                  {issue}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-text-muted mb-1">Nahlásil</label>
            <select value={reporter} onChange={e => setReporter(e.target.value)} className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-mateco-red">
              {TECHNICIANS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-medium border border-border text-text-muted hover:text-text transition-colors">
              Zrušiť
            </button>
            <button type="submit" disabled={!description.trim()} className="flex-1 py-2.5 rounded-lg text-sm font-medium bg-mateco-red text-white hover:bg-mateco-red/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              Nahlásiť incident
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
