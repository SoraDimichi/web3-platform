import DialogAddToken from "@/components/modules/send-token/dialog-add-token"
import Dropdown from "@/components/modules/send-token/dropdown"
import { Button } from "@/components/ui"
import { Input } from "@/components/ui/input.tsx"
import { DEFAULT_TOKEN, TOKENS_MAP } from "@/constants/tokens.ts"
import useLocalTokens from "@/hooks/use-local-tokens.tsx"
import type { Token, Tokens } from "@/types/token.ts"
import type { Address } from "viem"

export type TokenInputProps = {
  amount: string
  setAmount: (value: string) => void
  active: Token
  activate: (token: Token) => void
  chainId: number
  balance?: {
    decimals: number
    formatted: string
    symbol: string
    value: bigint
  }
}

function TokenInput(props: TokenInputProps) {
  const { amount, setAmount, active, activate, balance, chainId } = props

  const [local, add, del] = useLocalTokens()

  const remove = (address: Address) => {
    if (active.address === address) activate(DEFAULT_TOKEN)
    del(address)
  }

  const basic = TOKENS_MAP[chainId]

  const all: Tokens = new Map([...basic.entries(), ...local.entries()])

  return (
    <div className="grid w-[640px] grid-flow-col grid-cols-[1fr_200px] grid-rows-2 gap-x-2 gap-y-4 rounded-xl bg-[#515151] px-6 py-4">
      <Input
        placeholder="0"
        value={amount}
        type="number"
        onChange={(e) => setAmount(e.target.value)}
        className="rounded-lg bg-[#3A3A3A] px-4 py-3 text-white text-xl"
      />
      <div className="flex flex-row items-center gap-[8px]">
        <p className="text-white">Balance: {balance?.formatted}</p>
        <Button size="sm" onClick={() => setAmount(balance?.formatted || "")}>
          Max
        </Button>
      </div>
      <Dropdown
        className="w-full self-center"
        tokens={local}
        active={active}
        activate={activate}
        remove={remove}
        basic={basic}
      />
      <DialogAddToken tokens={all} add={add} activate={activate} />
    </div>
  )
}

export default TokenInput
