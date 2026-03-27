import { Inspection, INSPECTION_TYPE_LABELS } from '@/lib/types';

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('sk-SK', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export default function InspectionTimeline({ inspections }: { inspections: Inspection[] }) {
  if (inspections.length === 0) {
    return <p className="text-sm text-text-muted py-8 text-center">Žiadne prehliadky</p>;
  }

  return (
    <div className="space-y-3">
      {inspections.map(insp => (
        <div key={insp.id} className="flex gap-4 p-4 bg-bg-surface border border-border rounded-xl">
          {/* Date */}
          <div className="flex-shrink-0 w-20 text-center">
            <p className="text-sm font-mono text-text">{formatDate(insp.completed_date)}</p>
          </div>
          {/* Connector */}
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full flex-shrink-0 ${insp.result === 'pass' ? 'bg-success' : 'bg-danger'}`} />
            <div className="w-px flex-1 bg-border" />
          </div>
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-text">
                {INSPECTION_TYPE_LABELS[insp.type]}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                insp.result === 'pass'
                  ? 'bg-success/10 text-success'
                  : 'bg-danger/10 text-danger'
              }`}>
                {insp.result === 'pass' ? 'OK' : 'FAIL'}
              </span>
            </div>
            <p className="text-xs text-text-muted mt-1">
              {insp.technician_name}
              {insp.notes && ` — ${insp.notes}`}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
