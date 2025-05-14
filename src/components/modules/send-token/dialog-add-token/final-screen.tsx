import { useName } from "@/hooks/use-add-token-form/add-token-hooks"
import { CircleCheckBig } from "lucide-react"
import type { Address } from "viem"

function Final({ address }: { address: Address }) {
  const { data } = useName(address, true)

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <CircleCheckBig className="size-22" />
      <p>
        <span className="uppercase">{data}</span> token has been added
      </p>
    </div>
  )
}

export default Final
