import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Product Marketplace',
  description: 'Buy powerful AI agents and prompts at affordable rates.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen antialiased flex flex-col`}>
        {/* Navigation Bar will go here */}
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        {/* Footer will go here */}
      </body>
    </html>
  );
}
