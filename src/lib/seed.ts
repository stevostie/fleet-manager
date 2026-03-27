import type { Machine, Inspection, Incident, MachineType, MachineStatus, PowerSource, InspectionType, IncidentSeverity, IncidentStatus } from './types';

// Deterministic pseudo-random
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);
const pick = <T>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];
const randInt = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min;
const randDec = (min: number, max: number, dec: number) => +(min + rand() * (max - min)).toFixed(dec);

const LOCATIONS = ['Banská Bystrica', 'Zvolen', 'Žilina', 'Bratislava', 'Košice', 'Martin', 'Prievidza', 'Nitra', 'Trenčín', 'Poprad'];
const TECHNICIANS = ['Ján Novák', 'Peter Horváth', 'Martin Kováč', 'Tomáš Baláž', 'Michal Varga', 'Lukáš Tóth', 'Andrej Molnár', 'Juraj Szabó'];

interface MachineTemplate {
  type: MachineType;
  prefix: string;
  models: { model: string; manufacturer: string }[];
  heightRange: [number, number];
  capacityRange: [number, number];
  weightRange: [number, number];
  powerSources: PowerSource[];
}

const TEMPLATES: MachineTemplate[] = [
  {
    type: 'Nožnicová plošina',
    prefix: 'NP',
    models: [
      { model: 'JLG 2630ES', manufacturer: 'JLG' },
      { model: 'JLG 3246ES', manufacturer: 'JLG' },
      { model: 'JLG 4045R', manufacturer: 'JLG' },
      { model: 'Genie GS-2632', manufacturer: 'Genie' },
      { model: 'Genie GS-3246', manufacturer: 'Genie' },
      { model: 'Genie GS-4047', manufacturer: 'Genie' },
      { model: 'Haulotte Compact 12', manufacturer: 'Haulotte' },
      { model: 'Haulotte Compact 14', manufacturer: 'Haulotte' },
      { model: 'Skyjack SJ3226', manufacturer: 'Skyjack' },
      { model: 'Skyjack SJ4632', manufacturer: 'Skyjack' },
    ],
    heightRange: [8, 16],
    capacityRange: [200, 500],
    weightRange: [1500, 4500],
    powerSources: ['electric', 'diesel', 'hybrid'],
  },
  {
    type: 'Kĺbová plošina',
    prefix: 'KP',
    models: [
      { model: 'JLG 450AJ', manufacturer: 'JLG' },
      { model: 'JLG 600AJ', manufacturer: 'JLG' },
      { model: 'Genie Z-45/25J', manufacturer: 'Genie' },
      { model: 'Genie Z-60/37FE', manufacturer: 'Genie' },
      { model: 'Haulotte HA16RTJ', manufacturer: 'Haulotte' },
      { model: 'Haulotte HA20RTJ', manufacturer: 'Haulotte' },
      { model: 'Manitou 160ATJ', manufacturer: 'Manitou' },
      { model: 'Manitou 200ATJ', manufacturer: 'Manitou' },
    ],
    heightRange: [12, 32],
    capacityRange: [200, 350],
    weightRange: [5000, 16000],
    powerSources: ['diesel', 'hybrid'],
  },
  {
    type: 'Teleskopická plošina',
    prefix: 'TP',
    models: [
      { model: 'JLG 660SJ', manufacturer: 'JLG' },
      { model: 'JLG 860SJ', manufacturer: 'JLG' },
      { model: 'Genie S-65', manufacturer: 'Genie' },
      { model: 'Genie S-85', manufacturer: 'Genie' },
      { model: 'Haulotte H23TPX', manufacturer: 'Haulotte' },
      { model: 'Haulotte HT28RTJ', manufacturer: 'Haulotte' },
    ],
    heightRange: [18, 48],
    capacityRange: [200, 350],
    weightRange: [8000, 22000],
    powerSources: ['diesel'],
  },
  {
    type: 'Mini žeriav',
    prefix: 'MZ',
    models: [
      { model: 'Maeda MC285', manufacturer: 'Maeda' },
      { model: 'Maeda MC405', manufacturer: 'Maeda' },
      { model: 'Unic URW-376', manufacturer: 'Unic' },
      { model: 'Unic URW-706', manufacturer: 'Unic' },
      { model: 'Reedijk R24', manufacturer: 'Reedijk' },
    ],
    heightRange: [10, 25],
    capacityRange: [1000, 5000],
    weightRange: [2500, 8000],
    powerSources: ['diesel', 'electric'],
  },
  {
    type: 'Teleskopický manipulátor',
    prefix: 'TM',
    models: [
      { model: 'Manitou MT1440', manufacturer: 'Manitou' },
      { model: 'Manitou MT1840', manufacturer: 'Manitou' },
      { model: 'JCB 540-170', manufacturer: 'JCB' },
      { model: 'JCB 535-140', manufacturer: 'JCB' },
      { model: 'Merlo P40.17', manufacturer: 'Merlo' },
      { model: 'Merlo P50.18', manufacturer: 'Merlo' },
    ],
    heightRange: [10, 20],
    capacityRange: [2000, 7000],
    weightRange: [7000, 14000],
    powerSources: ['diesel'],
  },
];

const COUNTS = [88, 63, 50, 25, 24]; // ~35%, ~25%, ~20%, ~10%, ~10% = 250

function formatDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

function addDays(d: Date, days: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}

