import { MarketDataAPI } from "@/lib/external-queries"
import { useQuery } from "@tanstack/react-query"
import { useChainId } from "wagmi"

export const useNativeTokenLastPrice = () => {
  const chainId = useChainId()

  const { data: lastPrice, ...rest } = useQuery({
    queryKey: ["GET_LATEST_PRICE", chainId],
    queryFn: () => MarketDataAPI.getNativeTokenLastPrice(chainId),
    refetchInterval: 10000,
    enabled: !!chainId,
  })

  return { lastPrice, ...rest }
}
