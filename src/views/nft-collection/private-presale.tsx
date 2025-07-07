import Sale from "@/components/modules/nft/private-presale";

import { useCheckWhitelisted } from "@/hooks/nft";
import { nameDistribution } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const DISTRIBUTION = "whiteListSale" as const;

const PrivatePresale = () => {
  const { whitelisted, isLoading, proof } = useCheckWhitelisted(DISTRIBUTION);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <p className="text-muted-foreground text-sm">
          Проверяем, есть ли вы в списке участников{" "}
          {nameDistribution(DISTRIBUTION)}…
        </p>
      </div>
    );
  }

  return (
    <Sale whitelisted={whitelisted} distribution={DISTRIBUTION} proof={proof} />
  );
};

export default PrivatePresale;
