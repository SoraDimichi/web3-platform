import type { TradeOffer } from "@/types/offer"
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Address } from "viem"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getStatusText(offer?: TradeOffer, address?: Address): string {
  if (!offer) return "-"

  if (offer.active) {
    if (offer.optionalTaker === address) return "For me"
    if (!offer.completed) return "Open"
  }

  if (!offer.active) {
    return offer.completed ? "Completed" : "Canceled"
  }

  return "-"
}
