import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { TradeOffer } from "@/types/offer"
import { useEffect, useState } from "react"
import type { Address } from "viem"
import { formatEther } from "viem"
import { useAccount, useChainId, usePublicClient } from "wagmi"
import {
  tradeContractAbi,
  tradeContractAddress,
} from "@/generated/wagmi.gen.ts"
import { TokenRow } from "./token-row"
import { Fuel } from "lucide-react"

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
  const [gasEstimate, setGasEstimate] = useState<string>("...")
  const tradeId = selectedOffer?.tradeID
  const { address: account } = useAccount()

  const chainId = useChainId()
  const publicClient = usePublicClient()

  const fetchGas = async () => {
    if (!account || !tradeId || !publicClient) return

    try {
      const [gasLimitRaw, feeData, ethPriceRes, block] = await Promise.all([
        publicClient.estimateContractGas({
          address:
            tradeContractAddress[chainId as keyof typeof tradeContractAddress],
          abi: tradeContractAbi,
          functionName: "cancelTrade",
          args: [tradeId],
          account,
        }),
        publicClient.estimateFeesPerGas(),
        fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd",
        ).then((res) => res.json()),
        publicClient.getBlock(),
      ])

      const gasLimit = (gasLimitRaw * 12n) / 10n // 12% buffer
      const baseFeePerGas = block.baseFeePerGas ?? 0n
      const effectiveGasPrice = baseFeePerGas + feeData.maxPriorityFeePerGas
      const gasCost = gasLimit * effectiveGasPrice
      const gasEth = Number(formatEther(gasCost))
      const ethUsd = Number(ethPriceRes?.ethereum?.usd ?? 0)
      const gasUsd = (gasEth * ethUsd).toFixed(6)
      setGasEstimate(gasUsd)
    } catch (err) {
      console.error("Gas estimate error:", err)
      setGasEstimate("~")
    }
  }

  useEffect(() => {
    fetchGas()
  }, [account, tradeId, publicClient])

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
            <div className="flex items-center justify-between pt-4 text-sm">
              <span>Gas price</span>
              <span className="flex items-center gap-1">
                <Fuel className="h-4 w-4 text-muted-foreground" />~{" "}
                {isPending ? "..." : gasEstimate} USD
              </span>
            </div>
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
