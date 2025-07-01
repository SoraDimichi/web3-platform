type NFTCardProps = {
  image: string
  price: number
  number: number
}

export function NFTCard({ image, price, number }: NFTCardProps) {
  return (
    <div className="size-full max-w-xs space-y-3 rounded-2xl bg-white p-4">
      <div className="flex aspect-square flex-col content-center rounded-2xl bg-purple-400">
        <img src={image} alt="NFT Pic" className="m-auto size-fit" />
      </div>

      <div className="flex items-center justify-between text-primary">
        <span>#{number}</span>
        <span>{price} ETH</span>
      </div>
    </div>
  )
}
