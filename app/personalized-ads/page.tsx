'use client';

import { BellRing, ShieldCheck, SunMedium } from 'lucide-react';
import { useState } from 'react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function PersonalizedAdsPage() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="personalized-ads" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Personalized ads</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">Choose whether ads adapt to your interests.</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                You can keep ads relevant while limiting data signals used for targeting, or pause personalization entirely for a more private feed.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button variant={enabled ? 'primary' : 'secondary'} onClick={() => setEnabled(true)}>
                  Enable personalization
                </Button>
                <Button variant={!enabled ? 'danger' : 'outline'} onClick={() => setEnabled(false)}>
                  Pause personalization
                </Button>
              </div>
            </div>
            <Card>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-info">
                  <BellRing className="h-5 w-5" />
                  <p className="text-sm font-semibold">Selected ad mode</p>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  {enabled
                    ? 'Ads will continue to use interest signals, but only for broad recommendation categories.'
                    : 'Ads will be less targeted, with fewer profile-based recommendations and less tracking.'}
                </p>
              </div>
            </Card>
          </section>
          <aside className="space-y-6">
            <Card>
              <div className="flex items-center gap-3 text-success">
                <ShieldCheck className="h-5 w-5" />
                <p className="text-sm font-semibold">Why this matters</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Personalized ads can improve relevance, but pausing them gives you a more private experience with less data-driven targeting.
              </p>
            </Card>
            <Card>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <SunMedium className="h-5 w-5" />
                  <p className="text-sm font-semibold">Ad topics</p>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  Topics are generated from your recent activity. Pause personalization to stop adding new interests to your profile.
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
