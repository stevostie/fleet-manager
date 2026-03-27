'use client';

import Image from 'next/image';

interface TopBarProps {
  totalMachines: number;
}

export default function TopBar({ totalMachines }: TopBarProps) {
  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/mateco-logo.png"
            alt="mateco"
            width={36}
            height={36}
            className="rounded"
          />
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-mateco-red">mateco</span>
            <span className="text-sm font-medium text-mateco-gray">FleetManager</span>
          </div>
        </div>
        <div className="text-sm text-text-muted">
          <span className="font-mono text-mateco-red font-semibold">{totalMachines}</span> strojov v evidencii
        </div>
      </div>
    </header>
  );
}
