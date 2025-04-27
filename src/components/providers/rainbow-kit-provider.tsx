import { RainbowKitProvider as RKP, darkTheme } from "@rainbow-me/rainbowkit"
import type { ReactNode } from "react"

interface Web3ProviderProps {
  children: ReactNode
}

export function RainbowKitProvider({ children }: Web3ProviderProps) {
  return <RKP theme={darkTheme()}>{children}</RKP>
}
