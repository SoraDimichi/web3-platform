import { NFTCard } from "./nft"

export function AirDrop() {
  return (
    <div className="flex items-start justify-between gap-10">
      <div className="flex-1 space-y-4">
        <h1 className="font-bold text-3xl">
          At this point, no events have been provided; however, updates may
          follow soon.
        </h1>
      </div>
      <NFTCard id={3} price={0.0001}>
        <img
          src="/nft-placeholder.png"
          alt="NFT Pic"
          className="m-auto size-fit w-full bg-purple-300"
        />
      </NFTCard>
    </div>
  )
}
