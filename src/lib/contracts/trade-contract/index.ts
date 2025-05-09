import { AMOY, SEPOLIA } from "@/constants/tokens"
import { TRADE_CONTRACT_ADDRESSES } from "./addresses"
import abi from "./trade-contract.abi.json"

export const getTradeContract = (chainId: number) => {
  const address = {
    [SEPOLIA]: TRADE_CONTRACT_ADDRESSES.sepolia,
    [AMOY]: TRADE_CONTRACT_ADDRESSES.amoy,
  }[chainId]

  if (!address) throw new Error(`Unsupported chainId ${chainId}`)

  return {
    address,
    abi,
  } as const
}
