import { AvatarImage } from "@/components/ui/avatar"
import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Token } from "@/types/token"
import { Avatar } from "@radix-ui/react-avatar"

function Trigger({ active }: { active: Token }) {
  return (
    <DropdownMenuTrigger className="flex items-center gap-1">
      <Avatar className="size-6">
        <AvatarImage src={active.image} className="bg-black" />
      </Avatar>
      <p>{active.symbol}</p>
      <p className="flex-1 text-right">v</p>
    </DropdownMenuTrigger>
  )
}

export default Trigger
