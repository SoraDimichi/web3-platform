import {
  useReadTradeContractGetOptionalTakerTrades,
  useReadTradeContractGetUserTrades,
} from "@/generated/wagmi.gen"
import type { TradeOffer } from "@/types/offer"
import { useMemo } from "react"
import { useAccount } from "wagmi"

export type HistoryOffer = TradeOffer & {
  status: "accepted" | "cancelled"
  isMyOffer: boolean
}

export type HistoryFilter = "all" | "accepted" | "cancelled"

export function useTradeHistory(filter: HistoryFilter = "all") {
  const { address } = useAccount()

  const { data: myOffers = [], isLoading: isLoadingMyOffers } =
    useReadTradeContractGetUserTrades({
      args: address ? [address] : undefined,
      query: {
        enabled: !!address,
      },
    })

  const { data: addressedOffers = [], isLoading: isLoadingAddressedOffers } =
    useReadTradeContractGetOptionalTakerTrades({
      args: address ? [address] : undefined,
      query: {
        enabled: !!address,
      },
    })

  const historyData = useMemo((): HistoryOffer[] => {
    if (!address) return []

    const history: HistoryOffer[] = []

    myOffers.forEach((offer) => {
      if (offer.completed || !offer.active) {
        history.push({
          ...offer,
          id: offer.tradeID.toString(),
          status: offer.completed ? "accepted" : "cancelled",
          isMyOffer: true,
        })
      }
    })

    addressedOffers.forEach((offer) => {
      if (offer.completed) {
        if (offer.creator.toLowerCase() !== address.toLowerCase()) {
          history.push({
            ...offer,
            id: offer.tradeID.toString(),
            status: "accepted",
            isMyOffer: false,
          })
        }
      }
    })

    const uniqueOffers = new Map<string, HistoryOffer>()

    history.forEach((offer) => {
      if (
        !uniqueOffers.has(offer.id) ||
        (uniqueOffers.get(offer.id)?.status === "cancelled" &&
          offer.status === "accepted")
      ) {
        uniqueOffers.set(offer.id, offer)
      }
    })

    const finalHistory = Array.from(uniqueOffers.values())

    const filteredHistory =
      filter === "all"
        ? finalHistory
        : finalHistory.filter((offer) => offer.status === filter)

    return filteredHistory.sort((a, b) => Number(b.tradeID) - Number(a.tradeID))
  }, [myOffers, addressedOffers, address, filter])

  return {
    data: historyData,
    isLoading: isLoadingMyOffers || isLoadingAddressedOffers,
  }
}
