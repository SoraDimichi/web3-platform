import PageLoader from "@/components/layouts/page-loader"
import { useUserRoles } from "@/hooks/nft"
import { Navigate, Outlet, createFileRoute } from "@tanstack/react-router"
import { useAccount } from "wagmi"

export const Route = createFileRoute("/nft-collection/admin")({
  component: RouteComponent,
})

function RouteComponent() {
  const { isConnected } = useAccount()
  const { isStaff, isLoading } = useUserRoles()

  if (isLoading) return <PageLoader title="Check permissions.." />
  if (!isConnected || !isStaff) return <Navigate to="/nft-collection" />

  return <Outlet />
}
