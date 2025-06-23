import MyNFTsView from "@/views/nft-collection/my-nfts"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/nft-collection/user/my-nfts")({
  component: RouteComponent,
})

function RouteComponent() {
  return <MyNFTsView />
}
