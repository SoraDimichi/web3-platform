import { TOKENS } from "@/constants/tokens"
import type { Token } from "@/types/token"
import { PlusIcon } from "lucide-react"
import type { Address } from "viem"
import { useWatchAsset } from "wagmi"
import { Button } from "../ui"

const tokensToShow = [
  "WBTC",
  "OP",
  "PEPE",
  "TRX",
  "USDC",
  "ARB",
  "DAI",
  "DOGE",
  "LINK",
  "USDT",
]

export function SupportedTokens() {
  const { watchAsset } = useWatchAsset()

  const sortedTokens = Object.entries(TOKENS)
    .filter(([_, meta]) => tokensToShow.includes(meta.symbol))
    .sort(([_addressA, metaA], [_addressB, metaB]) =>
      metaA.symbol > metaB.symbol ? 1 : -1,
    )

  return (
    <>
      <h3 className="justify-start text-center font-semibold text-3xl text-white">
        Supported ERC-20 tokens
      </h3>

      <div className="mt-12 grid max-w-[1200px] grid-cols-2">
        <div className="flex flex-col justify-between gap-6">
          <div className="grid h-fit grid-cols-2 items-center gap-6">
            {sortedTokens.map(([address, meta]) => (
              <SupportedTokenButton
                key={address}
                info={{ ...meta, address: address as Address }}
                onClick={() => {
                  watchAsset({
                    type: "ERC20",
                    options: {
                      address: address,
                      ...meta,
                    },
                  })
                }}
              />
            ))}
          </div>

          <div>Or any other ERC-20 token of yours</div>
        </div>

        <img
          src="/supported-tokens.png"
          alt="supported tokens"
          className="rounded-lg"
        />
      </div>
    </>
  )
}

type SupportedTokenButtonProps = {
  info: Token
  onClick: (address: Address) => void
}
function SupportedTokenButton({ info, onClick }: SupportedTokenButtonProps) {
  const { address, image, symbol } = info
  return (
    <div key={address} className="flex w-40 items-center justify-between">
      <span className="inline-flex items-center gap-x-2">
        <img
          src={image}
          alt={image}
          width={32}
          height={32}
          className="rounded-full"
        />
        {symbol}
      </span>
      <Button
        variant="default"
        className="group size-8 rounded bg-primary text-foreground hover:bg-primary/80"
        onClick={() => {
          onClick(info.address)
        }}
      >
        <PlusIcon className="size-6 group-hover:scale-105" />
      </Button>
    </div>
  )
}
