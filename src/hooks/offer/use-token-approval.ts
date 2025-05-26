import { tradeContractAddress } from "@/generated/wagmi.gen"
import { useQuery } from "@tanstack/react-query"
import { toast } from "sonner"
import { type Address, erc20Abi } from "viem"
import { useAccount, useChainId, usePublicClient } from "wagmi"

export function useTokenApproval({
  token,
  requiredAmount,
  enabled,
}: {
  token?: Address
  requiredAmount?: bigint
  enabled?: boolean
}) {
  const publicClient = usePublicClient()
  const chainId = useChainId()
  const { address: userAddress } = useAccount()

  const contractAddressAsSpender = chainId
    ? tradeContractAddress[chainId as keyof typeof tradeContractAddress]
    : undefined

  return useQuery({
    queryKey: [
      "allowance",
      token,
      userAddress,
      contractAddressAsSpender,
      requiredAmount?.toString(),
    ],
    queryFn: async () => {
      if (
        !token ||
        !contractAddressAsSpender ||
        !userAddress ||
        !requiredAmount?.toString()
      ) {
        toast.error("Missing params for allowance check")
        throw new Error("Missing params for allowance check")
      }

      const allowance = await publicClient?.readContract({
        address: token,
        abi: erc20Abi,
        functionName: "allowance",
        args: [userAddress, contractAddressAsSpender],
      })

      if (!allowance || !requiredAmount) {
        return null
      }

      return allowance >= requiredAmount
    },
    enabled:
      enabled &&
      !!token &&
      !!contractAddressAsSpender &&
      !!userAddress &&
      !!requiredAmount?.toString(),
    refetchInterval: 1000 * 10,
  })
}
