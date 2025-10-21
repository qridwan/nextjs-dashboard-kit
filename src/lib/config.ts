/**
 * Environment Configuration Loader
 * Safely loads and validates environment variables with typed errors
 */

/**
 * Custom error for missing environment variables
 */
export class EnvConfigError extends Error {
  constructor(
    public missingKeys: string[],
    public message: string = `Missing required environment variables: ${missingKeys.join(', ')}`
  ) {
    super(message);
    this.name = 'EnvConfigError';
  }
}

/**
 * Environment variable configuration
 */
interface EnvConfig {
  // API Configuration
  apiUrl: string;
  apiMode: 'mock' | 'real';

  // App Configuration
  appName: string;
  appUrl: string;

  // Feature Flags
  enableAnalytics: boolean;
  enableMockApi: boolean;

  // Environment
  nodeEnv: 'development' | 'production' | 'test';
  isDevelopment: boolean;
  isProduction: boolean;
  isTest: boolean;
}

/**
 * Required environment variable keys
 */
const REQUIRED_ENV_KEYS = {
  public: [
    'NEXT_PUBLIC_API_URL',
    'NEXT_PUBLIC_APP_NAME',
    'NEXT_PUBLIC_APP_URL',
  ],
  private: [],
} as const;

/**
 * Optional environment variable keys with defaults
 */
const OPTIONAL_ENV_KEYS = {
  NEXT_PUBLIC_API_MODE: 'mock',
  NEXT_PUBLIC_ENABLE_ANALYTICS: 'false',
  NEXT_PUBLIC_ENABLE_MOCK_API: 'true',
  NODE_ENV: 'development',
} as const;

/**
 * Get environment variable safely
 */
function getEnvVar(key: string): string | undefined {
  if (typeof window !== 'undefined') {
    // Client-side: only access NEXT_PUBLIC_ variables
    if (key.startsWith('NEXT_PUBLIC_')) {
      return process.env[key];
    }
    return undefined;
  }
  // Server-side: access all variables
  return process.env[key];
}

/**
 * Validate required environment variables
 */
function validateEnvVars(): void {
  const missingKeys: string[] = [];

  // Check public variables
  for (const key of REQUIRED_ENV_KEYS.public) {
    if (!getEnvVar(key)) {
      missingKeys.push(key);
    }
  }

  // Check private variables (server-side only)
  if (typeof window === 'undefined') {
    for (const key of REQUIRED_ENV_KEYS.private) {
      if (!getEnvVar(key)) {
        missingKeys.push(key);
      }
    }
  }

  if (missingKeys.length > 0) {
    throw new EnvConfigError(missingKeys);
  }
}

/**
 * Parse boolean environment variable
 */
function parseBoolean(
  value: string | undefined,
  defaultValue = false
): boolean {
  if (value === undefined) return defaultValue;
  return value.toLowerCase() === 'true' || value === '1';
}

/**
 * Load and validate environment configuration
 */
function loadConfig(): EnvConfig {
  // Validate required variables
  validateEnvVars();

  // Get required variables
  const apiUrl = getEnvVar('NEXT_PUBLIC_API_URL')!;
  const appName = getEnvVar('NEXT_PUBLIC_APP_NAME')!;
  const appUrl = getEnvVar('NEXT_PUBLIC_APP_URL')!;

  // Get optional variables with defaults
  const apiMode = (getEnvVar('NEXT_PUBLIC_API_MODE') ||
    OPTIONAL_ENV_KEYS.NEXT_PUBLIC_API_MODE) as 'mock' | 'real';

  const enableAnalytics = parseBoolean(
    getEnvVar('NEXT_PUBLIC_ENABLE_ANALYTICS'),
    parseBoolean(OPTIONAL_ENV_KEYS.NEXT_PUBLIC_ENABLE_ANALYTICS)
  );

  const enableMockApi = parseBoolean(
    getEnvVar('NEXT_PUBLIC_ENABLE_MOCK_API'),
    parseBoolean(OPTIONAL_ENV_KEYS.NEXT_PUBLIC_ENABLE_MOCK_API)
  );

  const nodeEnv = (getEnvVar('NODE_ENV') ||
    OPTIONAL_ENV_KEYS.NODE_ENV) as EnvConfig['nodeEnv'];

  return {
    apiUrl,
    apiMode,
    appName,
    appUrl,
    enableAnalytics,
    enableMockApi,
    nodeEnv,
    isDevelopment: nodeEnv === 'development',
    isProduction: nodeEnv === 'production',
    isTest: nodeEnv === 'test',
  };
}

/**
 * Cached configuration instance
 */
let configInstance: EnvConfig | null = null;

/**
 * Get application configuration
 * Throws EnvConfigError if required variables are missing
 */
export function getConfig(): EnvConfig {
  if (!configInstance) {
    configInstance = loadConfig();
  }
  return configInstance;
}

/**
 * Reset configuration (useful for testing)
 */
export function resetConfig(): void {
  configInstance = null;
}

/**
 * Check if a specific environment variable exists
 */
export function hasEnvVar(key: string): boolean {
  return getEnvVar(key) !== undefined;
}

/**
 * Get raw environment variable (with type safety)
 */
export function getRawEnvVar(key: string): string | undefined {
  return getEnvVar(key);
}

/**
 * Validate configuration on module load
 * This ensures errors are caught early
 */
if (typeof window === 'undefined') {
  // Server-side: validate immediately
  try {
    getConfig();
    console.log('✅ Environment configuration loaded successfully');
  } catch (error) {
    if (error instanceof EnvConfigError) {
      console.error('❌ Environment configuration error:', error.message);
      console.error('Missing keys:', error.missingKeys);
    }
    throw error;
  }
} else {
  // Client-side: validate on first access
  try {
    getConfig();
  } catch (error) {
    if (error instanceof EnvConfigError) {
      console.error('❌ Environment configuration error:', error.message);
    }
  }
}

/**
 * Export config instance for direct access
 * Use getConfig() for guaranteed fresh config
 */
export const config = getConfig();
