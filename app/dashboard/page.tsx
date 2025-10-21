/**
 * Dashboard Page
 * Protected dashboard page for authenticated users
 */

'use client';

import { AuthGuard } from '@/components/auth-guard';
import { DashboardLayout } from '@/components/dashboard';
import { DevHelper } from '@/components/dev-helper';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <DashboardContent />
      </DashboardLayout>
    </AuthGuard>
  );
}

function DashboardContent() {
  return (
    <>
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome to your nextjs-dashboard-kit dashboard
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Stats Card 1 */}
        <div className="card">
          <div className="card-header">
            <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h3 className="card-title">Total Content</h3>
            <p className="text-2xl font-bold text-primary">1,234</p>
            <p className="card-description">+12% from last month</p>
          </div>
        </div>

        {/* Stats Card 2 */}
        <div className="card">
          <div className="card-header">
            <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-success/10 text-success">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <h3 className="card-title">Active Users</h3>
            <p className="text-2xl font-bold text-success">567</p>
            <p className="card-description">+8% from last month</p>
          </div>
        </div>

        {/* Stats Card 3 */}
        <div className="card">
          <div className="card-header">
            <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10 text-warning">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="card-title">Pending Reviews</h3>
            <p className="text-2xl font-bold text-warning">23</p>
            <p className="card-description">-5% from last month</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h3 className="mb-4 text-xl font-semibold">Recent Activity</h3>
        <div className="card">
          <div className="card-content">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New content published</p>
                  <p className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-success"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    User registration completed
                  </p>
                  <p className="text-xs text-muted-foreground">
                    15 minutes ago
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-warning"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Content review requested
                  </p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Development Helper */}
      <DevHelper />
    </>
  );
}
