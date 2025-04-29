import type { Address } from "viem"
import { TOKENS } from "../consts"
import { Button } from "@/components/ui/button"
import { memo } from "react"
import type { DropdownP } from "."

type TokensDefaultP = Pick<DropdownP, "activate" | "active">

const TokensDefault = memo(({ activate, active }: TokensDefaultP) =>
  Object.entries(TOKENS).map(([address, data]) => (
    <div key={address}>
      <Button
        disabled={address === active.address}
        variant={address === active.address ? "secondary" : "default"}
        className={active.address === address ? "bg-red" : ""}
        onClick={() => activate({ address: address as Address, ...data })}
      >
        {data.symbol}
      </Button>
    </div>
  )),
)

export default TokensDefault
