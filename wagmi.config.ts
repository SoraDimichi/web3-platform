import { defineConfig } from "@wagmi/cli"
import { etherscan, react } from "@wagmi/cli/plugins"
import { sepolia } from "wagmi/chains"
import { TRADE_CONTRACT } from "./src/constants/trade-contract"

export default defineConfig({
  out: "src/generated/wagmi.gen.ts",
  plugins: [
    etherscan({
      // biome-ignore lint/style/noNonNullAssertion: we must have api key to use wagmi generator
      apiKey: process.env.ETHERSCAN_API_KEY!,
      chainId: sepolia.id,
      contracts: [TRADE_CONTRACT],
    }),
    react(),
  ],
})
