import { tradeContractAbi, tradeContractAddress } from "@/generated/wagmi.gen"
import { useQuery } from "@tanstack/react-query"
import { formatUnits } from "viem"
import {
  useAccount,
  useChainId,
  usePublicClient,
  useSimulateContract,
} from "wagmi"

export function useEstimatedGasFee(offerId: bigint) {
  const { address: userAddress } = useAccount()
  const chainId = useChainId()
  const publicClient = usePublicClient()

  const { data: simulation } = useSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress[chainId as keyof typeof tradeContractAddress],
    functionName: "take",
    args: [offerId],
    account: userAddress,
    query: { enabled: !!userAddress },
  })

  const { data: gasFeeEth, isLoading: isGasLoading } = useQuery<
    string | undefined
  >({
    queryKey: ["gas-fee", offerId.toString(), chainId],
    enabled: !!simulation && !!publicClient,
    queryFn: async () => {
      const gas = simulation?.request.gas
      if (!gas) {
        console.warn("simulateContract returned no gas")
        return undefined
      }

      const gasPrice = (await publicClient?.getGasPrice()) || 0n
      return formatUnits(gas * gasPrice, 18)
    },
  })

  return { gasFeeEth, isGasLoading }
}
