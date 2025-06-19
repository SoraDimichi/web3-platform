import type { ReactNode } from "react"
import { Toaster } from "../ui/sonner"
import { Header } from "./header"

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex flex-1 flex-col">{children}</main>

      <Toaster />
    </div>
  )
}
