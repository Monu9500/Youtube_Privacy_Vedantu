import Link from 'next/link';

export function PageFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white/90 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="space-y-2">
          <p className="font-medium text-slate-900">YouTube Privacy Hub</p>
          <p>Designed as a product management prototype for DPDP aligned privacy controls.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-slate-600">
          <Link href="#">About</Link>
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms</Link>
          <Link href="#">DPDP Info</Link>
          <Link href="#">GitHub</Link>
          <span>v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
