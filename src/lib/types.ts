export type MachineStatus = 'available' | 'rented' | 'service' | 'decommissioned';
export type MachineType = 'Nožnicová plošina' | 'Kĺbová plošina' | 'Teleskopická plošina' | 'Mini žeriav' | 'Teleskopický manipulátor';
export type PowerSource = 'diesel' | 'electric' | 'hybrid';
export type InspectionType = 'daily' | 'monthly' | 'annual' | 'stk';
export type InspectionResult = 'pass' | 'fail';
export type IncidentSeverity = 'low' | 'medium' | 'high' | 'critical';
export type IncidentStatus = 'open' | 'in_progress' | 'resolved';
export type UserRole = 'admin' | 'dispatcher' | 'technician';

export interface Machine {
  id: number;
  inventory_no: string;
  type: MachineType;
  model: string;
  manufacturer: string;
  serial_no: string;
  year_manufactured: number;
  max_height_m: number;
  capacity_kg: number;
  weight_kg: number;
  power_source: PowerSource;
  status: MachineStatus;
  current_location: string;
  operating_hours: number;
  qr_code_url: string;
  last_inspection_date: string;
  next_inspection_date: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Inspection {
  id: number;
  machine_id: number;
  type: InspectionType;
  scheduled_date: string;
  completed_date: string;
  technician_name: string;
  result: InspectionResult;
  checklist: { item: string; ok: boolean; note: string }[];
  notes: string;
  photos: string[];
}

export interface Incident {
  id: number;
  machine_id: number;
  severity: IncidentSeverity;
  status: IncidentStatus;
  description: string;
  reported_by_name: string;
  reported_at: string;
  resolved_by_name: string | null;
  resolved_at: string | null;
  resolution_notes: string | null;
  photos: string[];
}

export const STATUS_LABELS: Record<MachineStatus, string> = {
  available: 'K dispozícii',
  rented: 'Vypožičaný',
  service: 'V servise',
  decommissioned: 'Vyradený',
};

export const INSPECTION_TYPE_LABELS: Record<InspectionType, string> = {
  daily: 'Denná',
  monthly: 'Mesačná',
  annual: 'Ročná',
  stk: 'STK',
};

export const SEVERITY_LABELS: Record<IncidentSeverity, string> = {
  low: 'Nízka',
  medium: 'Stredná',
  high: 'Vysoká',
  critical: 'Kritická',
};

export const INCIDENT_STATUS_LABELS: Record<IncidentStatus, string> = {
  open: 'Otvorený',
  in_progress: 'V riešení',
  resolved: 'Vyriešený',
};
