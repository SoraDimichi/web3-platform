import { DataTable } from "@/components/ui/data-table"
import {
  useReadTradeContractGetOptionalTakerTrades,
  useReadTradeContractGetUserTrades,
  useWriteTradeContractCancelTrade,
} from "@/generated/wagmi.gen"
import type { TradeOffer } from "@/types/offer"
import { useNavigate } from "@tanstack/react-router"
import type { RowSelectionState } from "@tanstack/react-table"
import { XIcon } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import type { Address } from "viem"
import { useAccount, useChainId, useWaitForTransactionReceipt } from "wagmi"
import { CancelOfferDialog } from "./cancel-offer-dialog"
import { createOfferColumns } from "./columns"

export function MyOffersView() {
  const { address } = useAccount()
  const chainId = useChainId()
  const navigate = useNavigate()

  const queryOptions = {
    enabled: !!address,
    select: (data?: readonly Omit<TradeOffer, "id">[]) =>
      data?.filter((entry) => entry.completed === false),
  }

  const queryArgs: readonly [Address] | undefined = address
    ? [address]
    : undefined

  const {
    data: userOffers,
    isLoading: isUserOffersLoading,
    refetch: refetchUserOffers,
  } = useReadTradeContractGetUserTrades({
    args: queryArgs,
    query: queryOptions,
  })

  const {
    data: takerOffers,
    isLoading: isTakerOffersLoading,
    refetch: refetchTakerOffers,
  } = useReadTradeContractGetOptionalTakerTrades({
    args: queryArgs,
    query: queryOptions,
  })

  // еще можно сделать так, пока не знаю какой вариант лучше
  // заметных преимуществ по стилю кода не увидел, но название хука манит использовать именно его
  // при этом, сгенерированные хуки кажутся более готовыми к использованию
  // const contractAddress = chainId ? getTradeContractAddress(chainId) : undefined
  // const { data: allOffers } = useReadContracts({
  //   contracts: [
  //     {
  //       ...tradeContractConfig,
  //       functionName: "getUserTrades",
  //       args: queryArgs,
  //       address: contractAddress,
  //     },
  //     {
  //       ...tradeContractConfig,
  //       functionName: "getOptionalTakerTrades",
  //       args: queryArgs,
  //       address: contractAddress,
  //     },
  //   ],
  //   query: {
  //     select: ([usersOffers, takerOffers]) =>
  //       [...(usersOffers.result || []), ...(takerOffers.result || [])].filter(
  //         (offer) => offer.active,
  //       ),
  //   },
  // })

  const offers = useMemo(
    () =>
      [...(userOffers || []), ...(takerOffers || [])]
        .filter((trade) => trade.active)
        .map((trade) => {
          return {
            ...trade,
            id: trade.tradeID.toString(),
          }
        }),
    [userOffers, takerOffers],
  )

  const columns = useMemo(
    () => createOfferColumns(chainId, address),
    [chainId, address],
  )

  const [selectedRows, setSelectedRows] = useState<RowSelectionState>({})
  const selectedOfferId = Object.keys(selectedRows).at(0)

  const [showCancelOfferDialog, setShowCancelOfferDialog] = useState(false)
  const [txHash, setTxHash] = useState<Address | undefined>()
  const [pendingCancelOffers, setPendingCancelOffers] = useState<Set<string>>(
    new Set(),
  )

  const selectedOffer = offers.find((o) => o.id === selectedOfferId)

  const toggleShowCancelOfferDialog = () =>
    setShowCancelOfferDialog((prev) => !prev)

  const { writeContractAsync: cancelTrade, isPending: isCancelingTrade } =
    useWriteTradeContractCancelTrade()

  const { isSuccess: isConfirmed, isError: isTransactionFailed } =
    useWaitForTransactionReceipt({
      hash: txHash,
      confirmations: 1,
    })

  useEffect(() => {
    if (isConfirmed && txHash) {
      const updateData = async () => {
        await Promise.all([refetchUserOffers(), refetchTakerOffers()])

        setPendingCancelOffers(new Set())
        setSelectedRows({})
      }
      updateData()
    }
  }, [isConfirmed, txHash, refetchUserOffers, refetchTakerOffers])

  useEffect(() => {
    if (isTransactionFailed && txHash) {
      setPendingCancelOffers(new Set())
      setTxHash(undefined)
    }
  }, [isTransactionFailed, txHash])

  const handleCancelOffer = async () => {
    if (!selectedOfferId) return

    try {
      const result = await cancelTrade({
        args: [BigInt(selectedOfferId)],
      })
      setPendingCancelOffers((prev) => {
        const newSet = new Set(prev)
        newSet.add(selectedOfferId)
        return newSet
      })

      setTxHash(result)
      setShowCancelOfferDialog(false)
    } catch (error) {
      console.error("Failed to cancel offer:", error)
      setPendingCancelOffers((prev) => {
        const newSet = new Set(prev)
        newSet.delete(selectedOfferId)
        return newSet
      })
    }
  }

  return (
    <section className="container mb-14 flex h-full flex-1 flex-col overflow-hidden rounded-lg bg-muted/50 p-4">
      <h1 className="mb-4 p-1 font-semibold text-xl">My offers</h1>

      <div className="relative flex h-full grow flex-col overflow-hidden p-1">
        <DataTable
          onRowClick={(id) => {
            navigate({
              to: "/trade-erc-20/$offer",
              params: { offer: id },
            })
          }}
          isLoading={isUserOffersLoading || isTakerOffersLoading}
          columns={columns}
          data={offers}
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          pendingCancelOffers={pendingCancelOffers}
          isCancelingTrade={isCancelingTrade}
          cancelingOfferId={selectedOfferId}
          actions={[
            {
              id: "cancel-offer",
              onClick: toggleShowCancelOfferDialog,
              disabled: !selectedOfferId,
              children: (
                <span className="flex items-center gap-2">
                  <XIcon />
                  Cancel offer
                </span>
              ),
            },
          ]}
        />
      </div>

      {selectedOffer && (
        <CancelOfferDialog
          open={showCancelOfferDialog}
          onOpenChange={toggleShowCancelOfferDialog}
          selectedOffer={selectedOffer}
          onConfirm={handleCancelOffer}
          isPending={isCancelingTrade}
        />
      )}
    </section>
  )
}
