import useLocalTokens from "./useLocalTokens"
import type { Token } from "@/types/Token"
import { useState } from "react"
import type { Address } from "viem"
import { TOKENS } from "./consts"
import { Button } from "@/components/ui/button"
import { DialogAddToken } from "./dialog-add-token"

// TODO: Ethereum should be the default currency
const [ADDRESS, DATA] = Object.entries(TOKENS)[0]
const DEFAULT = { address: ADDRESS as Address, ...DATA }

function SendTokkenView() {
  const [local, add, remove] = useLocalTokens()
  const [active, activate] = useState<Token>(DEFAULT)

  const all = { ...TOKENS, ...local }
  const deleteToken = (address: Address) => () => {
    if (active.address === address) {
      activate(DEFAULT)
    }
    remove(address)
  }

  return (
    <div>
      <DialogAddToken tokens={all} add={add} activate={activate} />
      {Object.entries(local).map(([address, data]) => (
        <div key={address}>
          <Button
            variant={address === active.address ? "secondary" : "default"}
            onClick={() => activate({ address: address as Address, ...data })}
          >
            {data.symbol}
          </Button>
          <Button onClick={deleteToken(address as Address)}>x</Button>
        </div>
      ))}
      {Object
        // TODO: you can prevent rerender here, because default tokens are static
        .entries(TOKENS)
        .map(([address, data]) => (
          <div key={address}>
            <Button
              variant={address === active.address ? "secondary" : "default"}
              className={active.address === address ? "bg-red" : ""}
              onClick={() => activate({ address: address as Address, ...data })}
            >
              {data.symbol}
            </Button>
          </div>
        ))}
    </div>
  )
}

export default SendTokkenView
