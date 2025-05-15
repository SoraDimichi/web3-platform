import { CircleCheckBig } from "lucide-react"

function Final({ name }: { name: string }) {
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
