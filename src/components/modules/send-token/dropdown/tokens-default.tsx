import type { Address } from "viem"
import { TOKENS_MAP } from "@/constants/tokens"
import { memo } from "react"
import type { DropdownP } from "."
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

type TokensDefaultP = Pick<DropdownP, "activate" | "active">
const TokensDefault = memo(({ activate, active }: TokensDefaultP) =>
  [...TOKENS_MAP.entries()].map(([address, data]) => (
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
