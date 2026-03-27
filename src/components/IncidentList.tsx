import { Incident, SEVERITY_LABELS, INCIDENT_STATUS_LABELS } from '@/lib/types';

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('sk-SK', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

const severityDot: Record<string, string> = {
  low: 'bg-success',
  medium: 'bg-warning',
  high: 'bg-danger',
  critical: 'bg-danger animate-pulse',
};

const statusStyle: Record<string, string> = {
  open: 'bg-danger/10 text-danger',
  in_progress: 'bg-warning/10 text-warning',
  resolved: 'bg-success/10 text-success',
};

export default function IncidentList({ incidents }: { incidents: Incident[] }) {
  if (incidents.length === 0) {
    return <p className="text-sm text-text-muted py-8 text-center">Žiadne incidenty</p>;
  }

  return (
    <div className="space-y-3">
      {incidents.map(inc => (
        <div key={inc.id} className="p-4 bg-bg-surface border border-border rounded-xl">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${severityDot[inc.severity]}`} />
                <span className="text-xs text-text-muted">{SEVERITY_LABELS[inc.severity]}</span>
              </div>
              <p className="text-sm text-text">{inc.description}</p>
              <p className="text-xs text-text-muted mt-2">
                {formatDate(inc.reported_at)} — Nahlásil: {inc.reported_by_name}
              </p>
              {inc.resolution_notes && (
                <p className="text-xs text-success mt-1">Riešenie: {inc.resolution_notes}</p>
              )}
            </div>
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${statusStyle[inc.status]}`}>
              {INCIDENT_STATUS_LABELS[inc.status]}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
