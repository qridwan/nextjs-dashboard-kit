# Environment Configuration for nextjs-dashboard-kit

# Copy this file to .env.local and customize as needed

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

# DATABASE CONFIGURATION

# =============================================================================

# Database URL (for production)

DATABASE_URL=postgresql://username:password@localhost:5432/nextjs-dashboard-kit_portal

# Database Settings

DB_HOST=localhost
DB_PORT=5432
DB_NAME=nextjs-dashboard-kit_portal
DB_USER=postgres
DB_PASSWORD=password

# =============================================================================

# REDIS CONFIGURATION (for caching/sessions)

# =============================================================================

REDIS_URL=redis://localhost:6379
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# =============================================================================

# EMAIL CONFIGURATION

# =============================================================================

# SMTP Settings

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@nextjs-dashboard-kit.com

# Email Templates

NEXT_PUBLIC_EMAIL_VERIFICATION_URL=http://localhost:3000/auth/verify-email
NEXT_PUBLIC_PASSWORD_RESET_URL=http://localhost:3000/auth/reset-password

# =============================================================================

# FILE UPLOAD CONFIGURATION

# =============================================================================

# File Upload Settings

NEXT_PUBLIC_MAX_FILE_SIZE=10485760
NEXT_PUBLIC_ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,image/webp,application/pdf

# Storage Settings

NEXT_PUBLIC_STORAGE_PROVIDER=local
NEXT_PUBLIC_STORAGE_PATH=./uploads

# AWS S3 (if using S3)

AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=nextjs-dashboard-kit-portal-uploads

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

# MONITORING & ANALYTICS

# =============================================================================

# Analytics

NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX
NEXT_PUBLIC_MIXPANEL_TOKEN=your-mixpanel-token

# Error Tracking

NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
NEXT_PUBLIC_SENTRY_ENVIRONMENT=development

# Performance Monitoring

NEXT_PUBLIC_NEW_RELIC_LICENSE_KEY=your-newrelic-key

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

# EXTERNAL SERVICES

# =============================================================================

# Payment Processing

NEXT*PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test*...
STRIPE*SECRET_KEY=sk_test*...
STRIPE*WEBHOOK_SECRET=whsec*...

# Social Media APIs

NEXT_PUBLIC_FACEBOOK_APP_ID=your-facebook-app-id
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
NEXT_PUBLIC_TWITTER_CLIENT_ID=your-twitter-client-id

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
