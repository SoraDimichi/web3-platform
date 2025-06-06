import { CircleCheckBig } from "lucide-react"
import CopyToClipboardButton from "./copy-to-clipboard-button"
import { Spinner } from "@/components/ui"

function FinalScreen({ tradeId }: { tradeId: string | undefined }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      {tradeId ? (
        <>
          <CircleCheckBig className="size-22" />
          <h2>Offer has been created</h2>
          <CopyToClipboardButton
            text={`${window.location.href}/${tradeId?.toString()}`}
          />
        </>
      ) : (
        <Spinner size="large" />
      )}
    </div>
  )
}

export default FinalScreen
