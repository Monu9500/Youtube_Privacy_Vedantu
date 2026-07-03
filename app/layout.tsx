import type { Metadata } from 'next';
import './globals.css';
import { Analytics } from '../components/layout/Analytics';

export const metadata: Metadata = {
  title: 'YouTube Privacy Hub',
  description: 'A centralized privacy and consent experience designed for India DPDP compliance.',
  metadataBase: new URL('https://youtube-privacy-hub.example.com')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