const INCIDENT_DESCRIPTIONS = [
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

function generateMachines(): Machine[] {
  const machines: Machine[] = [];
  let globalId = 1;

  TEMPLATES.forEach((tmpl, ti) => {
    const count = COUNTS[ti];
    for (let i = 0; i < count; i++) {
      const num = String(i + 1).padStart(4, '0');
      const inventory_no = `${tmpl.prefix}-${num}`;
      const m = pick(tmpl.models);
      const year = randInt(2016, 2025);
      const statusRoll = rand();
      let status: MachineStatus;
      if (statusRoll < 0.50) status = 'available';
      else if (statusRoll < 0.85) status = 'rented';
      else status = 'service';

      const lastInsp = addDays(new Date(2025, 8, 1), -randInt(10, 180));
      const nextInsp = addDays(lastInsp, randInt(30, 365));

      machines.push({
        id: globalId++,
        inventory_no,
        type: tmpl.type,
        model: m.model,
        manufacturer: m.manufacturer,
        serial_no: `${m.manufacturer.substring(0, 3).toUpperCase()}${year}${String(randInt(10000, 99999))}`,
        year_manufactured: year,
        max_height_m: randDec(tmpl.heightRange[0], tmpl.heightRange[1], 1),
        capacity_kg: Math.round(randInt(tmpl.capacityRange[0], tmpl.capacityRange[1]) / 50) * 50,
        weight_kg: Math.round(randInt(tmpl.weightRange[0], tmpl.weightRange[1]) / 100) * 100,
        power_source: pick(tmpl.powerSources),
        status,
        current_location: pick(LOCATIONS),
        operating_hours: randInt(200, 12000),
        qr_code_url: `https://app.pozicovna.sk/stroj/${inventory_no}`,
        last_inspection_date: formatDate(lastInsp),
        next_inspection_date: formatDate(nextInsp),
        notes: '',
        created_at: new Date(year, randInt(0, 11), randInt(1, 28)).toISOString(),
        updated_at: new Date(2025, randInt(0, 8), randInt(1, 28)).toISOString(),
      });
    }
  });

  return machines;
}

function generateInspections(machines: Machine[]): Inspection[] {
  const inspections: Inspection[] = [];
  let id = 1;

  for (const machine of machines) {
    const count = randInt(3, 8);
    for (let i = 0; i < count; i++) {
      const daysAgo = randInt(10, 800);
      const date = addDays(new Date(2025, 8, 15), -daysAgo);
      const types: InspectionType[] = ['daily', 'monthly', 'annual', 'stk'];
      const type = pick(types);
      const result = rand() > 0.15 ? 'pass' : 'fail';
      const numChecks = randInt(4, 8);
      const checklist = [];
      const usedItems = new Set<number>();
      for (let c = 0; c < numChecks; c++) {
        let idx: number;
        do { idx = randInt(0, CHECKLIST_ITEMS.length - 1); } while (usedItems.has(idx));
        usedItems.add(idx);
        const ok = result === 'pass' ? rand() > 0.05 : rand() > 0.4;
        checklist.push({
          item: CHECKLIST_ITEMS[idx],
          ok,
          note: ok ? '' : 'Vyžaduje opravu',
        });
      }

      inspections.push({
        id: id++,
        machine_id: machine.id,
        type,
        scheduled_date: formatDate(addDays(date, -randInt(0, 7))),
        completed_date: formatDate(date),
        technician_name: pick(TECHNICIANS),
        result,
        checklist,
        notes: result === 'fail' ? 'Zistené nedostatky, nutná oprava' : 'Bez závad',
        photos: [],
      });
    }
  }

  // Sort by date descending
  inspections.sort((a, b) => b.completed_date.localeCompare(a.completed_date));
  return inspections;
}

function generateIncidents(machines: Machine[]): Incident[] {
  const incidents: Incident[] = [];
  let id = 1;

  for (const machine of machines) {
    const count = randInt(0, 3);
    for (let i = 0; i < count; i++) {
      const daysAgo = randInt(5, 400);
      const reportedAt = addDays(new Date(2025, 8, 15), -daysAgo);
      const severities: IncidentSeverity[] = ['low', 'medium', 'high', 'critical'];
      const severity = pick(severities);
      const statuses: IncidentStatus[] = ['open', 'in_progress', 'resolved'];
      const status = pick(statuses);

      const resolvedAt = status === 'resolved' ? addDays(reportedAt, randInt(1, 30)) : null;

      incidents.push({
        id: id++,
        machine_id: machine.id,
        severity,
        status,
        description: pick(INCIDENT_DESCRIPTIONS),
        reported_by_name: pick(TECHNICIANS),
        reported_at: reportedAt.toISOString(),
        resolved_by_name: resolvedAt ? pick(TECHNICIANS) : null,
        resolved_at: resolvedAt ? resolvedAt.toISOString() : null,
        resolution_notes: resolvedAt ? 'Oprava vykonaná, stroj funkčný' : null,
        photos: [],
      });
    }
  }

  incidents.sort((a, b) => b.reported_at.localeCompare(a.reported_at));
  return incidents;
}

// Generate all data
export const machines = generateMachines();
export const inspections = generateInspections(machines);
export const incidents = generateIncidents(machines);

export function getMachineById(id: number): Machine | undefined {
  return machines.find(m => m.id === id);
}

export function getMachineByInventoryNo(inventoryNo: string): Machine | undefined {
  return machines.find(m => m.inventory_no === inventoryNo);
}

export function getInspectionsForMachine(machineId: number): Inspection[] {
  return inspections.filter(i => i.machine_id === machineId);
}

export function getIncidentsForMachine(machineId: number): Incident[] {
  return incidents.filter(i => i.machine_id === machineId);
}
