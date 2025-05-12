import config from "@/lib/wagmi-config"
import { type QueryClient, useQueryClient } from "@tanstack/react-query"
import { readContract } from "@wagmi/core"
import { type Address, erc20Abi } from "viem"
import { useChainId } from "wagmi"
import { MAIN_NET_ID } from "@/constants/tokens"

const getBalanceOf = (
  client: QueryClient,
  chainId: number,
  addressToken: Address,
  addressUser: Address,
) =>
  client.fetchQuery({
    queryFn: () =>
      readContract(
        { ...config, chainId },
        {
          address: addressToken,
          abi: erc20Abi,
          functionName: "balanceOf",
          args: [addressUser],
        },
      ),
    queryKey: ["getBalanceOf", addressToken, addressUser, chainId],
    staleTime: 10000,
  })

const getSymbol = (
  client: QueryClient,
  chainId: number,
  addressToken: Address,
) =>
  client.fetchQuery({
    queryFn: () =>
      readContract(
        { ...config, chainId },
        {
          address: addressToken,
          abi: erc20Abi,
          functionName: "symbol",
        },
      ),
    queryKey: ["getSymbol", addressToken, chainId],
    staleTime: Number.POSITIVE_INFINITY,
  })

export const DEFAULT_IMAGE_PATH = "/bitmap.png"
const DEFAULT_IMAGE = {
  image: {
    small: DEFAULT_IMAGE_PATH,
    large: DEFAULT_IMAGE_PATH,
    thumb: DEFAULT_IMAGE_PATH,
  },
}

export type CoingeckoImage = {
  image: { small: string; large: string; thumb: string }
}

const getCoingeckoImage = (address: Address): Promise<CoingeckoImage> =>
  fetch(
    `https://api.coingecko.com/api/v3/coins/ethereum/contract/${address}`,
  ).then((res) => (res.ok ? res.json() : DEFAULT_IMAGE))

export const useGetCoingeckoImageQuery = () => {
  const chainId = useChainId()

  if (chainId !== MAIN_NET_ID) {
    return () => Promise.resolve(DEFAULT_IMAGE)
  }

  return async (client: QueryClient, addressToken: Address) =>
    client.fetchQuery({
      queryFn: () => getCoingeckoImage(addressToken),
      queryKey: ["getImage", addressToken],
      staleTime: Number.POSITIVE_INFINITY,
    })
}

const useReadForSecondStage = () => {
  const getImage = useGetCoingeckoImageQuery()
  const client = useQueryClient()
  const chainId = useChainId()

  return async (addressToken: Address, addressUser: Address) => {
    const [balanceOf, symbol, { image }] = await Promise.all([
      getBalanceOf(client, chainId, addressToken, addressUser),
      getSymbol(client, chainId, addressToken),
      getImage(client, addressToken),
    ])
    return { image: image.large, balanceOf, symbol }
  }
}

export default useReadForSecondStage
