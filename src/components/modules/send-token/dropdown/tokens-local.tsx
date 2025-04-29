import type { Address } from "viem"
import { Button } from "@/components/ui/button"
import type { DropdownP } from "."

function TokensLocal({ active, activate, remove, tokens: local }: DropdownP) {
  return Object.entries(local).map(([address, data]) => (
    <div key={address}>
      <Button
        variant={address === active.address ? "secondary" : "default"}
        onClick={() => activate({ address: address as Address, ...data })}
      >
        {data.symbol}
      </Button>
      <Button onClick={() => remove(address as Address)}>x</Button>
    </div>
  ))
}

export default TokensLocal
