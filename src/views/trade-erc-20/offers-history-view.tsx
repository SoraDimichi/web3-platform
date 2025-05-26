import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"
import {
  tradeContractAddress,
  useWriteTradeContractInitiateTrade,
} from "@/generated/wagmi.gen"
import useAllowance from "@/hooks/use-allowance"
import useLocalTokens from "@/hooks/use-local-tokens"
import {
  type HistoryFilter,
  type HistoryOffer,
  useTradeHistory,
} from "@/hooks/use-trade-history"
import { cn } from "@/lib/utils"
import type { ColumnDef, RowSelectionState } from "@tanstack/react-table"
import { RotateCcwIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { toast } from "sonner"
import { erc20Abi } from "viem"
import { useAccount, useChainId, useWriteContract } from "wagmi"
import { createHistoryColumns } from "./history-columns"

const FILTER_TABS = [
  { key: "all" as HistoryFilter, label: "All" },
  { key: "accepted" as HistoryFilter, label: "Accepted" },
  { key: "cancelled" as HistoryFilter, label: "Cancelled" },
] as const

export function OffersHistoryView() {
  const { address } = useAccount()
  const chainId = useChainId()
  const [localTokens] = useLocalTokens()

  const [activeFilter, setActiveFilter] = useState<HistoryFilter>("all")
  const { data: historyOffers, isLoading } = useTradeHistory(activeFilter)

  const columns = useMemo<ColumnDef<HistoryOffer, unknown>[]>(
    () => createHistoryColumns(chainId, address, localTokens),
    [chainId, address, localTokens],
  )

  const [selectedRows, setSelectedRows] = useState<RowSelectionState>({})
  const [isReopening, setIsReopening] = useState(false)
  const selectedOfferId = Object.keys(selectedRows).at(0)
  const selectedOffer = historyOffers.find((o) => o.id === selectedOfferId)

  const isNativeToken = selectedOffer?.tokenFrom === DEFAULT_TOKEN_ADDRESS
  const { data: allowance } = useAllowance(
    selectedOffer?.tokenFrom || DEFAULT_TOKEN_ADDRESS,
    !!selectedOffer && !isNativeToken,
  )
  const { writeContractAsync: approve } = useWriteContract()
  const { writeContractAsync: createOffer } =
    useWriteTradeContractInitiateTrade()

  const handleReopenOffer = async () => {
    if (!selectedOffer || isReopening) return

    setIsReopening(true)
    try {
      if (isNativeToken) {
        await createTradeOffer()
        setSelectedRows({})
        toast.success("Оффер успешно переоткрыт!")
        return
      }

      const hasEnoughAllowance =
        allowance && allowance >= selectedOffer.amountFrom

      if (!hasEnoughAllowance) {
        await approve({
          address: selectedOffer.tokenFrom,
          abi: erc20Abi,
          functionName: "approve",
          args: [
            tradeContractAddress[chainId as keyof typeof tradeContractAddress],
            selectedOffer.amountFrom,
          ],
        })
      }

      await createTradeOffer()

      setSelectedRows({})
      toast.success("Оффер успешно переоткрыт!")
    } catch (error) {
      console.error("Error reopening offer:", error)
      toast.error("Ошибка при переоткрытии оффера")
    } finally {
      setIsReopening(false)
    }
  }

  const createTradeOffer = async () => {
    if (!selectedOffer) return

    await createOffer({
      args: [
        selectedOffer.tokenFrom,
        selectedOffer.tokenTo,
        selectedOffer.amountFrom,
        selectedOffer.amountTo,
        selectedOffer.optionalTaker !== DEFAULT_TOKEN_ADDRESS
          ? selectedOffer.optionalTaker
          : DEFAULT_TOKEN_ADDRESS,
      ],
      ...(isNativeToken && { value: selectedOffer.amountFrom }),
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

  const canReopen =
    selectedOffer?.status === "cancelled" && selectedOffer?.isMyOffer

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
              disabled: !canReopen || isReopening,
              children: (
                <span className="flex items-center gap-2">
                  <RotateCcwIcon className="h-4 w-4" />
                  {isReopening ? "Reopening..." : "Re-open"}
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
