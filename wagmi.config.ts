import { defineConfig } from "@wagmi/cli"
import { react } from "@wagmi/cli/plugins"
import type { Abi } from "viem"
import { polygonAmoy, sepolia } from "wagmi/chains"
import tradeContractRawAbi from "./src/lib/contracts/trade-contract/trade-contract.abi.json"

// в ABI смарт-контракта есть устаревшие поля, поэтому делаем каст...
const tradeContractAbi = tradeContractRawAbi as Abi

export default defineConfig(() => {
  return {
    out: "src/generated/wagmi.gen.ts",
    contracts: [
      {
        name: "TradeContract",
        abi: tradeContractAbi,
        address: {
          [sepolia.id]: "0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC",
          [polygonAmoy.id]: "0x89CA69458f187085C10B87D94A8C60a6461F0068",
        },
      },
    ],
    plugins: [react()],
  }
})
