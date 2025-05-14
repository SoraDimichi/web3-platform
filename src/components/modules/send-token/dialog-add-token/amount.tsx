import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { useName } from "@/hooks/use-add-token-form/add-token-hooks"
import {
  useBalanceOf,
  useGetCoingeckoImage,
  useSymbol,
} from "@/hooks/use-add-token-form/add-token-hooks"
import type { ReactNode } from "react"
import type { Address } from "viem"

const Image = ({ address }: { address: Address }) => {
  const { data, isLoading, isError } = useGetCoingeckoImage(address, true)

  if (isLoading) return <Skeleton className="row-span-2 size-12" />
  if (isError || !data)
    return <Avatar className="row-span-2 size-12 bg-red-200" />

  return (
    <Avatar className="row-span-2 size-12">
      <AvatarImage src={data} className="bg-black" />
    </Avatar>
  )
}

const Name = ({ address }: { address: Address }) => {
  const { data, isLoading, isError } = useName(address, true)

  if (isLoading) return <Skeleton className="col-start-2 h-6 w-24" />
  if (isError || !data)
    return <p className="col-start-2 text-red-500 text-xl uppercase">Error</p>

  return <p className="col-start-2 text-xl uppercase">{data}</p>
}

const Shortcut = ({ address }: { address: Address }) => {
  const { data, isLoading, isError } = useSymbol(address, true)

  if (isLoading) return <Skeleton className="inline-block h-4 w-12" />
  if (isError || !data) return <span className="text-red-500">ERR</span>

  return <span>{data}</span>
}

type BalanceP = { address: Address; children: ReactNode }
const Balance = ({ address, children }: BalanceP) => {
  const { data, isLoading, isError } = useBalanceOf(address, true)

  if (isLoading) return <Skeleton className="col-start-2 h-4 w-32" />
  if (isError || data === undefined)
    return (
      <p className="col-start-2 text-muted-foreground text-red-500 text-sm">
        Balance unavailable
      </p>
    )

  return (
    <p className="col-start-2 text-muted-foreground text-sm">
      {`${data.toString()} `}
      {children}
    </p>
  )
}

const Amount = ({ address }: { address: Address }) => (
  <div className="grid grid-cols-[min-content_1fr] gap-x-1">
    <Image address={address} />
    <Name address={address} />
    <Balance address={address}>
      <Shortcut address={address} />
    </Balance>
  </div>
)

export default Amount
