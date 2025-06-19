import { SalesStageForm, WhiteListForm } from "@/components/modules/nft"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import type { ComponentPropsWithoutRef } from "react"

export const AdminView = () => {
  return (
    <section className="container flex h-full flex-1 flex-col items-center gap-y-10 py-12">
      <AdminSection>
        <SalesStageForm title="Airdrop" />
        <SalesStageForm title="Private pre-sale" />
        <SalesStageForm title="Public sale" />
      </AdminSection>

      <AdminSection className="flex h-[650px]">
        <WhiteListForm title="Airdrop" />

        <Separator orientation="vertical" className="opacity-30" />

        <WhiteListForm title="Private Pre-sale " />
      </AdminSection>
    </section>
  )
}

export const AdminSection = (props: ComponentPropsWithoutRef<"div">) => {
  return (
    <div
      {...props}
      className={cn(
        "flex w-full max-w-5xl items-center justify-between gap-x-6 rounded-2xl border bg-muted/50 p-6 shadow-2xl shadow-primary",
        props.className,
      )}
    />
  )
}
