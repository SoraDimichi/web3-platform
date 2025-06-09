import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"
import useLocalTokens from "@/hooks/use-local-tokens"
import {
  type HistoryFilter,
  type HistoryOffer,
  useTradeHistory,
} from "@/hooks/use-trade-history"
import { cn } from "@/lib/utils"
import { useNavigate } from "@tanstack/react-router"
import type { ColumnDef, RowSelectionState } from "@tanstack/react-table"
import { RotateCcwIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { useAccount, useChainId } from "wagmi"
import { createHistoryColumns } from "./history-columns"

const FILTER_TABS = [
  { key: "all" as HistoryFilter, label: "All" },
  { key: "accepted" as HistoryFilter, label: "Accepted" },
  { key: "cancelled" as HistoryFilter, label: "Cancelled" },
] as const

export function OffersHistoryView() {
  const { address } = useAccount()
  const chainId = useChainId()
  const navigate = useNavigate()
  const [localTokens] = useLocalTokens()

  const [activeFilter, setActiveFilter] = useState<HistoryFilter>("all")
  const { data: historyOffers, isLoading } = useTradeHistory(activeFilter)

  const columns = useMemo<ColumnDef<HistoryOffer, unknown>[]>(
    () => createHistoryColumns(chainId, address, localTokens),
    [chainId, address, localTokens],
  )

  const [selectedRows, setSelectedRows] = useState<RowSelectionState>({})
  const selectedOfferId = Object.keys(selectedRows).at(0)
  const selectedOffer = historyOffers.find((o) => o.id === selectedOfferId)

  const handleReopenOffer = () => {
    if (!selectedOffer) return

    navigate({
      to: "/trade-erc-20/create-offer",
      search: {
        tokenFrom: selectedOffer.tokenFrom,
        tokenTo: selectedOffer.tokenTo,
        amountFrom: selectedOffer.amountFrom.toString(),
        amountTo: selectedOffer.amountTo.toString(),
        optionalTaker:
          selectedOffer.optionalTaker !== DEFAULT_TOKEN_ADDRESS
            ? selectedOffer.optionalTaker
            : undefined,
      },
    })
  }

  if (!address) {
    return (
      <section className="container mb-14 flex h-full flex-1 flex-col overflow-hidden rounded-lg bg-muted/50 p-4">
        <h1 className="mb-4 p-1 font-semibold text-xl">History</h1>
        <div className="flex h-full items-center justify-center">
          <p className="text-muted-foreground">
            Please connect your wallet to view history
          </p>
        </div>
      </section>
    )
  }

  const allData = useTradeHistory("all").data
  const filterCounts = {
    all: allData.length,
    accepted: allData.filter((offer) => offer.status === "accepted").length,
    cancelled: allData.filter((offer) => offer.status === "cancelled").length,
  }

  const canReopen = selectedOffer?.isMyOffer

  return (
    <section className="container mb-14 flex h-full flex-1 flex-col overflow-hidden rounded-lg bg-muted/50 p-4">
      <h1 className="mb-4 p-1 font-semibold text-xl">History</h1>

      <div className="mb-4 flex gap-1">
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.key
          const count = filterCounts[tab.key]

          return (
            <Button
              key={tab.key}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(tab.key)}
              className={cn(
                "gap-2",
                isActive && "bg-primary text-primary-foreground",
              )}
            >
              {tab.label}
              {count > 0 && (
                <Badge
                  variant="secondary"
                  className="ml-1 h-5 min-w-5 px-1 text-xs"
                >
                  {count}
                </Badge>
              )}
            </Button>
          )
        })}
      </div>

      <div className="relative flex h-full grow flex-col overflow-hidden p-1">
        <DataTable
          isLoading={isLoading}
          columns={columns}
          data={historyOffers}
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          actions={[
            {
              id: "reopen-offer",
              onClick: handleReopenOffer,
              disabled: !canReopen,
              children: (
                <span className="flex items-center gap-2">
                  <RotateCcwIcon className="h-4 w-4" />
                  Re-open
                </span>
              ),
            },
          ]}
        />
      </div>

      {!isLoading && historyOffers.length === 0 && (
        <div className="flex h-full items-center justify-center">
          <p className="text-muted-foreground">
            {activeFilter === "all"
              ? "No trade history found. Complete or cancel some offers to see them here."
              : `No ${activeFilter} offers found`}
          </p>
        </div>
      )}
    </section>
  )
}
