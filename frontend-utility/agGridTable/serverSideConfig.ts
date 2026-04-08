/**
 * Configuration for AG Grid Server-Side Row Model
 * Centralized defaults for server-side table functionality
 */

export interface ServerSideTableConfig {
  cacheBlockSize: number;
  maxBlocksInCache?: number;
  maxConcurrentDatasourceRequests: number;
  blockLoadDebounceMillis?: number;
}

export const DEFAULT_SERVER_SIDE_CONFIG: ServerSideTableConfig = {
  cacheBlockSize: 20,
  maxBlocksInCache: 20,
  maxConcurrentDatasourceRequests: 1,
  blockLoadDebounceMillis: 300,
};

/**
 * Merges user-provided config with defaults
 */
export function createServerSideConfig(
  overrides: Partial<ServerSideTableConfig> = {}
): ServerSideTableConfig {
  return {
    ...DEFAULT_SERVER_SIDE_CONFIG,
    ...overrides,
  };
}
