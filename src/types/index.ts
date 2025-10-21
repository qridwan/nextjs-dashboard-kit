/**
 * nextjs-dashboard-kit - Global Type Definitions
 */

/**
 * Common utility types
 */
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Maybe<T> = T | null | undefined;

/**
 * Make specific properties required
 */
export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };

/**
 * Make specific properties optional
 */
export type WithOptional<T, K extends keyof T> = Omit<T, K> &
  Partial<Pick<T, K>>;

/**
 * Deep partial type
 */
export type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

/**
 * Extract promise type
 */
export type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

/**
 * API Response wrapper
 */
export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  success: boolean;
  error?: ApiError;
}

/**
 * API Error structure
 */
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  statusCode?: number;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/**
 * Sort options
 */
export interface SortOptions {
  field: string;
  order: 'asc' | 'desc';
}

/**
 * Filter options
 */
export interface FilterOptions {
  field: string;
  operator: 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'contains';
  value: unknown;
}

/**
 * Query parameters
 */
export interface QueryParams {
  page?: number;
  pageSize?: number;
  sort?: SortOptions;
  filters?: FilterOptions[];
  search?: string;
}

/**
 * Loading state
 */
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

/**
 * Async state
 */
export interface AsyncState<T, E = Error> {
  data: T | null;
  error: E | null;
  status: LoadingState;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
}

/**
 * User role types (example - customize as needed)
 */
export type UserRole = 'admin' | 'editor' | 'viewer';

/**
 * User status
 */
export type UserStatus = 'active' | 'inactive' | 'pending' | 'suspended';

/**
 * Base entity with common fields
 */
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Component props with children
 */
export interface WithChildren {
  children: React.ReactNode;
}

/**
 * Component props with className
 */
export interface WithClassName {
  className?: string;
}

/**
 * Common component props
 */
export interface ComponentProps extends WithChildren, WithClassName {
  id?: string;
  'data-testid'?: string;
}
