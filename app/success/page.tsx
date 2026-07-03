'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="dashboard" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <Card className="rounded-[2rem] bg-white p-12 text-center shadow-soft">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h1 className="mt-8 text-4xl font-semibold text-slate-950">Success</h1>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Your privacy choices are saved in the prototype. You can continue exploring the dashboard or review the activity timeline for the latest updates.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/privacy-dashboard" className="inline-flex items-center justify-center rounded-[1.5rem] bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#cc2d2d]">
                Back to dashboard
              </Link>
              <Button variant="secondary">
                <Link href="/activity-log">View activity</Link>
              </Button>
            </div>
          </Card>
          <div className="space-y-6">
            <Card className="rounded-[2rem] p-8">
              <h2 className="text-xl font-semibold text-slate-950">What happens next</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                <li>• Your latest privacy settings are reflected throughout the hub.</li>
                <li>• Data downloads and deletion actions are tracked in the activity timeline.</li>
                <li>• You can revisit consent controls any time from the navigation menu.</li>
              </ul>
            </Card>
            <Card className="rounded-[2rem] p-8 bg-slate-50">
              <h2 className="text-xl font-semibold text-slate-950">Need help?</h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                This prototype is designed to show how a modern privacy experience can feel intuitive, safe, and easy to use.
              </p>
            </Card>
          </div>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
