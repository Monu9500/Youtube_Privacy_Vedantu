'use client';

import { Toggle } from '../ui/Toggle';
import type { ConsentItem } from '../../types/consent';

interface ConsentCardProps {
  item: ConsentItem;
  onToggle: (id: string, enabled: boolean) => void;
}

export function ConsentCard({ item, onToggle }: ConsentCardProps) {
  const enabled = item.status === 'enabled';
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-subtle">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${enabled ? 'bg-success/10 text-success' : 'bg-slate-100 text-slate-600'}`}>
            {enabled ? 'Active' : 'Paused'}
          </span>
          <Toggle checked={enabled} label={item.title} onChange={(next) => onToggle(item.id, next)} />
        </div>
      </div>
    </div>
  );
}
