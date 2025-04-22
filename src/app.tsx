import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import {
  ErrorComponent,
  RouterProvider,
  createRouter,
} from "@tanstack/react-router"
import PageLoader from "./components/layouts/page-loader"
import { routeTree } from "./generated/routes.gen"

export const queryClient = new QueryClient()

const router = createRouter({
  routeTree,
  defaultPendingComponent: () => <PageLoader />,
  defaultErrorComponent: ({ error }) => <ErrorComponent error={error} />,
  defaultNotFoundComponent: () => <div>Not Found</div>,
  context: {
    queryClient,
  },
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

function InnerApp() {
  return <RouterProvider router={router} />
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <InnerApp />
    </QueryClientProvider>
  )
}

export default App
