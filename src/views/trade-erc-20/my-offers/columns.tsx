"use client"

import type { Offer } from "@/types/offer"
import type { ColumnDef } from "@tanstack/react-table"

export const offersColumns: ColumnDef<Offer>[] = [
  {
    accessorKey: "id",
    header: "Offer ID",
  },
  {
    accessorKey: "from",
    header: "From Asset 1",
  },
  {
    accessorKey: "to",
    header: "To Asset 2",
  },
  {
    accessorKey: "amount1",
    header: "Amount 1",
  },
  {
    accessorKey: "amount2",
    header: "Amount 1",
  },
  {
    accessorKey: "rate",
    header: "Rate",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "recipient",
    header: "Receiver",
  },
]
