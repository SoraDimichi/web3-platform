import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens.ts"
import { useState } from "react"
import { type Address, parseUnits } from "viem"
import { erc20Abi } from "viem"
import { usePublicClient, useWalletClient } from "wagmi"

export function useSendToken({
  to,
  amount,
  token,
}: {
  to: Address
  amount: string
  token: {
    address?: Address
    decimals: number
  }
}) {
  const { data: walletClient } = useWalletClient()
  const publicClient = usePublicClient()

  const [error, setError] = useState<string | null>(null)

  const send = async () => {
    setError(null)
    try {
      const hash =
        token.address !== DEFAULT_TOKEN_ADDRESS && token.address
          ? await walletClient?.writeContract({
              address: token.address,
              abi: erc20Abi,
              functionName: "transfer",
              args: [to, parseUnits(amount, token.decimals)],
            })
          : await walletClient?.sendTransaction({
              to,
              value: parseUnits(amount, token.decimals),
            })

      if (!hash) throw new Error("No tx hash")

      const receipt = await publicClient?.waitForTransactionReceipt({ hash })
      if (receipt?.status !== "success") throw new Error("Tx failed")

      return true
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error")
      return false
    }
  }

  return { send, error }
}
