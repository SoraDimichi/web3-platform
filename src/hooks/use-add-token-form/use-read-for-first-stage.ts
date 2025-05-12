import config from "@/lib/wagmi-config"
import { useQueryClient } from "@tanstack/react-query"
import { readContracts } from "@wagmi/core"
import { type Address, erc20Abi } from "viem"
import { useChainId } from "wagmi"

const readForFirstStage = async (chainId: number, address: Address) => {
  const a = { address, abi: erc20Abi }
  const names = ["decimals", "name"]
  const contracts = names.map((functionName) => ({ ...a, functionName }))
  return readContracts({ ...config, chainId }, { contracts }).then((items) => {
    for (const item of items) {
      if (item.error) throw item.error
    }
    return Object.fromEntries(
      items.map((item, i) => [names[i], item.result]),
    ) as { decimals: number; name: string }
  })
}

const useReadForFirstStage = () => {
  const client = useQueryClient()
  const chainId = useChainId()

  return (address: Address) =>
    client.fetchQuery({
      queryKey: ["addTokenZeroStage", address, chainId],
      queryFn: () => readForFirstStage(chainId, address),
      staleTime: Number.POSITIVE_INFINITY,
    })
}

export default useReadForFirstStage
