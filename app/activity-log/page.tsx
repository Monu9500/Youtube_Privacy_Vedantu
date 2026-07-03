'use client';

import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { ActivityTimeline } from '../../components/charts/ActivityTimeline';
import { activityTimeline } from '../../lib/mockData';

export default function ActivityLogPage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="activity-log" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="space-y-6">
          <div className="rounded-[2rem] bg-white p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Activity timeline</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950">Track privacy updates and data actions.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Review recent changes to consent, history, downloads, and data requests in a simple timeline designed for clarity.
            </p>
          </div>
          <Card>
            <ActivityTimeline items={activityTimeline} />
          </Card>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
