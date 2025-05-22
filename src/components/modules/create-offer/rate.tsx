import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type RateProps = { amountTo: bigint; amountFrom: bigint }
function Rate({ amountTo, amountFrom }: RateProps) {
  return (
    <div className="col-span-1 mb-6 flex w-50 flex-col gap-2">
      <Label htmlFor="rate" className="text-right">
        Rate
      </Label>
      <Input
        readOnly
        id="rate"
        type="number"
        value={Number(amountFrom) / Number(amountTo) || 0}
        className="col-span-3 uppercase opacity-50 focus:ring-0"
      />
    </div>
  )
}

export default Rate
