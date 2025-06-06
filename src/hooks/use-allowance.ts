import { useAccount, useChainId } from "wagmi"
import { useReadContract } from "wagmi"
import { erc20Abi as abi, type Address } from "viem"
import { tradeContractAddress } from "@/generated/wagmi.gen"

function useAllowance(address: Address, enabled = false) {
  const { address: addressUser } = useAccount()
  if (!addressUser) {
    return {
      data: null,
      error: Error("No addressUser provided"),
      isError: true,
      isSuccess: false,
      isLoading: false,
      refetch: () => ({
        data: null,
        error: Error("No addressUser provided"),
        isError: true,
        isSuccess: false,
        isLoading: false,
      }),
    }
  }

  const chainId = useChainId()

  return useReadContract({
    address: address,
    abi,
    functionName: "allowance",
    args: [
      addressUser,
      tradeContractAddress[chainId as keyof typeof tradeContractAddress],
    ],
    query: { enabled },
  })
}

export default useAllowance
