import type { router } from "@/app/providers/router-provider"

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
