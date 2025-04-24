import type { ReactNode } from "react"
import "@rainbow-me/rainbowkit/styles.css"
import {
  getDefaultConfig,
  RainbowKitProvider,
  darkTheme,
} from "@rainbow-me/rainbowkit"
import { WagmiProvider } from "wagmi"
import { mainnet, polygonAmoy, sepolia } from "wagmi/chains"
import pack from "../../../package.json"

const config = getDefaultConfig({
  appName: pack.name,
  projectId: import.meta.env.VITE_PROJECT_ID,
  chains: [mainnet, polygonAmoy, sepolia],
  ssr: false,
})

interface Web3ProviderProps {
  children: ReactNode
}

export function Web3Provider({ children }: Web3ProviderProps) {
  return (
    <WagmiProvider config={config}>
      <RainbowKitProvider theme={darkTheme()}>{children}</RainbowKitProvider>
    </WagmiProvider>
  )
}
