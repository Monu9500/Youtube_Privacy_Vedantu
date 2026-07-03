'use client';

import { useMemo } from 'react';
import { CheckCircle2, ShieldCheck, Info, Sparkles } from 'lucide-react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ConsentCard } from '../../components/consent/ConsentCard';
import { useConsent } from '../../hooks/useConsent';
import { consentItems } from '../../lib/mockData';

export default function ConsentPage() {
  const { consentItems: items, updateConsent, enabledCount } = useConsent(consentItems);
  const activeLabel = useMemo(() => `${enabledCount} of ${items.length} settings active`, [enabledCount, items.length]);

  const handleConsentToggle = (id: string, enabled: boolean) => {
    updateConsent(id, enabled ? 'enabled' : 'disabled');
  };

  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="consent" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Consent center</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">Review and manage your data permissions.</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Control the features that use your watch and search data, personalize recommendations, and keep analytics transparent. Changes take effect immediately within the prototype.
              </p>
            </div>
            <div className="space-y-5">
              {items.map((item) => (
                <ConsentCard key={item.id} item={item} onToggle={handleConsentToggle} />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <Card>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Status</p>
                    <h2 className="mt-2 text-3xl font-semibold text-slate-950">{activeLabel}</h2>
                  </div>
                  <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm font-semibold text-success">Privacy friendly</div>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  Refine the controls above to limit the data YouTube stores or uses for recommendations. Every choice is designed to be simple and transparent.
                </p>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3 text-info">
                    <Info className="h-5 w-5" />
                    <div>
                      <p className="text-sm font-semibold">Why these settings matter</p>
                      <p className="mt-2 text-sm text-slate-600">Consent choices help ensure your data is used only for goals you understand and agree with.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            <Card>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Sparkles className="h-5 w-5" />
                  <p className="text-sm font-semibold">Recommended action</p>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  Consider pausing voice recording when you are not using voice commands. This reduces the amount of sensitive audio data processed by the platform.
                </p>
                <Button variant="secondary">Save preferences</Button>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
