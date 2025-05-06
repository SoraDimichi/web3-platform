import type { Address } from "viem"
import { memo } from "react"
import type { Token, Tokens } from "@/types/token"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

export type TokenListProps = {
  active: Token
  tokens: Tokens
  activate: (a: Token) => void
}

const TokensDefault = memo(({ activate, active, tokens }: TokenListProps) =>
  [...tokens.entries()].map(([address, data]) => (
    <DropdownMenuItem
      disabled={address === active.address}
      key={address}
      onClick={() => activate({ address: address as Address, ...data })}
    >
      <Avatar className="size-6">
        <AvatarImage src={data.image} className="bg-black" />
      </Avatar>
      {data.symbol}
    </DropdownMenuItem>
  )),
)

export default TokensDefault
