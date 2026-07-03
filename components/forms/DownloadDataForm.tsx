'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/Button';
import { formatBytes } from '../../lib/utils';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  includeHistory: z.boolean(),
  includeProfile: z.boolean()
});

type DownloadFormValues = z.infer<typeof schema>;

interface DownloadDataFormProps {
  items: Array<{ id: string; title: string; size: number; status: string }>;
}

export function DownloadDataForm({ items }: DownloadDataFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState } = useForm<DownloadFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', includeHistory: true, includeProfile: true }
  });

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-900">Download email</label>
          <input
            type="email"
            {...register('email')}
            placeholder="rahul.sharma@example.com"
            className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
          {formState.errors.email && (
            <p className="mt-2 text-sm text-danger">{formState.errors.email.message}</p>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <input type="checkbox" {...register('includeHistory')} className="mr-3 h-4 w-4" />
            Include watch and search history
          </label>
          <label className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <input type="checkbox" {...register('includeProfile')} className="mr-3 h-4 w-4" />
            Include account preferences
          </label>
        </div>
        <div className="space-y-3 rounded-[1.8rem] bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          <p>Select the data you want to receive in your report. The file will be ready in a few seconds using mock export content.</p>
          <p className="font-semibold text-slate-900">Estimated size: {formatBytes(items.reduce((acc, item) => acc + item.size, 0))}</p>
        </div>
        <Button type="submit">Request export</Button>
      </form>
      {submitted ? (
        <div className="rounded-[1.8rem] bg-success/10 p-5 text-sm text-success">
          Your export request is being prepared. A download link will appear in the activity log section shortly.
        </div>
      ) : null}
    </div>
  );
}
