import { SalesStageForm, WhiteListForm } from "@/components/modules/nft";
import { Skeleton } from "@/components/ui/skeleton";
import { useSalesStage } from "@/hooks/nft";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

export const AdminView = () => {
  const { airDrop, whiteListSale, publicSale, isLoading } = useSalesStage();

  return (
    <section className="container flex flex-1 flex-col items-center gap-y-10 py-12">
      <AdminSection loading={isLoading}>
        <SalesStageForm
          title="Airdrop"
          defaultValues={{ status: airDrop }}
          toggleFunctionName="toggleAirDrop"
        />
        <SalesStageForm
          title="Private pre-sale"
          defaultValues={{ status: whiteListSale }}
          toggleFunctionName="toggleWhiteListSale"
        />
        <SalesStageForm
          title="Public sale"
          defaultValues={{ status: publicSale }}
          toggleFunctionName="togglePublicSale"
        />
      </AdminSection>

      <AdminSection className="flex overflow-hidden">
        <WhiteListForm distribution="airDrop" />

        <div className="w-px self-stretch bg-border opacity-30" />

        <WhiteListForm distribution="whiteListSale" />
      </AdminSection>
    </section>
  );
};

export const AdminSection = ({
  loading,
  ...props
}: ComponentPropsWithoutRef<"div"> & { loading?: boolean }) => {
  if (loading)
    return <Skeleton className="h-57.5 w-full max-w-5xl rounded-2xl" />;

  return (
    <div
      {...props}
      className={cn(
        "flex h-full w-full max-w-5xl items-stretch justify-between gap-x-6 rounded-2xl border bg-muted/50 p-6 shadow-2xl shadow-primary",
        props.className,
      )}
    />
  );
};
