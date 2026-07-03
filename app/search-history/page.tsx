'use client';

import { Trash2, PauseCircle, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { searchHistoryRecords } from '../../lib/mockData';

export default function SearchHistoryPage() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="search-history" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Search history</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">Choose how long searches stay saved.</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Save personalized search suggestions or pause activity to keep your query history private and minimized.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button variant={paused ? 'secondary' : 'primary'} onClick={() => setPaused(!paused)}>
                  {paused ? 'Resume search history' : 'Pause search history'}
                </Button>
                <Button variant="outline">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear recent queries
                </Button>
              </div>
            </div>
            <Card>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-info">
                  <PlayCircle className="h-5 w-5" />
                  <p className="text-sm font-semibold">Current status</p>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  {paused
                    ? 'Search history is paused. YouTube will not store new query activity for recommendations.'
                    : 'Search history is active. Recent searches help improve future suggestions.'}
                </p>
              </div>
            </Card>
            <div className="space-y-5">
              {searchHistoryRecords.map((record) => (
                <Card key={record.id} className="rounded-[2rem] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-950">{record.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{record.detail}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{record.status}</span>
                  </div>
                  <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-400">{record.timestamp}</p>
                </Card>
              ))}
            </div>
          </section>
          <aside className="space-y-6">
            <Card>
              <h2 className="text-lg font-semibold text-slate-950">Search privacy matters</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Pausing search history helps protect private interests and prevents the system from building a long-term query profile.
              </p>
            </Card>
            <Card>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-warning">
                  <PauseCircle className="h-5 w-5" />
                  <p className="text-sm font-semibold">Private mode</p>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  When paused, the platform still works but it stops saving new searches to your personal history.
                </p>
              </div>
            </Card>
          </aside>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
