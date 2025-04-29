import type { Address } from "viem"
import TokensDefault from "./tokens-default"
import TokensLocal from "./tokens-local"
import type { Tokens, Token } from "@/types/token"

export type DropdownP = {
  active: Token
  activate: (t: Token) => void
  remove: (a: Address) => void
  tokens: Tokens
}

function Dropdown(p: DropdownP) {
  return (
    <div>
      <TokensLocal {...p} />
      <TokensDefault active={p.active} activate={p.activate} />
    </div>
  )
}

export default Dropdown
