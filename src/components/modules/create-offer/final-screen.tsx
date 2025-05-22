import { CircleCheckBig } from "lucide-react"
import CopyToClipboardButton from "./copy-to-clipboard-button"

function FinalScreen({ tradeId }: { tradeId: number }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <CircleCheckBig className="size-22" />
      <h2>Offer has been created</h2>
      <CopyToClipboardButton
        text={`${window.location.href}/${tradeId?.toString()}`}
      />
    </div>
  )
}

export default FinalScreen
