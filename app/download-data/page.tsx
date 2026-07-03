'use client';

import { Download } from 'lucide-react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { DownloadDataForm } from '../../components/forms/DownloadDataForm';
import { downloadItems } from '../../lib/mockData';

export default function DownloadDataPage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="download-data" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Download my data</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">Export a copy of your YouTube profile data.</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Download your watch and search history, account preferences, and other data categories in a single report.
              </p>
            </div>
            <DownloadDataForm items={downloadItems} />
          </section>
          <aside className="space-y-6">
            <Card>
              <div className="flex items-center gap-3 text-primary">
                <Download className="h-5 w-5" />
                <p className="text-sm font-semibold">Your export package</p>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                <p>Download requests are prepared using realistic mock data. The output simulates a complete profile export for research and review.</p>
                <p>The file includes watch history, search history, and account settings summaries with estimated sizes.</p>
              </div>
            </Card>
          </aside>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
