'use client';

import { Star, ShieldCheck } from 'lucide-react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { PrivacyScoreRing } from '../../components/charts/PrivacyScoreRing';
import { privacyScore } from '../../lib/mockData';
import { Button } from '../../components/ui/Button';

export default function PrivacyScorePage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="privacy-score" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Privacy score</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">Understand the health of your privacy settings.</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                The scored view helps you identify the strongest parts of your privacy setup and the places that still need attention.
              </p>
            </div>
            <Card>
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Overall score</p>
                  <h2 className="mt-3 text-5xl font-semibold text-slate-950">{privacyScore.value}</h2>
                </div>
                <div className="mt-4 lg:mt-0 h-56 w-full lg:max-w-xs">
                  <PrivacyScoreRing value={privacyScore.value} />
                </div>
              </div>
              <p className="mt-6 text-sm leading-7 text-slate-600">{privacyScore.summary}</p>
            </Card>
            <div className="space-y-5">
              {privacyScore.recommendations.map((recommendation) => (
                <Card key={recommendation.id} className="rounded-[2rem] p-6">
                  <div className="flex items-center gap-3 text-primary">
                    <Star className="h-5 w-5" />
                    <h3 className="text-lg font-semibold text-slate-950">{recommendation.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{recommendation.detail}</p>
                </Card>
              ))}
            </div>
          </section>
          <aside className="space-y-6">
            <Card>
              <div className="flex items-center gap-3 text-success">
                <ShieldCheck className="h-5 w-5" />
                <p className="text-sm font-semibold">Score impact</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Boost your score by reducing history retention, limiting personalized ads, and tightening audio permissions.
              </p>
            </Card>
            <Card>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Why track a score?</p>
                <p className="text-sm leading-6 text-slate-600">
                  A single score gives you confidence to compare changes and see whether privacy controls are actually improving your account health.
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
