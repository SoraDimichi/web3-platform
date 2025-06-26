import { Counter } from "@/components/animate-ui/counter"
import PageLoader from "@/components/layouts/page-loader"
import { MintDataGrid, NFTCard } from "@/components/modules/nft"
import { Button, Spinner } from "@/components/ui"
import {
  useReadNftContractPublicSalePrice,
  useReadNftContractTotalSupply,
} from "@/generated/wagmi.gen"
import {
  useNativeTokenLastPrice,
  usePublicMint,
  useRemainingTokens,
  useSalesStage,
} from "@/hooks/nft"
import { displayNativeAmount, displayUsd } from "@/lib/price-display"
import { useMemo, useState } from "react"
import { toast } from "sonner"
import { formatEther } from "viem"
import { useAccount, useBalance } from "wagmi"

function PublicSaleView() {
  const { address } = useAccount()
  const {
    data: balance,
    isLoading: balanceLoading,
    refetch: refetchBalance,
    isRefetching: balanceRefetching,
  } = useBalance({ address })

  const { data: publicPrice = 0n, isLoading } =
    useReadNftContractPublicSalePrice()
  const { mintNft, signaturePending, catLoading, isPending } = usePublicMint()
  const {
    remaining,
    refetch: refetchRemaining,
    isRefetching: remainingRefetching,
  } = useRemainingTokens()
  const { lastPrice } = useNativeTokenLastPrice()
  const {
    data: totalSupply = 0n,
    isLoading: totalSupplyLoading,
    refetch: totalSupplyRefetch,
    isRefetching: totalSupplyRefetching,
  } = useReadNftContractTotalSupply()

  // States
  const [count, setCount] = useState(1)
  const [isMinting, setIsMinting] = useState(false)

  // Numbers
  const balanceEth = Number(formatEther(balance?.value ?? 0n))
  const pricePerTokenEth = Number(formatEther(publicPrice))
  const ethToUsd = Number(lastPrice?.result.ethusd ?? 0)

  const totalCostEth = pricePerTokenEth * count

  // Prices in USD
  const { balanceUsd, totalCostUsd, priceUsd } = useMemo(() => {
    return {
      balanceUsd: balanceEth * ethToUsd,
      priceUsd: pricePerTokenEth * ethToUsd,
      totalCostUsd: totalCostEth * ethToUsd,
    }
  }, [balanceEth, pricePerTokenEth, totalCostEth, ethToUsd])

  // Flags
  const hasEnoughBalance = balanceEth >= totalCostEth
  const reached = remaining.public === 0n

  // Handlers
  const handleMint = async () => {
    setIsMinting(true)

    try {
      await mintNft(BigInt(count))
      await refetchRemaining()
      await refetchBalance()
      await totalSupplyRefetch()
    } catch (error) {
      if (error instanceof Error && error.message.includes("rejected")) return

      toast.error("An error occurred during the mint :(")
      console.error(error)
    } finally {
      setIsMinting(false)
    }
  }

  const { publicSale, isLoading: stageLoading } = useSalesStage()

  if (stageLoading) {
    return <PageLoader />
  }

  if (publicSale === 0) {
    return (
      <div className="rounded-2xl bg-yellow-100 p-4 text-yellow-800 shadow-md">
        <strong>Public Sale Soon:</strong> Prepare in advance — the public sale
        will begin soon.
      </div>
    )
  }

  if (publicSale === 2) {
    return (
      <div className="rounded-2xl bg-gray-100 p-4 text-gray-600 shadow-md">
        <strong>Public Sale Finished:</strong> The public sale is completed.
        Follow the news.
      </div>
    )
  }

  return (
    <section className="container">
      <div className="flex items-start justify-between">
        <div className="space-y-12">
          <div className="space-y-8">
            <h1 className="font-bold text-4xl">Mint NFTs now!</h1>
            <h2 className="text-muted-foreground text-xl">
              You can mint up to 10 NFTs for the market price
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
            <MintDataGrid.Row title="Your balance">
              {displayNativeAmount(balanceEth)} ETH ({displayUsd(balanceUsd)})
            </MintDataGrid.Row>

            <MintDataGrid.Row title="Pre-sale Price">
              {displayNativeAmount(pricePerTokenEth)} ETH (
              {displayUsd(priceUsd)})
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
                  total={Number(remaining.public)}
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
                    remaining.public === 0n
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
          </MintDataGrid>
        </div>

        <NFTCard
          image="/nft-placeholder.png"
          price={pricePerTokenEth}
          number={Number(totalSupply) + 1}
        />
      </div>
    </section>
  )
}

export default PublicSaleView
