import config from "@/lib/wagmi-config"
import { readContracts } from "@wagmi/core"
import { type Address, erc20Abi } from "viem"

type CoingeckoImage = { image: { small: string; large: string; thumb: string } }

const getCoingeckoImage = async (a: string): Promise<CoingeckoImage> => {
  return fetch(`https://api.coingecko.com/api/v3/coins/ethereum/contract/${a}`)
    .then((res) => res.json())
    .catch(() => ({
      image: { small: undefined, large: undefined, thumb: undefined },
    }))
}

export const readForZeroStage = async (address: Address) => {
  const a = { address, abi: erc20Abi }
  const names = ["decimals", "name"]
  const contracts = names.map((functionName) => ({ ...a, functionName }))
  return readContracts(config, { contracts }).then((items) => {
    for (const item of items) {
      if (item.error) throw item.error
    }
    return Object.fromEntries(
      items.map((item, i) => [names[i], item.result]),
    ) as { decimals: number; name: string }
  })
}

const readContractsForFirstStage = async (
  addressToken: Address,
  addressUser: Address,
) => {
  const contracts = [
    {
      address: addressToken,
      abi: erc20Abi,
      functionName: "balanceOf",
      args: [addressUser],
    },
    { address: addressToken, abi: erc20Abi, functionName: "symbol" },
  ]
  return readContracts(config, { contracts }).then((items) => {
    for (const item of items) {
      if (item.error) throw item.error
    }
    return Object.fromEntries(
      items.map((item, i) => [contracts[i].functionName, item.result]),
    ) as { symbol: string; balanceOf: bigint }
  })
}

export const readForFirstStage = async (
  address: Address,
  addressUser: Address,
) => {
  const [coingeckoData, { balanceOf, symbol }] = await Promise.all([
    getCoingeckoImage(address),
    readContractsForFirstStage(address, addressUser),
  ])

  // Добавляем проверку на существование image и image.large
  const imageUrl = coingeckoData?.image?.large || "/bitmap.png"

  return { image: imageUrl, balanceOf, symbol }
}
