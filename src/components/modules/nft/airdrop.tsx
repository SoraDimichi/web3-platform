import PageLoader from "@/components/layouts/page-loader";
import { MintDataGrid, NFTCard } from "@/components/modules/nft";
import { Button, Spinner } from "@/components/ui";
import { useReadNftContractTotalSupply } from "@/generated/wagmi.gen";
import { useMint, useRemainingTokens, useSalesStage } from "@/hooks/nft";
import { useState } from "react";
import { toast } from "sonner";
import { useAccount, useBalance } from "wagmi";
import { nameDistribution } from "@/lib/utils";

const AIRDROP = "airDrop" as const;

function Airdrop({ whitelisted }: { whitelisted: boolean }) {
  const name = nameDistribution(AIRDROP);
  const { address } = useAccount();

  if (!address) return;

  const [isMinting, setIsMinting] = useState(false);

  const { mintNft, signaturePending, catLoading, isPending } = useMint(AIRDROP);
  const {
    data: remaining,
    refetch: refetchRemaining,
    isRefetching: remainingRefetching,
  } = useRemainingTokens(AIRDROP);
  const { isLoading: stageLoading, ...result } = useSalesStage();
  const reached = remaining === 0n;

  const {
    data: totalSupply = 0n,
    isLoading: totalSupplyLoading,
    refetch: totalSupplyRefetch,
    isRefetching: totalSupplyRefetching,
  } = useReadNftContractTotalSupply();

  const stage = result[AIRDROP];

  const handleMint = async () => {
    setIsMinting(true);

    try {
      await mintNft(remaining);
      await refetchRemaining();
      await totalSupplyRefetch();
    } catch (error) {
      if (error instanceof Error && error.message.includes("rejected")) return;

      toast.error("An error occurred during the mint :(");
      console.error(error);
    } finally {
      setIsMinting(false);
    }
  };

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
              {available ? "Congratulations!" : "You're not whitelisted yet"}
            </h1>
            <h2 className="text-muted-foreground text-xl">
              {available
                ? `Your wallet has been whitelisted!  Claim your NFT now!`
                : `To participate in AirDrop please send us an information about your project`}
            </h2>
          </div>
          <MintDataGrid
            isLoading={totalSupplyLoading}
            isRefetching={
              remainingRefetching || isMinting || totalSupplyRefetching
            }
          >
            {reached
              ? null
              : available && (
                  <MintDataGrid.Row className="col-span-2">
                    <Button
                      disabled={
                        catLoading ||
                        signaturePending ||
                        isPending ||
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
                        `Claim NFT`
                      )}
                    </Button>
                  </MintDataGrid.Row>
                )}
          </MintDataGrid>
        </div>
        <NFTCard price={0.5} id={Number(totalSupply) + 1}>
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

export default Airdrop;
