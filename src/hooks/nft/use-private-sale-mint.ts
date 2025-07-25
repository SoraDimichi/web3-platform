import {
  useWriteNftContractWhitelistMint,
  useReadNftContractCat,
} from "@/generated/wagmi.gen"
import { useCallback } from "react"
import { arbitrumSepolia } from "viem/chains"
import { useAccount } from "wagmi"
import { useSaleMint } from "./use-sale-mint"
import { usePrice } from "./use-price"
import type { Address } from "viem"

const distribution = "whiteListSale" as const

export const usePrivateSaleMint = (proof: Address[]) => {
  const { address } = useAccount()
  const { writeContractAsync: mint, isPending } = useWriteNftContractWhitelistMint()
  const { data: price } = usePrice(distribution)
  const { data: catMessage } = useReadNftContractCat()

  const mintHandler = useCallback(
    async (quantity: bigint) => {
      if (!price) throw new Error("Cannot get private sale price")
      if (!catMessage) throw new Error("CAT message not loaded")

      return await mint({
        args: [proof, quantity],
        value: price * quantity,
        account: address,
        chainId: arbitrumSepolia.id,
      })
    },
    [mint, address, price, proof, catMessage],
  )

  const saleMintResult = useSaleMint({
    distribution,
    mintHandler,
    isPending,
  })

  return saleMintResult
}
