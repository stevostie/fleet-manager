'use client';

import { useState } from 'react';
import type { InspectionType, InspectionResult } from '@/lib/types';
import { INSPECTION_TYPE_LABELS } from '@/lib/types';

interface NewInspectionModalProps {
  machineId: number;
  onSave: (data: {
    machine_id: number;
    type: InspectionType;
    scheduled_date: string;
    completed_date: string;
    technician_name: string;
    result: InspectionResult;
    notes: string;
    checklist: { item: string; ok: boolean; note: string }[];
    photos: string[];
  }) => void;
  onClose: () => void;
}

const CHECKLIST_ITEMS = [
  'Vizuálna kontrola konštrukcie',
  'Funkčnosť ovládacích prvkov',
  'Stav hydraulického systému',
  'Kontrola brzdového systému',
  'Stav pneumatík / kolies',
  'Funkčnosť bezpečnostných prvkov',
  'Kontrola elektroinštalácie',
  'Stav lán a reťazí',
  'Kontrola únikov kvapalín',
  'Funkčnosť núdzového zastavenia',
];

const TECHNICIANS = ['Ján Novák', 'Peter Horváth', 'Martin Kováč', 'Tomáš Baláž', 'Michal Varga', 'Lukáš Tóth', 'Andrej Molnár', 'Juraj Szabó'];

export default function NewInspectionModal({ machineId, onSave, onClose }: NewInspectionModalProps) {
  const today = new Date().toISOString().split('T')[0];
  const [type, setType] = useState<InspectionType>('daily');
  const [date, setDate] = useState(today);
  const [technician, setTechnician] = useState(TECHNICIANS[0]);
  const [result, setResult] = useState<InspectionResult>('pass');
  const [notes, setNotes] = useState('');
  const [checklist, setChecklist] = useState(
    CHECKLIST_ITEMS.map(item => ({ item, ok: true, note: '' }))
  );

  const toggleCheckItem = (idx: number) => {
    setChecklist(prev => prev.map((c, i) => i === idx ? { ...c, ok: !c.ok } : c));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      machine_id: machineId,
      type,
      scheduled_date: date,
      completed_date: date,
      technician_name: technician,
      result,
      notes,
      checklist,
      photos: [],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-bg-surface border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-bg-surface rounded-t-2xl">
          <h2 className="text-lg font-semibold text-text">Nová prehliadka</h2>
          <button onClick={onClose} className="text-text-muted hover:text-text">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-text-muted mb-1">Typ prehliadky</label>
              <select value={type} onChange={e => setType(e.target.value as InspectionType)} className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-mateco-red">
                {(Object.entries(INSPECTION_TYPE_LABELS) as [InspectionType, string][]).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-text-muted mb-1">Dátum</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-mateco-red" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-text-muted mb-1">Technik</label>
              <select value={technician} onChange={e => setTechnician(e.target.value)} className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-mateco-red">
                {TECHNICIANS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-text-muted mb-1">Výsledok</label>
              <div className="flex gap-2 mt-1">
                <button type="button" onClick={() => setResult('pass')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${result === 'pass' ? 'bg-success/20 text-success border border-success/30' : 'bg-bg border border-border text-text-muted'}`}>
                  OK
                </button>
                <button type="button" onClick={() => setResult('fail')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${result === 'fail' ? 'bg-danger/20 text-danger border border-danger/30' : 'bg-bg border border-border text-text-muted'}`}>
                  FAIL
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-text-muted mb-2">Kontrolný zoznam</label>
            <div className="space-y-1.5">
              {checklist.map((c, i) => (
                <button key={c.item} type="button" onClick={() => toggleCheckItem(i)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left transition-colors ${c.ok ? 'bg-success/5 border border-success/20' : 'bg-danger/5 border border-danger/20'}`}>
                  <span className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${c.ok ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                    {c.ok ? '✓' : '✕'}
                  </span>
                  <span className="text-text">{c.item}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-text-muted mb-1">Poznámky</label>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Voliteľné poznámky..."
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-mateco-red resize-none" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-medium border border-border text-text-muted hover:text-text transition-colors">
              Zrušiť
            </button>
            <button type="submit" className="flex-1 py-2.5 rounded-lg text-sm font-medium bg-mateco-red text-white hover:bg-mateco-red/90 transition-colors">
              Uložiť prehliadku
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
