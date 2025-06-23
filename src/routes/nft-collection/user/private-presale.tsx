import PrivatePresaleView from "@/views/nft-collection/private-presale"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/nft-collection/user/private-presale")({
  component: RouteComponent,
})

function RouteComponent() {
  return <PrivatePresaleView />
}
