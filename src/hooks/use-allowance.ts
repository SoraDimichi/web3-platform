import { tradeContractAddress } from "@/generated/wagmi.gen"
import { type Address, erc20Abi as abi } from "viem"
import { useAccount, useChainId } from "wagmi"
import { useReadContract } from "wagmi"

function useAllowance(address: Address, enabled = false) {
  const { address: addressUser } = useAccount()

  const chainId = useChainId()

  return useReadContract({
    address: address,
    abi,
    functionName: "allowance",
    args: addressUser
      ? [
          addressUser,
          tradeContractAddress[chainId as keyof typeof tradeContractAddress],
        ]
      : undefined,
    query: { enabled: enabled && !!addressUser },
  })
}

export default useAllowance
