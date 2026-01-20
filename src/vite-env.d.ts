/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_APP_VERSION: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_API_TIMEOUT: string
  readonly VITE_DEV_MODE: string
  readonly VITE_DEBUG_PERFORMANCE: string
  readonly VITE_ENABLE_PERFORMANCE_MONITORING: string
  readonly VITE_ENABLE_DEBUG_LOGGING: string
  readonly VITE_BUILD_SOURCEMAP: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
