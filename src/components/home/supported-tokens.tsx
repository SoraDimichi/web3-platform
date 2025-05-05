import { TOKENS_MAP } from "@/constants/tokens"
import type { Token } from "@/types/token"
import { PlusIcon } from "lucide-react"
import type { ComponentPropsWithoutRef } from "react"
import { toast } from "sonner"
import { useAccount, useWatchAsset } from "wagmi"
import { Button, Spinner } from "../ui"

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
  const { address } = useAccount()

  const { watchAsset, isPending, variables } = useWatchAsset({
    mutation: {
      onSuccess: () => {
        toast.success("The token was successfully added")
      },
      onError: ({ message }) => {
        if (!address) {
          toast.warning("Couldn't add the token", {
            description: "Please, connect your wallet",
          })
        } else if (!message.includes("rejected")) {
          toast.error("Couldn't add the token", {
            description: "Please, try again later",
          })
        }
      },
    },
  })

  const handleWatchAsset = (token: Token) => {
    watchAsset({
      type: "ERC20",
      options: token,
    })
  }

  const sortedTokens = [...TOKENS_MAP]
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
                meta={meta}
                isLoading={isPending && variables.options.address === address}
                disabled={isPending}
                onClick={() => {
                  handleWatchAsset({ ...meta, address })
                }}
              />
            ))}
          </div>

          <p>Or any other ERC-20 token of yours</p>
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

type SupportedTokenButtonProps = ComponentPropsWithoutRef<"button"> & {
  meta: Omit<Token, "address">
  isLoading?: boolean
}

function SupportedTokenButton({
  meta,
  isLoading,
  ...rest
}: SupportedTokenButtonProps) {
  const { image, symbol } = meta

  return (
    <Button
      variant="ghost"
      className="flex w-40 items-center justify-center p-0 font-heading font-normal text-base opacity-100"
      {...rest}
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <span className="inline-flex w-full items-center gap-x-2">
            <img
              src={image}
              alt={image}
              width={32}
              height={32}
              className="rounded-full"
            />
            {symbol}
          </span>

          <span className="group flex size-8 shrink-0 flex-col items-center justify-center rounded bg-primary text-foreground hover:bg-primary/80">
            <PlusIcon className="size-6 group-hover:scale-105" />
          </span>
        </>
      )}
    </Button>
  )
}
