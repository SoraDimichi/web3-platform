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
import { z } from "zod"

export interface TokenInputProps {
  setAmount: (value: bigint) => void
  setToken: (token: Address) => void
  setGlobalError?: (error: string) => void
  disabled: boolean
  noBalance?: boolean
  amount: bigint
  token?: Address
}

const positiveNumberSchema = z.string().refine(
  (val) => {
    const number = Number(val)
    return !Number.isNaN(number) && number > 0
  },
  {
    message: "Value must be a positive float",
  },
)

function TokenInput(props: TokenInputProps) {
  const {
    setAmount,
    setToken,
    setGlobalError,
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
  const [error, setLocalError] = useState<string>("")

  const setError = (error: string) => {
    setLocalError(error)
    setGlobalError?.(error)
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setInput(value)

    const result = positiveNumberSchema.safeParse(value)
    if (!result.success) return setError(result.error.errors[0].message)

    setAmount(parseUnits(value, activeToken.decimals))
    return setError("")
  }

  const activate = (token: Token) => {
    setActiveToken(token)
    setToken(token.address)
  }

  const setAmounts = (value: string) => {
    setAmount(parseUnits(value, activeToken.decimals))
    setInput(value)
  }

  return (
    <div
      className={cn(
        disabled && "pointer-events-none",
        "grid w-full grid-flow-col grid-cols-[1fr_0.1fr] grid-rows-2 gap-x-2 gap-y-4 rounded-xl bg-[#515151] px-6 py-4",
      )}
    >
      <div className="relative">
        <Input
          placeholder="0"
          value={input}
          type="text"
          onChange={handleChange}
          className="rounded-lg bg-[#3A3A3A] text-white text-xl"
        />
        {error && (
          <p className="absolute bottom-[-18px] left-0 mt-1 text-red-500 text-xs">
            {error}
          </p>
        )}
      </div>
      {!noBalance ? (
        <Balance setAmount={setAmounts} activeToken={activeToken} />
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
