import { useSalesStage } from "@/hooks/nft"
import { usePublicSaleMint } from "@/hooks/nft/use-public-sale-mint"
import { nameDistribution } from "@/lib/utils"
import { formatEther } from "viem"
import { BaseSale } from "./base-sale"

const distribution = "publicSale" as const

function PublicSale() {
  const saleName = nameDistribution(distribution)

  const {
    mintNft,
    catLoading,
    isPending,
    signaturePending,
    price
  } = usePublicSaleMint()

  const { isLoading: stageLoading, ...result } = useSalesStage()
  const stage = result[distribution]

  // Public sale is available when stage is 1
  const isAvailable = stage === 1
  const availabilityMessage = `Follow our social networks now, and we'll tell you when the ${saleName} starts.`

  // Convert price from wei to ETH
  const pricePerTokenEth = Number(formatEther(price ?? 0n))

  return (
    <BaseSale
      distribution={distribution}
      mintNft={mintNft}
      catLoading={catLoading}
      isPending={isPending}
      signaturePending={signaturePending}
      isAvailable={isAvailable}
      availabilityMessage={availabilityMessage}
      pricePerTokenEth={pricePerTokenEth}
      isLoading={stageLoading}
    />
  )
}

export default PublicSale
