import CreateOfferView from "@/views/trade-erc-20/create-offers-view"
import { createFileRoute } from "@tanstack/react-router"
import { z } from "zod"

const searchSchema = z.object({
  tokenFrom: z.string().optional(),
  tokenTo: z.string().optional(),
  amountFrom: z.coerce.string().optional(),
  amountTo: z.coerce.string().optional(),
  optionalTaker: z.string().optional(),
})

export const Route = createFileRoute("/trade-erc-20/create-offer")({
  component: CreateOfferView,
  validateSearch: searchSchema.parse,
})
