import type { PropsWithChildren } from "react";
import { DEFAULT_TOKEN } from "@/constants/tokens";
import { Skeleton } from "@/components/ui/skeleton";

type NFTCardProps = PropsWithChildren<{
  price?: number;
  id: number;
}>;

export function NFTCard({ price, id, children }: NFTCardProps) {
  return (
    <div className="size-full max-w-xs space-y-3 rounded-2xl bg-white p-5">
      <div className="flex aspect-square flex-col content-center justify-center overflow-hidden rounded-2xl">
        {children ?? (
          <Skeleton className="h-full w-full rounded-2xl bg-gray-300" />
        )}
      </div>
      <div className="flex items-center justify-between text-primary">
        <span className="-mt-3">#{id}</span>
        {price && (
          <span className="flex items-center gap-1">
            <span className="font-medium">{price} ETH</span>
            <span className="w-6 rounded-full bg-blue-200">
              <img className="" src={DEFAULT_TOKEN.image} alt="ethereum" />
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
