import { CircleCheckBig } from "lucide-react"
import type { State } from "@/hooks/use-add-token-form"

type FinalProps = Pick<State, "name">

function Final({ name }: FinalProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <CircleCheckBig className="size-22" />
      <p>
        <span className="uppercase">{name}</span> token has been added
      </p>
    </div>
  )
}

export default Final
