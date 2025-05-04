import type { Address } from "viem"
import { Button } from "@/components/ui/button"
import type { DropdownP } from "."
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

function TokensLocal({ active, activate, remove, tokens: local }: DropdownP) {
  return [...local.entries()].map(([address, data]) => (
    <div key={address} className="flex justify-between">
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
      <Button onClick={() => remove(address as Address)} variant="ghost">
        x
      </Button>
    </div>
  ))
}

export default TokensLocal
