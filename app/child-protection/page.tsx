'use client';

import { ShieldCheck, Users } from 'lucide-react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function ChildProtectionPage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="child-protection" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Child protection</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">Keep family and young users safe.</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Enable additional safeguards for minors, manage parental approvals, and keep content recommendations aligned with age-appropriate preferences.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button variant="primary">Set parental controls</Button>
                <Button variant="outline">Review safety guide</Button>
              </div>
            </div>
            <Card>
              <div className="flex items-center gap-3 text-primary">
                <ShieldCheck className="h-5 w-5" />
                <p className="text-sm font-semibold">Parental consent</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Parental supervision helps protect children from unwanted personalization and content collection while using YouTube services.
              </p>
            </Card>
          </section>
          <aside className="space-y-6">
            <Card>
              <div className="flex items-center gap-3 text-success">
                <Users className="h-5 w-5" />
                <p className="text-sm font-semibold">Designed for families</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                This section summarizes the most important privacy settings families should check before sharing the account.
              </p>
            </Card>
          </aside>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
