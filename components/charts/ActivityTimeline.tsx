'use client';

import { Clock3 } from 'lucide-react';
import { formatDate } from '../../lib/utils';
import type { PrivacyActivity } from '../../types/privacy';

interface ActivityTimelineProps {
  items: PrivacyActivity[];
}

export function ActivityTimeline({ items }: ActivityTimelineProps) {
  return (
    <div className="space-y-5">
      {items.map((item) => (
        <div key={item.id} className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-subtle">
          <div className="flex items-center gap-3 text-slate-500">
            <Clock3 className="h-4 w-4" />
            <span className="text-sm">{formatDate(item.date)}</span>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-950">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
