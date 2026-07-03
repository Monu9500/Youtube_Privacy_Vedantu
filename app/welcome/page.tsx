import Link from 'next/link';
import { ShieldCheck, BookOpen, Sparkles } from 'lucide-react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="dashboard" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <section className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Welcome to the privacy hub</p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              A simpler, safer way to manage YouTube privacy in one place.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              The YouTube Privacy Hub brings consent controls, activity review, and data requests into a clean, transparent experience that helps you make confident privacy choices.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button>
                <Link href="/consent">Get started</Link>
              </Button>
              <Button variant="secondary">
                <Link href="/privacy-dashboard">Explore dashboard</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-soft">
            <div className="space-y-6">
              <div className="rounded-3xl bg-primary/5 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Designed for DPDP</p>
                <p className="mt-4 text-base leading-7 text-slate-700">Built to communicate consent clearly, make data requests easy, and keep sensitive settings visible for every user.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Card className="rounded-[1.8rem] border-slate-200 p-5 shadow-none">
                  <div className="flex items-center gap-3 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                    <div>
                      <p className="text-sm font-semibold">Trusted controls</p>
                      <p className="mt-2 text-sm text-slate-600">Review permissions in plain language.</p>
                    </div>
                  </div>
                </Card>
                <Card className="rounded-[1.8rem] border-slate-200 p-5 shadow-none">
                  <div className="flex items-center gap-3 text-info">
                    <BookOpen className="h-5 w-5" />
                    <div>
                      <p className="text-sm font-semibold">Clear explanations</p>
                      <p className="mt-2 text-sm text-slate-600">Understand why YouTube uses your data.</p>
                    </div>
                  </div>
                </Card>
              </div>
              <div className="rounded-[1.8rem] border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-success">
                  <Sparkles className="h-5 w-5" />
                  <div>
                    <p className="text-sm font-semibold">Immediate privacy insights</p>
                    <p className="mt-2 text-sm text-slate-600">Track activity, downloads, and consent health from a single hub.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
