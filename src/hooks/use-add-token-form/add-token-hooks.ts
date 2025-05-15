import { MAIN_NET_ID } from "@/constants/tokens"
import { type Address, erc20Abi as abi } from "viem"
import { useAccount, useChainId, useReadContract } from "wagmi"
import { DEFAULT_IMAGE_PATH, DEFAULT_STATE } from "./constants"
import { useQuery } from "wagmi/query"

export function useName(address: Address, enabled = false) {
  return useReadContract({
    abi,
    address,
    functionName: "name",
    query: {
      enabled,
      staleTime: Number.POSITIVE_INFINITY,
    },
  })
}

export function useDecimals(address: Address, enabled = false) {
  return useReadContract({
    abi,
    address,
    functionName: "decimals",
    query: {
      enabled,
      staleTime: Number.POSITIVE_INFINITY,
    },
  })
}

export function useBalanceOf(address: Address, enabled = false) {
  const { address: addressUser } = useAccount()

  if (!addressUser) {
    return {
      error: Error("No addressUser provided"),
      isError: true,
      isSuccess: false,
      isLoading: false,
      data: DEFAULT_STATE.balanceOf,
    }
  }

  return useReadContract({
    address: address,
    abi,
    functionName: "balanceOf",
    args: [addressUser],
    query: {
      enabled,
      staleTime: 10000,
    },
  })
}

export function useSymbol(address: Address, enabled = false) {
  return useReadContract({
    address: address,
    abi,
    functionName: "symbol",
    query: {
      enabled,
      staleTime: Number.POSITIVE_INFINITY,
    },
  })
}

const getCoingeckoImage = (address: Address): Promise<string> =>
  fetch(
    `https://api.coingecko.com/api/v3/coins/ethereum/contract/${address}`,
  ).then((res) =>
    res.ok ? res.json().then(({ image }) => image.large) : DEFAULT_IMAGE_PATH,
  )

export function useGetCoingeckoImage(address: Address, enabled = false) {
  const chainId = useChainId()

  if (chainId !== MAIN_NET_ID) {
    return {
      data: DEFAULT_IMAGE_PATH,
      isSuccess: true,
      isLoading: false,
      isError: false,
      error: null,
    }
  }

  return useQuery<string, Error, string, string[]>({
    queryFn: () => getCoingeckoImage(address),
    queryKey: ["getImage", address],
    staleTime: Number.POSITIVE_INFINITY,
    enabled,
  })
}
