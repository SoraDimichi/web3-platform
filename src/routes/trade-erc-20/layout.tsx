import { Outlet, createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/trade-erc-20")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <div>tab1</div>
      <div>tab2</div>
      <div>tab3</div>

      <Outlet />
    </div>
  )
}
