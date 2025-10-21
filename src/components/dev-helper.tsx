/**
 * Development Helper Component
 * Shows mock API status and provides demo credentials for testing
 */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DEV_CONFIG, DEV_UTILS } from '@/lib/dev-config';
import axiosInstance from '@/lib/api/axios-instance';

interface DevHelperProps {
  className?: string;
}

export function DevHelper({ className }: DevHelperProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [apiTestResult, setApiTestResult] = useState<string>('');

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  const demoCredentials = DEV_UTILS.getDemoCredentials();
  const testUsers = DEV_UTILS.getTestUsers();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const testMockApi = async () => {
    setApiTestResult('Testing...');
    try {
      const response = await axiosInstance.post('/auth/login', {
        email: 'demo@example.com',
        password: 'password',
      });
      setApiTestResult(`✅ Success: ${response.data.message}`);
    } catch (error: any) {
      setApiTestResult(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div className={`fixed bottom-4 right-4 z-50 ${className}`}>
      <Card className="w-80 p-4 bg-card/95 backdrop-blur-sm border-2 border-primary/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-medium">Mock API Active</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? '−' : '+'}
          </Button>
        </div>

        {isExpanded && (
          <div className="space-y-4">
            {/* Demo Credentials */}
            <div>
              <h4 className="text-sm font-semibold mb-2">Demo Credentials</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Email:</span>
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {demoCredentials.email}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(demoCredentials.email)}
                  >
                    📋
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    Password:
                  </span>
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    {demoCredentials.password}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(demoCredentials.password)}
                  >
                    📋
                  </Button>
                </div>
              </div>
            </div>

            {/* Test Users */}
            <div>
              <h4 className="text-sm font-semibold mb-2">Test Users</h4>
              <div className="space-y-1">
                {testUsers.map((user, index) => (
                  <div key={index} className="text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">
                        {user.name}:
                      </span>
                      <code className="bg-muted px-1 py-0.5 rounded text-xs">
                        {user.email}
                      </code>
                    </div>
                    <div className="ml-2 text-muted-foreground">
                      Password: {user.password}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h4 className="text-sm font-semibold mb-2">Quick Actions</h4>
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    copyToClipboard(
                      `${demoCredentials.email}\n${demoCredentials.password}`
                    );
                  }}
                >
                  Copy Demo Login
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    window.location.href = '/auth';
                  }}
                >
                  Go to Auth
                </Button>
                <Button variant="primary" size="sm" onClick={testMockApi}>
                  Test API
                </Button>
              </div>
              {apiTestResult && (
                <div className="mt-2 text-xs text-muted-foreground">
                  {apiTestResult}
                </div>
              )}
            </div>

            {/* API Status */}
            <div className="pt-2 border-t">
              <div className="text-xs text-muted-foreground">
                <div>Mock API: ✅ Enabled</div>
                <div>Delay: {DEV_CONFIG.MOCK_DELAY}ms</div>
                <div>Mode: Development</div>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
