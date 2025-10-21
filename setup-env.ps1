# Environment Setup Script for nextjs-dashboard-kit (PowerShell)
# This script helps you create the .env.local file with all necessary variables

Write-Host "🚀 Setting up environment variables for nextjs-dashboard-kit..." -ForegroundColor Green
Write-Host ""

# Check if .env.local already exists
if (Test-Path ".env.local") {
    Write-Host "⚠️  .env.local already exists. Creating backup..." -ForegroundColor Yellow
    Copy-Item ".env.local" ".env.local.backup"
    Write-Host "✅ Backup created as .env.local.backup" -ForegroundColor Green
}

# Create .env.local file
$envContent = @"
# =============================================================================
# nextjs-dashboard-kit - ENVIRONMENT CONFIGURATION
# =============================================================================
# Generated on: $(Get-Date)
#
# IMPORTANT: This file contains sensitive information and should not be committed to version control.
# Add .env.local to your .gitignore file.
# =============================================================================

# =============================================================================
# APPLICATION CONFIGURATION
# =============================================================================

# Application Environment
NODE_ENV=development

# Application Settings
NEXT_PUBLIC_APP_NAME=nextjs-dashboard-kit
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_APP_DESCRIPTION=A modern content management portal built with Next.js

# =============================================================================
# API CONFIGURATION
# =============================================================================

# API Mode (mock | real)
NEXT_PUBLIC_API_MODE=mock

# API Base URL
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# API Settings
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_API_RETRY_ATTEMPTS=3
NEXT_PUBLIC_API_RETRY_DELAY=1000

# Mock API Settings
NEXT_PUBLIC_USE_MOCK_API=true
NEXT_PUBLIC_MOCK_DELAY=500

# =============================================================================
# AUTHENTICATION CONFIGURATION
# =============================================================================

# JWT Settings
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-key-here
NEXT_PUBLIC_JWT_EXPIRES_IN=3600
NEXT_PUBLIC_JWT_REFRESH_EXPIRES_IN=604800

# Session Settings
NEXT_PUBLIC_SESSION_SECRET=your-session-secret-here
NEXT_PUBLIC_SESSION_MAX_AGE=86400

# =============================================================================
# DEVELOPMENT & DEBUGGING
# =============================================================================

# Debug Settings
NEXT_PUBLIC_DEBUG=true
NEXT_PUBLIC_VERBOSE_LOGGING=true
NEXT_PUBLIC_SHOW_DEV_TOOLS=true

# Hot Reload
NEXT_PUBLIC_FAST_REFRESH=true
NEXT_PUBLIC_TURBOPACK=true

# =============================================================================
# DEMO CREDENTIALS (for development)
# =============================================================================

# Demo User Credentials
NEXT_PUBLIC_DEMO_EMAIL=demo@example.com
NEXT_PUBLIC_DEMO_PASSWORD=password
NEXT_PUBLIC_DEMO_NAME=Demo User

# Test User Credentials
NEXT_PUBLIC_TEST_USER_1_EMAIL=john@example.com
NEXT_PUBLIC_TEST_USER_1_PASSWORD=password123
NEXT_PUBLIC_TEST_USER_1_NAME=John Doe

NEXT_PUBLIC_TEST_USER_2_EMAIL=jane@example.com
NEXT_PUBLIC_TEST_USER_2_PASSWORD=password123
NEXT_PUBLIC_TEST_USER_2_NAME=Jane Smith

# =============================================================================
# FEATURE FLAGS
# =============================================================================

# Feature Toggles
NEXT_PUBLIC_ENABLE_REGISTRATION=true
NEXT_PUBLIC_ENABLE_PASSWORD_RESET=true
NEXT_PUBLIC_ENABLE_EMAIL_VERIFICATION=false
NEXT_PUBLIC_ENABLE_TWO_FACTOR=false
NEXT_PUBLIC_ENABLE_SOCIAL_LOGIN=false
NEXT_PUBLIC_ENABLE_DARK_MODE=true
NEXT_PUBLIC_ENABLE_NOTIFICATIONS=true
NEXT_PUBLIC_ENABLE_FILE_UPLOAD=true

# =============================================================================
# SECURITY CONFIGURATION
# =============================================================================

# CORS Settings
NEXT_PUBLIC_CORS_ORIGIN=http://localhost:3000
NEXT_PUBLIC_CORS_CREDENTIALS=true

# Rate Limiting
NEXT_PUBLIC_RATE_LIMIT_MAX=100
NEXT_PUBLIC_RATE_LIMIT_WINDOW=900000

# Security Headers
NEXT_PUBLIC_CONTENT_SECURITY_POLICY=default-src 'self'
NEXT_PUBLIC_X_FRAME_OPTIONS=DENY
NEXT_PUBLIC_X_CONTENT_TYPE_OPTIONS=nosniff

# =============================================================================
# PRODUCTION OVERRIDES
# =============================================================================

# Uncomment and modify for production deployment
# NODE_ENV=production
# NEXT_PUBLIC_API_MODE=real
# NEXT_PUBLIC_API_URL=https://api.nextjs-dashboard-kit.com
# NEXT_PUBLIC_CORS_ORIGIN=https://nextjs-dashboard-kit.com
# NEXT_PUBLIC_DEBUG=false
# NEXT_PUBLIC_VERBOSE_LOGGING=false
"@

# Write the content to .env.local
$envContent | Out-File -FilePath ".env.local" -Encoding UTF8

Write-Host "✅ .env.local file created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Review the .env.local file and customize values as needed"
Write-Host "2. Add .env.local to your .gitignore file if not already present"
Write-Host "3. Restart your development server: npm run dev"
Write-Host ""
Write-Host "🔧 Key settings configured:" -ForegroundColor Cyan
Write-Host "   - Mock API: Enabled"
Write-Host "   - Debug logging: Enabled"
Write-Host "   - Demo credentials: demo@example.com / password"
Write-Host "   - API timeout: 30 seconds"
Write-Host "   - Mock delay: 500ms"
Write-Host ""
Write-Host "🎯 You can now test the authentication system with mock API!" -ForegroundColor Green
