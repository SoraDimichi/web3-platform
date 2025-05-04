import useLocalTokens from "@/hooks/use-local-tokens"
import type { Token, Tokens } from "@/types/token"
import { useState } from "react"
import type { Address } from "viem"
import { DEFAULT_TOKEN, TOKENS_MAP } from "@/constants/tokens"
import DialogAddToken from "./dialog-add-token"
import Dropdown from "./dropdown"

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
    <div className="flex flex-col w-32">
      <Dropdown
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
