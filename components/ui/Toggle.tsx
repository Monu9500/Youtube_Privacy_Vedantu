'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

interface ToggleProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
}

export function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-10 w-14 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        checked ? 'border-primary bg-primary/10' : 'border-slate-300 bg-slate-200'
      )}
    >
      <span className={cn('absolute left-1 h-8 w-8 rounded-full bg-white shadow-sm transition-transform duration-200', checked ? 'translate-x-8' : 'translate-x-0')} />
      <span className="sr-only">{label ?? 'Toggle setting'}</span>
    </button>
  );
}
