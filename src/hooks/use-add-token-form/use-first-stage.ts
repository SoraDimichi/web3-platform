import { type Address, erc20Abi } from "viem"
import { useReadContracts } from "wagmi"

const useFirstStage = (address: Address, enabled = false) => {
  const a = { address, abi: erc20Abi }
  const names = ["decimals", "name"]
  const contracts = names.map((functionName) => ({ ...a, functionName }))

  return useReadContracts({
    contracts,
    query: { enabled, staleTime: Number.POSITIVE_INFINITY },
  })
}

export default useFirstStage
