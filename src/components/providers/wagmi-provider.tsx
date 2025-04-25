import type { ReactNode } from "react"
import { WagmiProvider as WP } from "wagmi"
import { getDefaultConfig } from "@rainbow-me/rainbowkit"
import { mainnet, polygonAmoy, sepolia } from "wagmi/chains"
import pack from "../../../package.json"

export const config = getDefaultConfig({
  appName: pack.name,
  projectId: import.meta.env.VITE_PROJECT_ID,
  chains: [mainnet, polygonAmoy, sepolia],
  ssr: false,
})

interface Web3ProviderProps {
  children: ReactNode
}

export function WagmiProvider({ children }: Web3ProviderProps) {
  return <WP config={config}>{children}</WP>
}
