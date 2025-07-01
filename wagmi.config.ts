import { defineConfig, loadEnv } from "@wagmi/cli"
import { etherscan, react } from "@wagmi/cli/plugins"
import { arbitrumSepolia, polygonAmoy, sepolia } from "wagmi/chains"

export default defineConfig(() => {
  const env = loadEnv({
    mode: process.env.NODE_ENV,
    envDir: process.cwd(),
  })

  return {
    out: "src/generated/wagmi.gen.ts",
    plugins: [
      etherscan({
        apiKey: env.VITE_ETHERSCAN_API_KEY,
        chainId: sepolia.id,
        contracts: [
          {
            name: "TradeContract",
            address: {
              [sepolia.id]: "0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC",
              [polygonAmoy.id]: "0x89CA69458f187085C10B87D94A8C60a6461F0068",
            },
          },
        ],
      }),
      etherscan({
        apiKey: env.VITE_ETHERSCAN_API_KEY,
        chainId: arbitrumSepolia.id,
        contracts: [
          {
            name: "NFTContract",
            address: "0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25",
          },
        ],
        cacheDuration: 0,
      }),
      react(),
    ],
  }
})
