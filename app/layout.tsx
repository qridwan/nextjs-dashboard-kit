import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';

import './globals.css';

import { ThemeProvider, ThemeScript } from '@/components/theme-provider';
import { AuthInitializer } from '@/components/auth-initializer';
import { initializeAPI } from '@/lib/api/init';
import { StoreProvider } from '@/store/provider';

// Initialize API (mock or real based on env)
if (typeof window !== 'undefined') {
  initializeAPI();
}

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'nextjs-dashboard-kit',
  description:
    'A modern content management portal built with Next.js, TypeScript, and Tailwind CSS',
  keywords: ['content', 'portal', 'nextjs-dashboard-kit', 'cms'],
  authors: [{ name: 'nextjs-dashboard-kit Team' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'hsl(0, 0%, 100%)' },
    { media: '(prefers-color-scheme: dark)', color: 'hsl(222.2, 84%, 4.9%)' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <ThemeScript />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <StoreProvider>
          <ThemeProvider>
            <AuthInitializer />
            {children}
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
