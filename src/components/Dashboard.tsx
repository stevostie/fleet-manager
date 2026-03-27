'use client';

import { useState, useMemo } from 'react';
import { machines } from '@/lib/seed';
import { MachineType } from '@/lib/types';
import StatsBar from './StatsBar';
import SearchBar from './SearchBar';
import FilterChips from './FilterChips';
import MachineList from './MachineList';

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<MachineType[]>([]);

  const filtered = useMemo(() => {
    let result = [...machines];

    // Status filter
    if (statusFilter === 'stk') {
      const today = new Date();
      const in30 = new Date(today);
      in30.setDate(in30.getDate() + 30);
      result = result.filter(m => new Date(m.next_inspection_date) <= in30);
    } else if (statusFilter) {
      result = result.filter(m => m.status === statusFilter);
    }

    // Type filter
    if (typeFilter.length > 0) {
      result = result.filter(m => typeFilter.includes(m.type));
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(m =>
        m.inventory_no.toLowerCase().includes(q) ||
        m.model.toLowerCase().includes(q) ||
        m.type.toLowerCase().includes(q) ||
        m.current_location.toLowerCase().includes(q) ||
        m.serial_no.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q)
      );
    }

    return result;
  }, [search, statusFilter, typeFilter]);

  return (
    <div className="space-y-6">
      <StatsBar
        machines={machines}
        activeFilter={statusFilter}
        onFilterChange={setStatusFilter}
      />
      <SearchBar value={search} onChange={setSearch} />
      <FilterChips selected={typeFilter} onChange={setTypeFilter} />
      <div>
        <p className="text-sm text-text-muted mb-3">
          {filtered.length === machines.length
            ? `Všetky stroje (${machines.length})`
            : `Výsledky: ${filtered.length} strojov`}
        </p>
        <MachineList machines={filtered} />
      </div>
    </div>
  );
}
