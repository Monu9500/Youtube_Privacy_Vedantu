import { cn } from '../../lib/utils';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft', className)}>
      {children}
    </div>
  );
}
