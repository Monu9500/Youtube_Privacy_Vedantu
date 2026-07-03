'use client';

import { Settings2, Globe, Moon, SunMedium } from 'lucide-react';
import { useState } from 'react';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function SettingsPage() {
  const [language, setLanguage] = useState('English');
  const [mode, setMode] = useState('Light');

  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="settings" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Settings</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-950">Adjust your hub preferences.</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Configure language, accessibility, and notification preferences for this privacy prototype.
              </p>
            </div>
            <Card>
              <div className="space-y-5">
                <div className="flex items-center gap-3 text-info">
                  <Globe className="h-5 w-5" />
                  <p className="text-sm font-semibold">Language</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {['English', 'Hindi', 'Tamil', 'Marathi'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setLanguage(option)}
                      className={`rounded-3xl border px-4 py-3 text-sm font-medium transition ${language === option ? 'border-primary bg-primary/10 text-primary' : 'border-slate-200 bg-slate-50 text-slate-700'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
            <Card>
              <div className="space-y-5">
                <div className="flex items-center gap-3 text-primary">
                  <Moon className="h-5 w-5" />
                  <p className="text-sm font-semibold">Theme</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {['Light', 'Dark'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMode(option)}
                      className={`rounded-3xl border px-4 py-3 text-sm font-medium transition ${mode === option ? 'border-primary bg-primary/10 text-primary' : 'border-slate-200 bg-slate-50 text-slate-700'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </section>
          <aside className="space-y-6">
            <Card>
              <div className="flex items-center gap-3 text-success">
                <Settings2 className="h-5 w-5" />
                <p className="text-sm font-semibold">Design system</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                The hub uses a clean, modern layout with friendly language and accessible controls to support confident privacy decisions.
              </p>
            </Card>
            <Button variant="secondary">Save preferences</Button>
          </aside>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
