import type { Metadata } from 'next';
import './globals.css';
import React from 'react';
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: 'Faber Car S.R.L',
  description: 'Faber Car frontend migrated to Next.js',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it-IT" data-theme="faber-theme-light">
      <body>
        {/* Header hidden on /admin routes inside HeaderApp */}
        <Navbar/>
        <main className="flex-1 min-h-screen">{children}</main>

      </body>
    </html>
  );
}
