import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { Link, Outlet, createRootRoute } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="flex gap-2 p-2">
        <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>
        <Link to="/send" className="[&.active]:font-bold">
          Send
        </Link>
        <Link to="/trade" className="[&.active]:font-bold">
          Trade
        </Link>
        <Link to="/nft" className="[&.active]:font-bold">
          NFT
        </Link>
      </div>

      <hr />

      <Outlet />

      <ReactQueryDevtools buttonPosition="bottom-left" />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  ),
})
