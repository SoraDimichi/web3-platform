import { TradeTokenView } from "@/view/trade-token"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/trade-token")({
  component: TradeTokenView,
})
