import { nftContractConfig } from "@/generated/wagmi.gen"
import { useReadContracts } from "wagmi"

const contract = {
  abi: nftContractConfig.abi,
  address: nftContractConfig.address[421614],
}

export const useMaxMint = () => {
  const { data, ...rest } = useReadContracts({
    contracts: [
      {
        ...contract,
        functionName: "MAX_AIRDROP_MINT",
      },
      {
        ...contract,
        functionName: "MAX_WHITELIST_MINT",
      },
      {
        ...contract,
        functionName: "MAX_PUBLIC_MINT",
      },
    ],
  })

  return {
    maxMint: {
      airDrop: data?.[0].result ?? 0n,
      whiteList: data?.[1].result ?? 0n,
      public: data?.[2].result ?? 0n,
    },
    ...rest,
  }
}
