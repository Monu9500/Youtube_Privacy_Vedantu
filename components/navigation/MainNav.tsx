'use client';

import Link from 'next/link';
import { Moon, SunMedium } from 'lucide-react';
import { appRoutes } from '../../lib/routes';
import { useTheme } from '../../hooks/useTheme';
import { userProfile } from '../../lib/mockData';
import { cn } from '../../lib/utils';

interface MainNavProps {
  active?: string;
}

export function MainNav({ active }: MainNavProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">YouTube Privacy Hub</p>
          <p className="text-base font-semibold text-slate-950">Your centralized privacy center</p>
        </div>
        <nav className="hidden items-center gap-1 lg:flex">
          {appRoutes.slice(0, 8).map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                'rounded-full px-3 py-2 text-sm transition-colors duration-200',
                active === route.key ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100'
              )}
            >
              {route.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <div className="hidden items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-2 sm:flex">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">{userProfile.avatarLabel}</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-950">{userProfile.name}</p>
              <p className="text-xs text-slate-500">{userProfile.role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
