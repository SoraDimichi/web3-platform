import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {} from "@/generated/wagmi.gen.ts"
import type { TradeOffer } from "@/types/offer"
import type { Address } from "viem"
import {} from "wagmi"
import { TokenRow } from "./token-row"

interface CancelOfferDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedOffer?: TradeOffer
  onConfirm: () => Promise<void>
  isPending: boolean
}

export function CancelOfferDialog({
  open,
  onOpenChange,
  selectedOffer,
  onConfirm,
  isPending,
}: CancelOfferDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className="pb-2">
          <AlertDialogTitle>Cancel offer</AlertDialogTitle>
        </AlertDialogHeader>
        {selectedOffer && (
          <div className="space-y-4 text-sm">
            <p>You are about to cancel the following offer:</p>
            <div className="flex flex-col gap-2 rounded-lg bg-muted p-3">
              <TokenRow
                label="From"
                amount={selectedOffer.amountFrom}
                tokenAddress={selectedOffer.tokenFrom as Address}
              />
              <TokenRow
                label="To"
                amount={selectedOffer.amountTo}
                tokenAddress={selectedOffer.tokenTo as Address}
              />
            </div>
            <p className="text-muted-foreground">
              After cancelling, tokens from the offer will be returned to your
              wallet.
            </p>
          </div>
        )}
        <AlertDialogFooter className="pt-6">
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isPending || !selectedOffer}
            className="flex items-center gap-2"
          >
            {isPending && (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}
            {isPending ? "Processing..." : "Cancel Offer"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
