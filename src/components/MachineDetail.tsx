'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Machine, Inspection, Incident, MachineStatus, STATUS_LABELS } from '@/lib/types';
import { useData } from '@/lib/DataContext';
import StatusBadge from './StatusBadge';
import QRCode from './QRCode';
import InspectionTimeline from './InspectionTimeline';
import IncidentList from './IncidentList';
import NewInspectionModal from './NewInspectionModal';
import NewIncidentModal from './NewIncidentModal';

function formatDate(dateStr: string): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('sk-SK', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

const LOCATIONS = ['Banská Bystrica', 'Zvolen', 'Žilina', 'Bratislava', 'Košice', 'Martin', 'Prievidza', 'Nitra', 'Trenčín', 'Poprad'];
const POWER_SOURCES = ['diesel', 'electric', 'hybrid'] as const;
const STATUSES: MachineStatus[] = ['available', 'rented', 'service', 'decommissioned'];

interface MachineDetailProps {
  machine: Machine;
  inspections: Inspection[];
  incidents: Incident[];
}

export default function MachineDetail({ machine, inspections, incidents }: MachineDetailProps) {
  const { updateMachine, addInspection, addIncident } = useData();
  const [activeTab, setActiveTab] = useState<'inspections' | 'incidents'>('inspections');
  const [editing, setEditing] = useState(false);
  const [showInspectionModal, setShowInspectionModal] = useState(false);
  const [showIncidentModal, setShowIncidentModal] = useState(false);
  const [saved, setSaved] = useState(false);

  // Edit form state
  const [editStatus, setEditStatus] = useState(machine.status);
  const [editLocation, setEditLocation] = useState(machine.current_location);
  const [editHours, setEditHours] = useState(machine.operating_hours);
  const [editPower, setEditPower] = useState(machine.power_source);
  const [editNotes, setEditNotes] = useState(machine.notes);
  const [editCapacity, setEditCapacity] = useState(machine.capacity_kg);
  const [editNextInsp, setEditNextInsp] = useState(machine.next_inspection_date);
  const [editLastInsp, setEditLastInsp] = useState(machine.last_inspection_date);

  const startEdit = () => {
    setEditStatus(machine.status);
    setEditLocation(machine.current_location);
    setEditHours(machine.operating_hours);
    setEditPower(machine.power_source);
    setEditNotes(machine.notes);
    setEditCapacity(machine.capacity_kg);
    setEditNextInsp(machine.next_inspection_date);
    setEditLastInsp(machine.last_inspection_date);
    setEditing(true);
  };

  const saveEdit = () => {
    updateMachine(machine.id, {
      status: editStatus,
      current_location: editLocation,
      operating_hours: editHours,
      power_source: editPower,
      notes: editNotes,
      capacity_kg: editCapacity,
      next_inspection_date: editNextInsp,
      last_inspection_date: editLastInsp,
    });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const cancelEdit = () => setEditing(false);

  // Inspection alert
  const today = new Date();
  const nextInsp = new Date(machine.next_inspection_date);
  const daysUntil = Math.ceil((nextInsp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const inspectionWarning = daysUntil <= 30;

  const inputClass = "w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-mateco-red";
  const labelClass = "block text-xs text-text-muted mb-1";

  return (
    <div className="space-y-6">
      {/* Back + Edit button */}
      <div className="flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-mateco-red transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Spat na zoznam
        </Link>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="text-xs text-success flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Uložené
            </span>
          )}
          {!editing ? (
            <button onClick={startEdit} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-bg-surface border border-border text-text-muted hover:text-text hover:border-mateco-red/50 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              Upraviť
            </button>
          ) : (
            <>
              <button onClick={cancelEdit} className="px-3 py-1.5 rounded-lg text-xs font-medium border border-border text-text-muted hover:text-text transition-colors">
                Zrušiť
              </button>
              <button onClick={saveEdit} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-mateco-red text-white hover:bg-mateco-red/90 transition-colors">
                Uložiť
              </button>
            </>
          )}
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-lg font-bold text-mateco-red">{machine.inventory_no}</span>
            {editing ? (
              <select value={editStatus} onChange={e => setEditStatus(e.target.value as MachineStatus)} className="bg-bg border border-border rounded-full px-3 py-1 text-xs text-text focus:outline-none focus:border-mateco-red">
                {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
              </select>
            ) : (
              <StatusBadge status={machine.status} />
            )}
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

      {/* Specs Grid — edit mode vs read mode */}
      {editing ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {/* Max výška — NOT EDITABLE */}
          <div className="p-4 bg-bg-surface border border-border rounded-xl opacity-60">
            <p className="text-xs text-text-muted mb-1">↕ Max. výška</p>
            <p className="text-lg font-semibold font-mono text-text">{machine.max_height_m} m</p>
          </div>
          {/* Nosnosť — EDITABLE */}
          <div className="p-4 bg-bg-surface border border-mateco-red/30 rounded-xl">
            <label className={labelClass}>⚖ Nosnosť (kg)</label>
            <input type="number" value={editCapacity} onChange={e => setEditCapacity(Number(e.target.value))} className={inputClass} />
          </div>
          {/* Motohodiny — EDITABLE */}
          <div className="p-4 bg-bg-surface border border-mateco-red/30 rounded-xl">
            <label className={labelClass}>⏱ Motohodiny</label>
            <input type="number" value={editHours} onChange={e => setEditHours(Number(e.target.value))} className={inputClass} />
          </div>
          {/* Lokalita — EDITABLE */}
          <div className="p-4 bg-bg-surface border border-mateco-red/30 rounded-xl">
            <label className={labelClass}>📍 Lokalita</label>
            <select value={editLocation} onChange={e => setEditLocation(e.target.value)} className={inputClass}>
              {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          {/* Posledná prehliadka — EDITABLE */}
          <div className="p-4 bg-bg-surface border border-mateco-red/30 rounded-xl">
            <label className={labelClass}>✓ Posledná prehliadka</label>
            <input type="date" value={editLastInsp} onChange={e => setEditLastInsp(e.target.value)} className={inputClass} />
          </div>
          {/* Hmotnosť — NOT EDITABLE */}
          <div className="p-4 bg-bg-surface border border-border rounded-xl opacity-60">
            <p className="text-xs text-text-muted mb-1">📅 Hmotnosť</p>
            <p className="text-lg font-semibold font-mono text-text">{machine.weight_kg.toLocaleString('sk-SK')} kg</p>
          </div>
          {/* Pohon — EDITABLE */}
          <div className="p-4 bg-bg-surface border border-mateco-red/30 rounded-xl">
            <label className={labelClass}>⚡ Pohon</label>
            <select value={editPower} onChange={e => setEditPower(e.target.value as 'diesel' | 'electric' | 'hybrid')} className={inputClass}>
              {POWER_SOURCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          {/* Ďalšia prehliadka — EDITABLE */}
          <div className="p-4 bg-bg-surface border border-mateco-red/30 rounded-xl">
            <label className={labelClass}>📋 Ďalšia prehliadka</label>
            <input type="date" value={editNextInsp} onChange={e => setEditNextInsp(e.target.value)} className={inputClass} />
          </div>
          {/* Poznámky — EDITABLE */}
          <div className="p-4 bg-bg-surface border border-mateco-red/30 rounded-xl md:col-span-1">
            <label className={labelClass}>📝 Poznámky</label>
            <input type="text" value={editNotes} onChange={e => setEditNotes(e.target.value)} placeholder="Poznámky..." className={inputClass} />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="p-4 bg-bg-surface border border-border rounded-xl">
            <p className="text-xs text-text-muted mb-1">↕ Max. výška</p>
            <p className="text-lg font-semibold font-mono text-text">{machine.max_height_m} m</p>
          </div>
          <div className="p-4 bg-bg-surface border border-border rounded-xl">
            <p className="text-xs text-text-muted mb-1">⚖ Nosnosť</p>
            <p className="text-lg font-semibold font-mono text-text">{machine.capacity_kg} kg</p>
          </div>
          <div className="p-4 bg-bg-surface border border-border rounded-xl">
            <p className="text-xs text-text-muted mb-1">⏱ Motohodiny</p>
            <p className="text-lg font-semibold font-mono text-text">{machine.operating_hours.toLocaleString('sk-SK')} h</p>
          </div>
          <div className="p-4 bg-bg-surface border border-border rounded-xl">
            <p className="text-xs text-text-muted mb-1">📍 Lokalita</p>
            <p className="text-lg font-semibold font-mono text-text">{machine.current_location}</p>
          </div>
          <div className="p-4 bg-bg-surface border border-border rounded-xl">
            <p className="text-xs text-text-muted mb-1">✓ Posledná prehliadka</p>
            <p className="text-lg font-semibold font-mono text-text">{formatDate(machine.last_inspection_date)}</p>
          </div>
          <div className="p-4 bg-bg-surface border border-border rounded-xl">
            <p className="text-xs text-text-muted mb-1">📅 Rok výroby</p>
            <p className="text-lg font-semibold font-mono text-text">{machine.year_manufactured}</p>
          </div>
          {machine.notes && (
            <div className="p-4 bg-bg-surface border border-border rounded-xl md:col-span-3">
              <p className="text-xs text-text-muted mb-1">📝 Poznámky</p>
              <p className="text-sm text-text">{machine.notes}</p>
            </div>
          )}
        </div>
      )}

      {/* Tabs */}
      <div>
        <div className="flex items-center justify-between border-b border-border mb-4">
          <div className="flex gap-1">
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
          {/* Add button */}
          <button
            onClick={() => activeTab === 'inspections' ? setShowInspectionModal(true) : setShowIncidentModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 mb-1 rounded-lg text-xs font-medium bg-mateco-red text-white hover:bg-mateco-red/90 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {activeTab === 'inspections' ? 'Nová prehliadka' : 'Nový incident'}
          </button>
        </div>

        {activeTab === 'inspections' ? (
          <InspectionTimeline inspections={inspections} />
        ) : (
          <IncidentList incidents={incidents} />
        )}
      </div>

      {/* Modals */}
      {showInspectionModal && (
        <NewInspectionModal
          machineId={machine.id}
          onSave={(data) => {
            addInspection(data);
            // Automaticky aktualizuj dátumy prehliadok na stroji
            const completedDate = data.completed_date;
            const nextDate = new Date(completedDate);
            // Nastav ďalšiu prehliadku podľa typu
            if (data.type === 'daily') nextDate.setDate(nextDate.getDate() + 1);
            else if (data.type === 'monthly') nextDate.setMonth(nextDate.getMonth() + 1);
            else if (data.type === 'annual') nextDate.setFullYear(nextDate.getFullYear() + 1);
            else if (data.type === 'stk') nextDate.setFullYear(nextDate.getFullYear() + 1);
            updateMachine(machine.id, {
              last_inspection_date: completedDate,
              next_inspection_date: nextDate.toISOString().split('T')[0],
            });
            setShowInspectionModal(false);
          }}
          onClose={() => setShowInspectionModal(false)}
        />
      )}
      {showIncidentModal && (
        <NewIncidentModal
          machineId={machine.id}
          onSave={(data) => {
            addIncident(data);
            setShowIncidentModal(false);
          }}
          onClose={() => setShowIncidentModal(false)}
        />
      )}
    </div>
  );
}
