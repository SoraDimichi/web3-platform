import {
  useWriteNftContractMint,
  useReadNftContractCat,
} from "@/generated/wagmi.gen"
import { useCallback } from "react"
import { toBytes } from "viem"
import { arbitrumSepolia } from "viem/chains"
import { useAccount, useSignMessage } from "wagmi"
import { useSaleMint } from "./use-sale-mint"
import { usePrice } from "./use-price"

const distribution = "publicSale" as const

export const usePublicSaleMint = () => {
  const { address } = useAccount()
  const { signMessageAsync, isPending: signaturePending } = useSignMessage()
  const { writeContractAsync: mint, isPending } = useWriteNftContractMint()
  const { data: price } = usePrice(distribution)
  const { data: catMessage } = useReadNftContractCat()

  const mintHandler = useCallback(
    async (quantity: bigint) => {
      if (!price) throw new Error("Cannot get public price")
      if (!catMessage) throw new Error("CAT message not loaded")

      const rawMessage = toBytes(catMessage)
      const signature = await signMessageAsync({
        message: { raw: rawMessage },
      })

      return await mint({
        args: [quantity, signature],
        value: price * quantity,
        account: address,
        chainId: arbitrumSepolia.id,
      })
    },
    [mint, address, signMessageAsync, price, catMessage],
  )

  const saleMintResult = useSaleMint({
    distribution,
    mintHandler,
    isPending,
  })

  return {
    ...saleMintResult,
    signaturePending,
  }
}
