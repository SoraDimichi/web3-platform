import { Button, Spinner } from "@/components/ui"
import type { Token } from "@/types/token"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"
import { formatUnits } from "viem"
import { useAccount, useBalance, useChainId } from "wagmi"

type BalanceProps = {
  activeToken: Token
  setAmount: (value: string) => void
}
function Balance({ activeToken, setAmount }: BalanceProps) {
  const { address } = useAccount()
  const chainId = useChainId()
  const { data, isLoading } = useBalance({
    address,
    ...(activeToken.address !== DEFAULT_TOKEN_ADDRESS
      ? { token: activeToken.address }
      : {}),
    chainId,
  })

  if (isLoading) return <Spinner size="small" />

  const balance = formatUnits(data?.value || 0n, data?.decimals || 18)

  return (
    <div className="flex flex-row items-center gap-[8px]">
      <div className="flex items-center text-white text-xs">
        {`Balance: ${balance}`}
      </div>
      <Button size="sm" type="button" onClick={() => setAmount(balance || "0")}>
        Max
      </Button>
    </div>
  )
}

export default Balance
