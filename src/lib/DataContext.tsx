'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { machines as seedMachines, inspections as seedInspections, incidents as seedIncidents } from './seed';
import type { Machine, Inspection, Incident, MachineStatus, InspectionType, InspectionResult, IncidentSeverity, IncidentStatus } from './types';

interface DataContextType {
  machines: Machine[];
  getMachine: (id: number) => Machine | undefined;
  updateMachine: (id: number, updates: Partial<Machine>) => void;
  getInspections: (machineId: number) => Inspection[];
  addInspection: (inspection: Omit<Inspection, 'id'>) => void;
  getIncidents: (machineId: number) => Incident[];
  addIncident: (incident: Omit<Incident, 'id'>) => void;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [machines, setMachines] = useState<Machine[]>(seedMachines);
  const [inspections, setInspections] = useState<Inspection[]>(seedInspections);
  const [incidents, setIncidents] = useState<Incident[]>(seedIncidents);

  const getMachine = useCallback((id: number) => {
    return machines.find(m => m.id === id);
  }, [machines]);

  const updateMachine = useCallback((id: number, updates: Partial<Machine>) => {
    setMachines(prev => prev.map(m => m.id === id ? { ...m, ...updates, updated_at: new Date().toISOString() } : m));
  }, []);

  const getInspections = useCallback((machineId: number) => {
    return inspections.filter(i => i.machine_id === machineId).sort((a, b) => b.completed_date.localeCompare(a.completed_date));
  }, [inspections]);

  const addInspection = useCallback((inspection: Omit<Inspection, 'id'>) => {
    const newId = Math.max(...inspections.map(i => i.id), 0) + 1;
    setInspections(prev => [{ ...inspection, id: newId } as Inspection, ...prev]);
  }, [inspections]);

  const getIncidents = useCallback((machineId: number) => {
    return incidents.filter(i => i.machine_id === machineId).sort((a, b) => b.reported_at.localeCompare(a.reported_at));
  }, [incidents]);

  const addIncident = useCallback((incident: Omit<Incident, 'id'>) => {
    const newId = Math.max(...incidents.map(i => i.id), 0) + 1;
    setIncidents(prev => [{ ...incident, id: newId } as Incident, ...prev]);
  }, [incidents]);

  return (
    <DataContext.Provider value={{ machines, getMachine, updateMachine, getInspections, addInspection, getIncidents, addIncident }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}

export type { MachineStatus, InspectionType, InspectionResult, IncidentSeverity, IncidentStatus };
