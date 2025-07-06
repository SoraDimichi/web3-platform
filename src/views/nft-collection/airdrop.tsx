import AirDrop from "@/components/modules/nft/airdrop"
import { useCheckWhitelisted } from "@/hooks/nft"
import { Loader2 } from "lucide-react"

const Airdrop = () => {
  const { whitelisted, isLoading } = useCheckWhitelisted()

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <p className="text-muted-foreground text-sm">
          Проверяем, есть ли вы в списке участников Airdrop…
        </p>
      </div>
    )
  }
  return <AirDrop whitelisted={whitelisted} />
}

export default Airdrop
