import { Button } from "@/components/ui/button"
import type { DropdownP } from "."

function TokensLocal({ active, activate, remove, tokens: local }: DropdownP) {
  return local.map(([address, data]) => (
    <div key={address}>
      <Button
        variant={address === active.address ? "secondary" : "default"}
        onClick={() => activate({ address: address, ...data })}
      >
        {data.symbol}
      </Button>
      <Button onClick={() => remove(address)}>x</Button>
    </div>
  ))
}

export default TokensLocal
