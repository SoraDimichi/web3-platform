import type { ReactNode } from "react"
import { WagmiProvider as WP } from "wagmi"
import config from "@/lib/wagmi-config"

interface Web3ProviderProps {
  children: ReactNode
}

export function WagmiProvider({ children }: Web3ProviderProps) {
  return <WP config={config}>{children}</WP>
}
