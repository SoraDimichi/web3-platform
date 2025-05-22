import useDecimalsERC20 from "@/hooks/use-decimals-erc-20"
import useSymbolERC20 from "@/hooks/use-symbol-erc-20"
import type { Address } from "viem"

interface TokenRowProps {
  label: string
  amount: bigint
  tokenAddress: Address
}

export function TokenRow({ label, amount, tokenAddress }: TokenRowProps) {
  const { data: tokenSymbol } = useSymbolERC20(tokenAddress, true)
  const { data: tokenDecimals } = useDecimalsERC20(tokenAddress, true)

  const formattedAmount = tokenDecimals
    ? Number(amount) / 10 ** Number(tokenDecimals)
    : Number(amount) / 1e18 // fallback на 18 decimals

  return (
    <div className="flex items-center justify-between">
      <span>{label}:</span>
      <span className="flex gap-1 font-semibold">
        {formattedAmount}
        <span className="text-primary">{tokenSymbol || `ETH`}</span>
      </span>
    </div>
  )
}

