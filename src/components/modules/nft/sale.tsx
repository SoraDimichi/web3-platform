import { Counter } from "@/components/animate-ui/counter";
import PageLoader from "@/components/layouts/page-loader";
import { MintDataGrid, NFTCard } from "@/components/modules/nft";
import { Button, Spinner } from "@/components/ui";
import { useReadNftContractTotalSupply } from "@/generated/wagmi.gen";
import {
  useNativeTokenLastPrice,
  useMint,
  useRemainingTokens,
  useSalesStage,
} from "@/hooks/nft";
import { usePrice } from "@/hooks/nft/use-price";
import { displayNativeAmount, displayUsd } from "@/lib/price-display";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { formatEther } from "viem";
import { useAccount, useBalance } from "wagmi";
import type { Distribution } from "@/types/distribution";

const nameDistribution = (distribution: Distribution): string =>
  distribution
    .split(/(?=[A-Z])/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

type SaleProps = {
  distribution: Exclude<Distribution, "airDrop">;
  whitelisted?: boolean;
};
function Sale({ distribution, whitelisted = true }: SaleProps) {
  const saleName = nameDistribution(distribution);

  const { address } = useAccount();
  const {
    data: balance,
    isLoading: balanceLoading,
    refetch: refetchBalance,
    isRefetching: balanceRefetching,
  } = useBalance({ address });

  const { data: price = 0n, isLoading } = usePrice(distribution);
  const { mintNft, signaturePending, catLoading, isPending } =
    useMint(distribution);
  const {
    data: remaining,
    refetch: refetchRemaining,
    isRefetching: remainingRefetching,
  } = useRemainingTokens(distribution);
  const { lastPrice } = useNativeTokenLastPrice();
  const {
    data: totalSupply = 0n,
    isLoading: totalSupplyLoading,
    refetch: totalSupplyRefetch,
    isRefetching: totalSupplyRefetching,
  } = useReadNftContractTotalSupply();

  // States
  const [count, setCount] = useState(1);
  const [isMinting, setIsMinting] = useState(false);

  // Numbers
  const balanceEth = Number(formatEther(balance?.value ?? 0n));
  const pricePerTokenEth = Number(formatEther(price));
  const ethToUsd = Number(lastPrice?.result.ethusd ?? 0);

  const totalCostEth = pricePerTokenEth * count;

  // Prices in USD
  const { balanceUsd, totalCostUsd, priceUsd } = useMemo(() => {
    return {
      balanceUsd: balanceEth * ethToUsd,
      priceUsd: pricePerTokenEth * ethToUsd,
      totalCostUsd: totalCostEth * ethToUsd,
    };
  }, [balanceEth, pricePerTokenEth, totalCostEth, ethToUsd]);

  // Flags
  const hasEnoughBalance = balanceEth >= totalCostEth;
  const reached = remaining === 0n;

  // Handlers
  const handleMint = async () => {
    setIsMinting(true);

    try {
      await mintNft(BigInt(count));
      await refetchRemaining();
      await refetchBalance();
      await totalSupplyRefetch();
    } catch (error) {
      if (error instanceof Error && error.message.includes("rejected")) return;

      toast.error("An error occurred during the mint :(");
      console.error(error);
    } finally {
      setIsMinting(false);
    }
  };

  const { isLoading: stageLoading, ...result } = useSalesStage();

  const stage = result[distribution];

  if (stageLoading) {
    return <PageLoader />;
  }

  const available = stage === 1 && whitelisted;

  return (
    <section className="container">
      <div className="flex items-start justify-between">
        <div className="space-y-12">
          <div className="space-y-8">
            <h1 className="font-bold text-4xl">
              {available ? "Mint NFTs now!" : "Don't miss out!"}
            </h1>
            <h2 className="text-muted-foreground text-xl">
              {available
                ? `You can mint up to ${Number(remaining)} NFTs`
                : `Follow our social networks now, and we'll tell you when the ${saleName} starts.`}
            </h2>
          </div>

          <MintDataGrid
            isLoading={isLoading || balanceLoading || totalSupplyLoading}
            isRefetching={
              remainingRefetching ||
              balanceRefetching ||
              isMinting ||
              totalSupplyRefetching
            }
          >
            <MintDataGrid.Row title="Pre-sale Price">
              {displayNativeAmount(pricePerTokenEth)} ETH (
              {displayUsd(priceUsd)})
            </MintDataGrid.Row>

            {available && (
              <>
                <MintDataGrid.Row title="Your balance">
                  {displayNativeAmount(balanceEth)} ETH (
                  {displayUsd(balanceUsd)})
                </MintDataGrid.Row>
                <MintDataGrid.Row title="Amount of NFT">
                  {reached ? (
                    <span className="text-amber-200">
                      You have reached the mint limit.
                    </span>
                  ) : (
                    <Counter
                      number={count}
                      setNumber={setCount}
                      total={Number(remaining)}
                    />
                  )}
                </MintDataGrid.Row>

                <MintDataGrid.Row title="Total Cost">
                  <div>
                    {displayNativeAmount(totalCostEth)} ETH (
                    {displayUsd(totalCostUsd)})
                  </div>
                  <div>
                    {!hasEnoughBalance && (
                      <span className="text-destructive text-sm">
                        Insufficient balance
                      </span>
                    )}
                  </div>
                </MintDataGrid.Row>

                {reached ? null : (
                  <MintDataGrid.Row className="col-span-2">
                    <Button
                      disabled={
                        catLoading ||
                        signaturePending ||
                        isPending ||
                        count === 0 ||
                        !hasEnoughBalance ||
                        remaining === 0n
                      }
                      variant="secondary"
                      size="lg"
                      className="w-fit"
                      onClick={handleMint}
                    >
                      {catLoading || signaturePending || isPending ? (
                        <Spinner />
                      ) : (
                        `Mint ${count} NFT`
                      )}
                    </Button>
                  </MintDataGrid.Row>
                )}
              </>
            )}
          </MintDataGrid>
        </div>

        <NFTCard price={pricePerTokenEth} id={Number(totalSupply) + 1}>
          <img
            src="/nft-placeholder.png"
            alt="NFT Pic"
            className="size-fit w-full bg-purple-300"
          />
        </NFTCard>
      </div>
    </section>
  );
}

export default Sale;
