import { SidebarNFT } from "@/components/layouts/common/sidebar-nft"
import { Navigate, Outlet, createFileRoute } from "@tanstack/react-router"
import { useAccount } from "wagmi"

export const Route = createFileRoute("/nft-collection/user")({
  component: RouteComponent,
})

function RouteComponent() {
  const { isConnected } = useAccount()

  if (!isConnected) return <Navigate to="/nft-collection" />

  return (
    <SidebarNFT>
      <Outlet />
    </SidebarNFT>
  )
}
