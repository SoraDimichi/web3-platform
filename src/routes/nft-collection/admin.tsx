import AdminView from "@/views/nft-collection/admin"
import { createFileRoute, Navigate } from "@tanstack/react-router"
import { useAccount } from "wagmi"

export const Route = createFileRoute("/nft-collection/admin")({
  component: RouteComponent,
})

function RouteComponent() {
  const { isConnected } = useAccount()

  if (!isConnected) return <Navigate to="/nft-collection" />

  return <AdminView />
}
