import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import useTokenStore from "@/hooks/use-token-store"
import { formatRate } from "@/lib/token"
import type { Address } from "viem"

type RateProps = {
  amountTo: bigint
  amountFrom: bigint
  tokenFrom: Address
  tokenTo: Address
}
function Rate({ amountTo, tokenFrom, amountFrom, tokenTo }: RateProps) {
  const { allTokens } = useTokenStore()
  const { decimals: decimalsFrom } = allTokens.get(tokenFrom) ?? {
    decimals: 18,
  }
  const { decimals: decimalsTo } = allTokens.get(tokenTo) ?? {
    decimals: 18,
  }

  const rate = formatRate(amountFrom, amountTo, decimalsFrom, decimalsTo)

  return (
    <div className="col-span-1 mb-6 flex w-50 flex-col gap-2">
      <Label htmlFor="rate" className="text-right">
        Rate
      </Label>
      <Input
        readOnly
        id="rate"
        type="number"
        value={rate}
        className="col-span-3 uppercase opacity-50 focus:ring-0"
      />
    </div>
  )
}

export default Rate
