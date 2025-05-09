import { DataTable } from "@/components/ui/data-table"
import { offersColumns } from "./columns"
import { mockOffers } from "./mock"

export function MyOffersView() {
  return (
    <section className="container mb-14 flex h-full flex-1 flex-col overflow-hidden rounded-lg bg-muted p-4">
      <h1 className="mb-8 font-semibold text-2xl">My offers</h1>

      <div className="relative flex h-full grow flex-col overflow-hidden">
        <DataTable columns={offersColumns} data={mockOffers} />
      </div>
    </section>
  )
}
