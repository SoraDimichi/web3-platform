import DialogAddToken from "./dialog-add-token"
import Dropdown from "./dropdown"
import { Button, Spinner } from "@/components/ui"
import { Input } from "@/components/ui/input.tsx"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"

import { useTokenManagement } from "@/hooks/use-token-management"
import { cn } from "@/lib/utils"
import type { Token } from "@/types/token.ts"
import { type ChangeEvent, useState } from "react"
import { formatUnits, parseUnits, type Address } from "viem"
import { useAccount, useBalance, useChainId } from "wagmi"

export interface TokenInputProps {
  setAmount: (value: bigint) => void
  setToken: (token: Address) => void
  disabled: boolean
  noBalance?: boolean
  amount?: bigint
  token?: Address
}

function TokenInput(props: TokenInputProps) {
  const {
    setAmount,
    setToken,
    disabled,
    amount: initialAmount = 0n,
    token: initialToken = DEFAULT_TOKEN_ADDRESS,
    noBalance,
  } = props
  const [amount, setLocalAmount] = useState<bigint>(initialAmount)
  const chainId = useChainId()

  const {
    localTokens,
    activeToken,
    basicTokens,
    allTokens,
    addToken,
    removeToken,
    setActiveToken,
  } = useTokenManagement(initialToken)

  const activate = (token: Token) => {
    setActiveToken(token)
    setToken(token.address)
  }

  const setGroupedAmount = (amount: bigint) => {
    setLocalAmount(amount)
    setAmount(amount)
  }

  const setGroupedAmountAdapted = (e: ChangeEvent<HTMLInputElement>) => {
    const str = e.target.value
    const amount = parseUnits(str || "0", activeToken.decimals)
    setGroupedAmount(amount)
  }

  const { address } = useAccount()
  const { data, isLoading } = useBalance({
    address,
    ...(activeToken.address !== DEFAULT_TOKEN_ADDRESS
      ? { token: activeToken.address }
      : {}),
    chainId,
  })

  return (
    <div
      className={cn(
        disabled && "pointer-events-none",
        "grid w-full grid-flow-col grid-cols-[1fr_0.1fr] grid-rows-2 gap-x-2 gap-y-4 rounded-xl bg-[#515151] px-6 py-4",
      )}
    >
      <Input
        placeholder="0"
        value={formatUnits(amount, activeToken.decimals)}
        type="number"
        onChange={setGroupedAmountAdapted}
        className="rounded-lg bg-[#3A3A3A] px-4 py-3 text-white text-xl"
      />
      {!noBalance ? (
        <div className="flex flex-row items-center gap-[8px]">
          <div className="flex items-center text-white text-xs">
            Balance:
            {isLoading ? (
              <Spinner size="small" />
            ) : (
              ` ${formatUnits(data?.value || 0n, data?.decimals || 18)}`
            )}
          </div>
          <Button size="sm" onClick={() => setGroupedAmount(data?.value || 0n)}>
            Max
          </Button>
        </div>
      ) : (
        <div />
      )}
      <Dropdown
        className="w-full self-center"
        tokens={localTokens}
        active={activeToken}
        activate={activate}
        remove={removeToken}
        basic={basicTokens}
      />
      <DialogAddToken tokens={allTokens} add={addToken} activate={activate} />
    </div>
  )
}

export default TokenInput
