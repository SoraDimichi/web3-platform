import type { Address } from "viem"

type OfferStatus = "Open" | "For me" | "Accepted" | "Cancelled"

export type Offer = {
  id: string
  from: string
  to: string
  amount1: string
  amount2: string
  rate: number
  status: OfferStatus
  recipient: Address
}
