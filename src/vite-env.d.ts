/// <reference types="vite/client" />
declare interface ImportMetaEnv {
  readonly VITE_PROJECT_ID: string
  readonly VITE_ETHERSCAN_API_KEY: string
  readonly VITE_THIRD_WEB_CLIENT_ID: string
  readonly VITE_THIRD_WEB_SECRET_KEY: string
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv
}

