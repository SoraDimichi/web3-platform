import { Button } from "@/components/ui/button"
import { TOKENS } from "@/constants/tokens"
import { memo } from "react"
import type { DropdownP } from "."

type TokensDefaultP = Pick<DropdownP, "activate" | "active">
const TokensDefault = memo(({ activate, active }: TokensDefaultP) =>
  TOKENS.map(([address, meta]) => (
    <div key={address}>
      <Button
        disabled={address === active.address}
        variant={address === active.address ? "secondary" : "default"}
        onClick={() => activate({ ...meta, address })}
      >
        {meta.symbol}
      </Button>
    </div>
  )),
)

export default TokensDefault
