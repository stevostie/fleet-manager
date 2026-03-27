'use client';

import { MachineType } from '@/lib/types';

const TYPES: MachineType[] = [
  'Nožnicová plošina',
  'Kĺbová plošina',
  'Teleskopická plošina',
  'Mini žeriav',
  'Teleskopický manipulátor',
];

interface FilterChipsProps {
  selected: MachineType[];
  onChange: (types: MachineType[]) => void;
}

export default function FilterChips({ selected, onChange }: FilterChipsProps) {
  const toggle = (t: MachineType) => {
    if (selected.includes(t)) {
      onChange(selected.filter(s => s !== t));
    } else {
      onChange([...selected, t]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <span className="text-xs text-text-muted self-center mr-1">Typ:</span>
      {TYPES.map(t => {
        const active = selected.includes(t);
        return (
          <button
            key={t}
            onClick={() => toggle(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              active
                ? 'bg-mateco-red text-white'
                : 'bg-bg-surface border border-border text-text-muted hover:text-text hover:border-mateco-red/50'
            }`}
          >
            {t}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button
          onClick={() => onChange([])}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-danger hover:bg-danger/10 transition-colors"
        >
          Zrušiť filtre
        </button>
      )}
    </div>
  );
}
