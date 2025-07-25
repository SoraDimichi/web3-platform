import { useSalesStage } from "@/hooks/nft"
import { usePrivateSaleMint } from "@/hooks/nft/use-private-sale-mint"
import { nameDistribution } from "@/lib/utils"
import { formatEther } from "viem"
import type { Address } from "viem"
import { BaseSale } from "./base-sale"
import type { Distribution } from "@/types/distribution"

const distribution = "whiteListSale" as const

type PrivatePresaleProps = {
  distribution: Exclude<Distribution, "airDrop">
  whitelisted: boolean
  proof: Address[]
}

function PrivatePresale({ whitelisted, proof }: PrivatePresaleProps) {
  const saleName = nameDistribution(distribution)

  const {
    mintNft,
    catLoading,
    isPending,
    price
  } = usePrivateSaleMint(proof)

  const { isLoading: stageLoading, ...result } = useSalesStage()
  const stage = result[distribution]

  // Private sale is available when stage is 1 AND user is whitelisted
  const isAvailable = stage === 1 && whitelisted
  const availabilityMessage = `Follow our social networks now, and we'll tell you when the ${saleName} starts.`

  // Convert price from wei to ETH
  const pricePerTokenEth = Number(formatEther(price ?? 0n))

  return (
    <BaseSale
      distribution={distribution}
      mintNft={mintNft}
      catLoading={catLoading}
      isPending={isPending}
      isAvailable={isAvailable}
      availabilityMessage={availabilityMessage}
      pricePerTokenEth={pricePerTokenEth}
      isLoading={stageLoading}
    />
  )
}

export default PrivatePresale
