'use client';

import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { MainNav } from '../../components/navigation/MainNav';
import { PageFooter } from '../../components/layout/PageFooter';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

const deleteSchema = z.object({
  confirmPhrase: z.literal('DELETE'),
  acknowledge: z.literal(true)
});

type DeleteFormValues = z.infer<typeof deleteSchema>;

export default function DeleteDataPage() {
  const [requestComplete, setRequestComplete] = useState(false);
  const { register, handleSubmit, formState } = useForm<DeleteFormValues>({
    resolver: zodResolver(deleteSchema),
    defaultValues: { confirmPhrase: 'DELETE', acknowledge: true }
  });

  const onSubmit = () => setRequestComplete(true);

  return (
    <div className="min-h-screen bg-surface text-slate-950">
      <MainNav active="delete-data" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft">
              <div className="flex items-start gap-4">
                <div className="rounded-3xl bg-danger/10 p-4 text-danger">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-danger">Delete my data</p>
                  <h1 className="mt-4 text-4xl font-semibold text-slate-950">Permanently remove your account data.</h1>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Use this option to exercise your DPDP right to erasure. This action is irreversible and may change how YouTube personalizes your experience.
              </p>
            </div>
            <Card>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-900">Type DELETE to confirm</label>
                  <input
                    type="text"
                    {...register('confirmPhrase')}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-danger focus:ring-2 focus:ring-danger/10"
                  />
                  {formState.errors.confirmPhrase && (
                    <p className="mt-2 text-sm text-danger">You must type DELETE exactly.</p>
                  )}
                </div>
                <label className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <input type="checkbox" {...register('acknowledge')} className="h-4 w-4" />
                  <span className="text-sm text-slate-700">
                    I understand this will delete my watch history, search history, preferences, and profile export data.
                  </span>
                </label>
                {formState.errors.acknowledge && (
                  <p className="text-sm text-danger">Please confirm you understand the action.</p>
                )}
                <Button type="submit" variant="danger">
                  Confirm deletion
                </Button>
                {requestComplete ? (
                  <div className="rounded-[1.8rem] bg-success/10 p-4 text-sm text-success">
                    Your deletion request has been submitted. The mock prototype shows the success confirmation immediately.
                  </div>
                ) : null}
              </form>
            </Card>
          </section>
          <aside className="space-y-6">
            <Card>
              <div className="flex items-center gap-3 text-success">
                <ShieldAlert className="h-5 w-5" />
                <p className="text-sm font-semibold">Data protection</p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                The hub protects your rights by making it easy to delete personal data and understand how that action affects your account.
              </p>
            </Card>
          </aside>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
