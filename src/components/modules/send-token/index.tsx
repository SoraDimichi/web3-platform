import useLocalTokens from "@/hooks/use-local-tokens"
import type { Token } from "@/types/token"
import { useState } from "react"
import type { Address } from "viem"
import { DEFAULT_TOKEN, TOKENS } from "@/constants/tokens"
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

  const all = { ...TOKENS, ...local }
  return (
    <div>
      <DialogAddToken tokens={all} add={add} activate={activate} />
      <Dropdown
        tokens={local}
        active={active}
        activate={activate}
        remove={remove}
      />
    </div>
  )
}

export default SendTokken
