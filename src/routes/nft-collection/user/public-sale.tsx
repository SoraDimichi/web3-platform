import PublicSaleView from "@/views/nft-collection/public-sale"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/nft-collection/user/public-sale")({
  component: RouteComponent,
})

function RouteComponent() {
  return <PublicSaleView />
}
