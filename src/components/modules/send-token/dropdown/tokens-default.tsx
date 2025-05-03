import type { Address } from "viem"
import { TOKENS_MAP } from "@/constants/tokens"
import { Button } from "@/components/ui/button"
import { memo } from "react"
import type { DropdownP } from "."

type TokensDefaultP = Pick<DropdownP, "activate" | "active">
const TokensDefault = memo(({ activate, active }: TokensDefaultP) =>
  [...TOKENS_MAP.entries()].map(([address, data]) => (
    <div key={address}>
      <Button
        disabled={address === active.address}
        variant={address === active.address ? "secondary" : "default"}
        onClick={() => activate({ address: address as Address, ...data })}
      >
        {data.symbol}
      </Button>
    </div>
  )),
)

export default TokensDefault
