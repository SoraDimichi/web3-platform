import { MAIN_NET_ID } from "@/constants/tokens"
import { type Address, erc20Abi } from "viem"
import { useAccount, useChainId, useReadContract } from "wagmi"
import { DEFAULT_IMAGE_PATH, DEFAULT_STATE } from "./constants"
import { useQuery } from "wagmi/query"

function useBalanceOf(address: Address, enabled = false) {
  const { address: addressUser } = useAccount()

  if (!addressUser) {
    return {
      error: Error("No addressUser provided"),
      isError: true,
      isSuccess: false,
      data: DEFAULT_STATE.balanceOf,
    }
  }

  return useReadContract({
    address: address,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [addressUser],
    query: { enabled, staleTime: 10000, initialData: DEFAULT_STATE.balanceOf },
  })
}

function useSymbol(address: Address, enabled = false) {
  return useReadContract({
    address: address,
    abi: erc20Abi,
    functionName: "symbol",
    query: {
      enabled,
      staleTime: Number.POSITIVE_INFINITY,
      initialData: DEFAULT_STATE.symbol,
    },
  })
}

const getCoingeckoImage = (address: Address): Promise<string> =>
  fetch(
    `https://api.coingecko.com/api/v3/coins/ethereum/contract/${address}`,
  ).then((res) =>
    res.ok ? res.json().then(({ image }) => image.large) : DEFAULT_IMAGE_PATH,
  )

function useGetCoingeckoImage(address: Address, enabled = false) {
  const chainId = useChainId()

  if (chainId !== MAIN_NET_ID) {
    return { data: DEFAULT_IMAGE_PATH, isSuccess: true }
  }

  return useQuery<string, Error, string, string[]>({
    queryFn: () => getCoingeckoImage(address),
    queryKey: ["getImage", address],
    staleTime: Number.POSITIVE_INFINITY,
    initialData: DEFAULT_IMAGE_PATH,
    enabled,
  })
}

function useSecondStage(address: Address, enabled = false) {
  const image = useGetCoingeckoImage(address, enabled)
  const balanceOf = useBalanceOf(address, enabled)
  const symbol = useSymbol(address, enabled)

  return {
    data: {
      image: image.data,
      balanceOf: balanceOf.data,
      symbol: symbol.data,
    },
  }
}

export default useSecondStage
