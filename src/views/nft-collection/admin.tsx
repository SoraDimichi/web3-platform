import { SalesStageForm, WhiteListForm } from "@/components/modules/nft"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { useSalesStage } from "@/hooks/nft/use-sales-stages"
import { cn } from "@/lib/utils"
import type { ComponentPropsWithoutRef } from "react"

export const AdminView = () => {
  const { airDrop, whiteListSale, publicSale, isLoading } = useSalesStage()

  return (
    <section className="container flex h-full flex-1 flex-col items-center gap-y-10 py-12">
      <AdminSection loading={isLoading}>
        <SalesStageForm title="Airdrop" defaultValues={{ stage: airDrop }} />
        <SalesStageForm
          title="Private pre-sale"
          defaultValues={{ stage: whiteListSale }}
        />
        <SalesStageForm
          title="Public sale"
          defaultValues={{ stage: publicSale }}
        />
      </AdminSection>

      <AdminSection className="flex">
        <WhiteListForm title="Airdrop" />

        <Separator orientation="vertical" className="opacity-30" />

        <WhiteListForm title="Private Pre-sale" />
      </AdminSection>
    </section>
  )
}

export const AdminSection = (
  props: ComponentPropsWithoutRef<"div"> & { loading?: boolean },
) => {
  if (props.loading)
    return <Skeleton className="h-57.5 w-full max-w-5xl rounded-2xl" />

  return (
    <div
      {...props}
      className={cn(
        "flex min-h-full w-full max-w-5xl items-center justify-between gap-x-6 rounded-2xl border bg-muted/50 p-6 shadow-2xl shadow-primary",
        props.className,
      )}
    />
  )
}
