import { ChartBar, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { PrivacyScoreRing } from '../../components/charts/PrivacyScoreRing';
import { ActivityTimeline } from '../../components/charts/ActivityTimeline';
import { dashboardMetrics, privacyScore, activityTimeline } from '../../lib/mockData';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="privacy" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Privacy dashboard</p>
                  <h1 className="mt-4 text-4xl font-semibold text-slate-950">A single view of your privacy health.</h1>
                </div>
                <Button variant="secondary">Review privacy score</Button>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                See how your permissions, history, and ad settings add up to an overall score and discover quick actions you can take right now.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {dashboardMetrics.map((metric) => (
                <Card key={metric.id} className="rounded-[2rem] p-6">
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{metric.title}</div>
                  <div className="mt-4 text-3xl font-semibold text-slate-950">{metric.value}</div>
                  <div className="mt-2 text-sm text-slate-600">{metric.description}</div>
                  <div className="mt-4 text-sm font-semibold text-slate-700">{metric.delta}</div>
                </Card>
              ))}
            </div>
            <Card className="rounded-[2rem] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Privacy score</p>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-950">{privacyScore.value} / 100</h2>
                </div>
                <ArrowRight className="h-6 w-6 text-primary" />
              </div>
              <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr] items-center">
                <div className="text-sm leading-7 text-slate-600">{privacyScore.summary}</div>
                <div className="h-60 w-full">
                  <PrivacyScoreRing value={privacyScore.value} />
                </div>
              </div>
            </Card>
          </section>
          <aside className="space-y-6">
            <Card className="rounded-[2rem] p-6">
              <div className="flex items-center gap-3 text-info">
                <ChartBar className="h-5 w-5" />
                <p className="text-sm font-semibold">Activity summary</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">Recent privacy events and consent changes across your account.</p>
              <div className="mt-6">
                <ActivityTimeline items={activityTimeline.slice(0, 3)} />
              </div>
            </Card>
            <Card className="rounded-[2rem] p-6">
              <div className="flex items-center gap-3 text-success">
                <ShieldCheck className="h-5 w-5" />
                <p className="text-sm font-semibold">Trusted guidance</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">Use the hub to pause data collection, request downloads, or delete records safely.</p>
            </Card>
          </aside>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
