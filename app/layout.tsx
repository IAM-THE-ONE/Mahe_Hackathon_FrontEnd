import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { VehicleProvider } from '@/context/VehicleContext';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Project Sentinel AI',
  description: 'Automotive Cybersecurity Dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans min-h-screen flex flex-col bg-white text-slate-700`}>
        <VehicleProvider>
          <nav className="border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex space-x-8 items-center">
                  <Link href="/" className="font-bold text-lg tracking-wider">
                    SENTINEL AI
                  </Link>
                  <Link href="/dashboard" className="text-sm hover:text-slate-900 transition-colors">
                    Command Center
                  </Link>
                  <Link href="/analysis" className="text-sm hover:text-slate-900 transition-colors">
                    Threat Analysis
                  </Link>
                  <Link href="/response" className="text-sm hover:text-slate-900 transition-colors">
                    System Logs
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </VehicleProvider>
      </body>
    </html>
  );
}
