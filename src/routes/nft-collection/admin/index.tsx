import { useUserRoles } from "@/hooks/nft"
import AdminView from "@/views/nft-collection/admin"
import { Navigate, createFileRoute } from "@tanstack/react-router"
import { useAccount } from "wagmi"

export const Route = createFileRoute("/nft-collection/admin/")({
  component: RouteComponent,
})

function RouteComponent() {
  const { isConnected } = useAccount()
  const { isStaff } = useUserRoles()

  if (!isConnected || !isStaff) return <Navigate to="/nft-collection" />

  return <AdminView />
}
