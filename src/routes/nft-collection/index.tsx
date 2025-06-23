import NFTCollectionHomeView from "@/views/nft-collection/nft-home"
import { Navigate } from "@tanstack/react-router"
import { createFileRoute } from "@tanstack/react-router"
import { useAccount } from "wagmi"

export const Route = createFileRoute("/nft-collection/")({
  component: RouteComponent,
})

function RouteComponent() {
  const { isConnected } = useAccount()

  return isConnected ? (
    <Navigate to="/nft-collection/user/airdrop" />
  ) : (
    <NFTCollectionHomeView />
  )
}
