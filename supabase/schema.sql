-- FleetManager — Supabase PostgreSQL schema

-- Profiles (extends Supabase Auth)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'dispatcher', 'technician')),
  phone TEXT,
  email TEXT,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Machines
CREATE TABLE machines (
  id SERIAL PRIMARY KEY,
  inventory_no TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL,
  model TEXT NOT NULL,
  manufacturer TEXT,
  serial_no TEXT UNIQUE,
  year_manufactured INTEGER,
  max_height_m DECIMAL(5,1),
  capacity_kg INTEGER,
  weight_kg INTEGER,
  power_source TEXT CHECK (power_source IN ('diesel', 'electric', 'hybrid')),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'rented', 'service', 'decommissioned')),
  current_location TEXT,
  operating_hours INTEGER DEFAULT 0,
  qr_code_url TEXT,
  last_inspection_date DATE,
  next_inspection_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Inspections
CREATE TABLE inspections (
  id SERIAL PRIMARY KEY,
  machine_id INTEGER NOT NULL REFERENCES machines(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('daily', 'monthly', 'annual', 'stk')),
  scheduled_date DATE,
  completed_date DATE,
  technician_id UUID REFERENCES profiles(id),
  result TEXT CHECK (result IN ('pass', 'fail')),
  checklist JSONB,
  notes TEXT,
  photos TEXT[],
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Incidents
CREATE TABLE incidents (
  id SERIAL PRIMARY KEY,
  machine_id INTEGER NOT NULL REFERENCES machines(id) ON DELETE CASCADE,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved')),
  description TEXT NOT NULL,
  reported_by UUID REFERENCES profiles(id),
  reported_at TIMESTAMPTZ DEFAULT now(),
  resolved_by UUID REFERENCES profiles(id),
  resolved_at TIMESTAMPTZ,
  resolution_notes TEXT,
  photos TEXT[],
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Rentals
CREATE TABLE rentals (
  id SERIAL PRIMARY KEY,
  machine_id INTEGER NOT NULL REFERENCES machines(id) ON DELETE CASCADE,
  customer_name TEXT,
  customer_company TEXT,
  customer_phone TEXT,
  customer_email TEXT,
  delivery_location TEXT,
  start_date DATE,
  expected_end_date DATE,
  actual_end_date DATE,
  handover_hours INTEGER,
  return_hours INTEGER,
  handover_notes TEXT,
  return_notes TEXT,
  handover_photos TEXT[],
  return_photos TEXT[],
  dispatcher_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Documents
CREATE TABLE documents (
  id SERIAL PRIMARY KEY,
  machine_id INTEGER NOT NULL REFERENCES machines(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('certificate', 'manual', 'protocol', 'photo', 'other')),
  title TEXT NOT NULL,
  file_url TEXT,
  sharepoint_url TEXT,
  valid_from DATE,
  valid_until DATE,
  uploaded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_machines_status ON machines(status);
CREATE INDEX idx_machines_type ON machines(type);
CREATE INDEX idx_machines_inventory_no ON machines(inventory_no);
CREATE INDEX idx_inspections_machine_id ON inspections(machine_id);
CREATE INDEX idx_incidents_machine_id ON incidents(machine_id);
CREATE INDEX idx_rentals_machine_id ON rentals(machine_id);
