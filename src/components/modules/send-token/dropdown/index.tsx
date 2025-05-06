import type { Address } from "viem"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import TokensDefault from "./tokens-default"
import TokensLocal from "./tokens-local"
import type { Tokens, Token } from "@/types/token"
import Trigger from "./trigger"

export type DropdownProps = {
  active: Token
  activate: (token: Token) => void
  remove: (address: Address) => void
  tokens: Tokens
  basic: Tokens
}

function Dropdown(p: DropdownProps & { className?: string }) {
  return (
    <DropdownMenu>
      <Trigger active={p.active} className={p.className} />
      <DropdownMenuContent>
        <DropdownMenuLabel>Custom tokens</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <TokensLocal {...p} />
        <DropdownMenuLabel>Default Tokens</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <TokensDefault
          tokens={p.basic}
          active={p.active}
          activate={p.activate}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Dropdown
