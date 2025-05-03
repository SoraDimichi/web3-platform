import type { Token, Tokens } from "@/types/token"
import type { Address } from "viem"
import TokensDefault from "./tokens-default"
import TokensLocal from "./tokens-local"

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
