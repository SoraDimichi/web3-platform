import DialogAddToken from "./dialog-add-token"
import Dropdown from "./dropdown"
import { Input } from "@/components/ui/input.tsx"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"

import { useTokenManagement } from "@/hooks/use-token-management"
import { cn } from "@/lib/utils"
import type { Token } from "@/types/token.ts"
import { useState } from "react"
import { formatUnits, parseUnits, type Address } from "viem"
import Balance from "./balance"

export interface TokenInputProps {
  setAmount: (value: bigint) => void
  setToken: (token: Address) => void
  disabled: boolean
  noBalance?: boolean
  amount: bigint
  token?: Address
}

function TokenInput(props: TokenInputProps) {
  const {
    setAmount,
    setToken,
    disabled,
    amount = 0n,
    token: initialToken = DEFAULT_TOKEN_ADDRESS,
    noBalance,
  } = props

  const {
    localTokens,
    activeToken,
    basicTokens,
    allTokens,
    addToken,
    removeToken,
    setActiveToken,
  } = useTokenManagement(initialToken)

  const [input, setInput] = useState<string>(
    formatUnits(amount, activeToken.decimals),
  )

  const activate = (token: Token) => {
    setActiveToken(token)
    setToken(token.address)
  }

  const setGroupedAmount = (amount: string) => {
    setInput(amount)
    setAmount(parseUnits(input, activeToken.decimals))
  }

  return (
    <div
      className={cn(
        disabled && "pointer-events-none",
        "grid w-full grid-flow-col grid-cols-[1fr_0.1fr] grid-rows-2 gap-x-2 gap-y-4 rounded-xl bg-[#515151] px-6 py-4",
      )}
    >
      <Input
        placeholder="0"
        value={input}
        type="number"
        onChange={(event) => setGroupedAmount(event.target.value)}
        className="rounded-lg bg-[#3A3A3A] px-4 py-3 text-white text-xl"
      />
      {!noBalance ? (
        <Balance setAmount={setGroupedAmount} activeToken={activeToken} />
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
