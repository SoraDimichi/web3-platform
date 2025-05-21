import type { Address } from "viem"
import { AMOY, SEPOLIA } from "./tokens"

export const TRADE_CONTRACT = {
  name: "TradeContract",
  address: {
    [SEPOLIA as number]:
      "0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC" as Address,
    [AMOY as number]: "0x89CA69458f187085C10B87D94A8C60a6461F0068" as Address,
  },
}
