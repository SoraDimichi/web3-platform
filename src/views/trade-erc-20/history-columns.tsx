import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TOKENS_MAP } from "@/constants/tokens"
import type { HistoryOffer } from "@/hooks/use-trade-history"
import type { TokenData } from "@/types/token"
import { createColumnHelper } from "@tanstack/react-table"
import type { ColumnDef } from "@tanstack/react-table"
import { CopyIcon } from "lucide-react"
import { formatUnits } from "viem"
import type { Address } from "viem"

const columnHelper = createColumnHelper<HistoryOffer>()

export function createHistoryColumns(
  chainId: number,
  currentAddress?: string,
  localTokens?: Map<Address, TokenData>,
): ColumnDef<HistoryOffer, unknown>[] {
  const tokensMap: Map<string, TokenData> = new Map(TOKENS_MAP[chainId])
  if (localTokens) {
    for (const [address, data] of localTokens.entries()) {
      tokensMap.set(address, data)
    }
  }

  return [
    columnHelper.accessor("tradeID", {
      header: "Offer ID",
      cell: ({ getValue }) => (
        <div className="font-medium">{getValue().toString()}</div>
      ),
    }),

    columnHelper.accessor("tokenFrom", {
      header: "From Asset 1",
      cell: ({ getValue }) => {
        const token = tokensMap?.get(getValue())

        return (
          <div className="flex items-center gap-2">
            {token?.image && (
              <img
                src={token.image}
                alt={token.symbol}
                className="h-5 w-5 rounded-full"
              />
            )}
            <span className="font-medium">{token?.symbol || "UNKNOWN"}</span>
          </div>
        )
      },
    }),

    columnHelper.accessor("tokenTo", {
      header: "To Asset 2",
      cell: ({ getValue }) => {
        const token = tokensMap?.get(getValue())

        return (
          <div className="flex items-center gap-2">
            {token?.image && (
              <img
                src={token.image}
                alt={token.symbol}
                className="h-5 w-5 rounded-full"
              />
            )}
            <span className="font-medium">{token?.symbol || "UNKNOWN"}</span>
          </div>
        )
      },
    }),

    columnHelper.accessor("amountFrom", {
      header: "Amount 1",
      cell: ({ getValue, row }) => {
        const token = tokensMap?.get(row.original.tokenFrom)
        const amount = formatUnits(getValue(), token?.decimals || 18)
        const formattedAmount = Number.parseFloat(amount).toString()

        return <div className="font-medium">{formattedAmount}</div>
      },
    }),

    columnHelper.accessor("amountTo", {
      header: "Amount 2",
      cell: ({ getValue, row }) => {
        const token = tokensMap?.get(row.original.tokenTo)
        const amount = formatUnits(getValue(), token?.decimals || 18)
        const formattedAmount = Number.parseFloat(amount).toString()

        return <div className="font-medium">{formattedAmount}</div>
      },
    }),

    columnHelper.display({
      id: "rate",
      header: "Rate",
      cell: ({ row }) => {
        const { amountFrom, amountTo, tokenFrom, tokenTo } = row.original
        const tokenFromData = tokensMap?.get(tokenFrom)
        const tokenToData = tokensMap?.get(tokenTo)

        if (!tokenFromData || !tokenToData) {
          return <span className="text-muted-foreground">N/A</span>
        }

        const amountFromFormatted = Number.parseFloat(
          formatUnits(amountFrom, tokenFromData?.decimals || 18),
        )
        const amountToFormatted = Number.parseFloat(
          formatUnits(amountTo, tokenToData?.decimals || 18),
        )

        const rate =
          amountFromFormatted > 0 ? amountToFormatted / amountFromFormatted : 0

        return <div className="font-medium">{rate.toFixed(6)}</div>
      },
    }),

    columnHelper.accessor("status", {
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue()

        if (status === "accepted") {
          return (
            <Badge className="bg-green-600 hover:bg-green-700">Accepted</Badge>
          )
        }
        return <Badge variant="destructive">Cancelled</Badge>
      },
    }),

    columnHelper.accessor("optionalTaker", {
      header: "Receiver",
      cell: ({ getValue }) => {
        const address = getValue()
        const isZeroAddress =
          address === "0x0000000000000000000000000000000000000000"

        if (isZeroAddress) {
          return <span className="text-muted-foreground">-</span>
        }

        const isCurrentUser =
          address.toLowerCase() === currentAddress?.toLowerCase()

        if (isCurrentUser) {
          return <Badge variant="outline">For me</Badge>
        }

        return (
          <div className="flex items-center gap-1">
            <span className="font-mono text-muted-foreground text-sm">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={(e) => {
                e.stopPropagation()
                navigator.clipboard.writeText(address)
              }}
            >
              <CopyIcon className="h-3 w-3" />
            </Button>
          </div>
        )
      },
    }),
  ] as ColumnDef<HistoryOffer, unknown>[]
}
