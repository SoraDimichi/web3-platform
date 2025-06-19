import { NFT_SIDEBAR_LINKS, type Stage } from "@/constants/links-config"
import { nftContract, nftContractAbi } from "@/constants/nft-contract"
import { useReadContracts } from "wagmi"

type StageKeys = Stage["functionName"]
type StageState = Record<StageKeys, number>

export const useSalesStage = () => {
  const salesStageFns = NFT_SIDEBAR_LINKS.map((el) => el.functionName)

  const { data, isLoading, isError, refetch } = useReadContracts({
    contracts: salesStageFns.map((fn) => ({
      address: nftContract,
      abi: nftContractAbi,
      functionName: fn,
    })),
    query: {
      select: (d) => d.map((v) => Number(v.result) || 0),
    },
  })

  const stages = salesStageFns.reduce<StageState>((acc, key, i) => {
    acc[key] = data?.[i] || 0
    return acc
  }, {} as StageState)

  return {
    ...stages,
    isLoading,
    isError,
    refetch,
  }
}
