import { Navigate } from "@tanstack/react-router"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/nft-collection/user/")({
  component: RouteComponent,
})

function RouteComponent() {
  return <Navigate to="/nft-collection/user/airdrop" />
}
