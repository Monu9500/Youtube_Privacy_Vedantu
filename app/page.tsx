'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { MainNav } from '../components/navigation/MainNav';
import { PageFooter } from '../components/layout/PageFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="dashboard" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <section className="space-y-6">
          <div className="rounded-[2rem] bg-white p-8 shadow-soft">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <ShieldCheck className="h-4 w-4" />
              Privacy controls designed for DPDP compliance
            </div>
            <h1 className="mt-6 text-5xl font-semibold text-slate-950">
              Control your YouTube privacy in one modern privacy hub.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Discover your privacy score, manage consent, review history controls, download or delete personal data, and keep your account safe with a clear and confident experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/privacy-dashboard"
                className="inline-flex items-center justify-center rounded-[1.5rem] bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#cc2d2d]"
              >
                Open Privacy Dashboard
              </Link>
              <Link
                href="/consent"
                className="inline-flex items-center justify-center rounded-[1.5rem] bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                View Consent Center
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
