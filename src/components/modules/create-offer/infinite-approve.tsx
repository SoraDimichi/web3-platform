import { Label } from "@/components/ui/label"
import type { Dispatch, SetStateAction } from "react"

type InfiniteApproveProps = {
  infiniteApproved: boolean
  setInfiniteApproved?: Dispatch<SetStateAction<boolean>>
  disabled: boolean
}

function InfiniteApprove(p: InfiniteApproveProps) {
  const { disabled, infiniteApproved, setInfiniteApproved = () => {} } = p
  const toggleApprove = () => setInfiniteApproved((previous) => !previous)
  return (
    <div className="mb-4 flex items-center">
      <input
        disabled={disabled}
        type="checkbox"
        checked={infiniteApproved}
        onChange={toggleApprove}
        id="infiniteApprove"
      />
      <Label htmlFor="infiniteApprove" className="ml-2 text-base">
        Infinite approve
      </Label>
    </div>
  )
}

export default InfiniteApprove
