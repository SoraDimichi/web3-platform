import { AdminView } from "@/views/nft-collection/admin"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/nft-collection/admin/")({
  component: RouteComponent,
})

function RouteComponent() {
  return <AdminView />
}
