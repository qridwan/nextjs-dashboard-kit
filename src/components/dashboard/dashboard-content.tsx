/**
 * Dashboard Content Component
 * Main content area wrapper
 */

'use client';

interface DashboardContentProps {
  children: React.ReactNode;
}

export function DashboardContent({ children }: DashboardContentProps) {
  return (
    <main className="flex-1">
      <div className="px-4 py-6 lg:px-6">{children}</div>
    </main>
  );
}
