import useLocalTokens from "@/hooks/use-local-tokens"
import type { Token, Tokens } from "@/types/token"
import { useState } from "react"
import type { Address } from "viem"
import { DEFAULT_TOKEN, TOKENS_MAP } from "@/constants/tokens"
import DialogAddToken from "./dialog-add-token"
import Dropdown from "./dropdown"
import { Input } from "@/components/ui/input"

// TODO: Ethereum should be a default currency

function SendTokken() {
  const [local, add, del] = useLocalTokens()
  const [active, activate] = useState<Token>(DEFAULT_TOKEN)

  const remove = (address: Address) => {
    if (active.address === address) activate(DEFAULT_TOKEN)
    del(address)
  }

  const all: Tokens = new Map([...TOKENS_MAP, ...local])

  return (
    <div className="grid max-w-[640px] grid-flow-col grid-cols-[1fr_200px] grid-rows-2 grid-rows-[min-content_min-content] gap-x-2 gap-y-4 rounded-xl bg-[#515151] px-6 py-4">
      <Input />
      <p className="h-5 w-40 bg-white text-black">balance</p>
      <Dropdown
        className="w-full self-center"
        tokens={local}
        active={active}
        activate={activate}
        remove={remove}
      />
      <DialogAddToken tokens={all} add={add} activate={activate} />
    </div>
  )
}

export default SendTokken
