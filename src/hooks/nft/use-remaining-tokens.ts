import { nftContractConfig } from "@/generated/wagmi.gen"
import { useAccount, useReadContracts } from "wagmi"

const contract = {
  abi: nftContractConfig.abi,
  address: nftContractConfig.address[421614],
}

export const useRemainingTokens = () => {
  const { address } = useAccount()

  const { data, ...rest } = useReadContracts({
    contracts: [
      {
        ...contract,
        functionName: "allowedToClaimDropAmount",
        args: address ? [address] : undefined,
      },
      {
        ...contract,
        functionName: "allowedToWhiteListMintAmount",
        args: address ? [address] : undefined,
      },
      {
        ...contract,
        functionName: "allowedToPublicMintAmount",
        args: address ? [address] : undefined,
      },
    ],
  })

  return {
    remaining: {
      airDrop: data?.[0].result ?? 0n,
      whiteList: data?.[1].result ?? 0n,
      public: data?.[2].result ?? 0n,
    },
    ...rest,
  }
}
