import { Avatar, AvatarImage } from "@/components/ui/avatar"
import type { State } from "@/hooks/use-add-token-form"

type AmountProps = Omit<State, "deciamals">

function Amount({ image, name, balanceOf, symbol }: AmountProps) {
  return (
    <div className="grid grid-cols-[min-content_1fr] gap-x-1">
      <Avatar className="row-span-2 size-12">
        <AvatarImage src={image} className="bg-black" />
      </Avatar>
      <p className="col-start-2 text-xl uppercase">{name}</p>
      <p className="col-start-2 text-muted-foreground text-sm">{`${balanceOf.toString()} ${symbol}`}</p>
    </div>
  )
}

export default Amount
