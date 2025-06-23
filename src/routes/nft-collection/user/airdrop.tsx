import AirdropView from "@/views/nft-collection/airdrop"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/nft-collection/user/airdrop")({
  component: RouteComponent,
})

function RouteComponent() {
  return <AirdropView />
}
