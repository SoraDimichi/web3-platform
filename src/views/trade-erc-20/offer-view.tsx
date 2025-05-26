import PageLoader from "@/components/layouts/page-loader"
import { RateDisplay, TokenDisplay } from "@/components/modules/token"
import { Button } from "@/components/ui"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import {
  useEstimatedGasFee,
  useOfferActions,
  useOfferDetails,
  useTokenApproval,
} from "@/hooks/offer"
import { cn, getExplorerLink } from "@/lib/utils"
import { getRouteApi } from "@tanstack/react-router"
import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  FuelIcon,
} from "lucide-react"
import { type ReactNode, useEffect } from "react"
import type { Address } from "viem"
import { useChainId } from "wagmi"

const routeApi = getRouteApi("/trade-erc-20/$offer/")

export function OfferView() {
  const params = routeApi.useParams()
  const chainId = useChainId()

  const {
    tokenFrom,
    tokenTo,
    amountFrom,
    amountTo,
    completed,
    detailsLoading,
    isNativeTokenTo,
    isUserOfferOwner,
    optionalTaker,
    isUserCanAcceptOffer,
  } = useOfferDetails(params.offer)

  const {
    step,
    setStep,
    txHash,
    infiniteApprove,
    setInfiniteApprove,
    handleApprove,
    handleAcceptTrade,
  } = useOfferActions({
    chainId,
    tokenTo,
    amountTo,
    offerId: params.offer,
  })

  const { data: approved, isLoading: isApproveLoading } = useTokenApproval({
    requiredAmount: amountTo,
    token: tokenTo,
    enabled: !completed,
  })

  const { gasFeeEth, isGasLoading } = useEstimatedGasFee(BigInt(params.offer))

  useEffect(() => {
    if (approved || isNativeTokenTo) setStep("approved")
  }, [approved, isNativeTokenTo, setStep])

  const cardDescription =
    isUserOfferOwner || !isUserCanAcceptOffer
      ? "Offer exchange details:"
      : "You will have to sign 2 transactions: Approval of token & Accept Trade"

  if (detailsLoading || (isApproveLoading && approved !== undefined)) {
    return <PageLoader />
  }

  if (step === "accepted" || completed)
    return (
      <OfferComplete
        amountFrom={amountFrom}
        amountTo={amountTo}
        chainId={chainId}
        tokenFrom={tokenFrom}
        tokenTo={tokenTo}
        txHash={txHash}
      />
    )

  return (
    <section className="container">
      <Card className="m-auto max-w-2xl">
        <CardHeader>
          <CardTitle>Offer ID #{params.offer}</CardTitle>
          <CardDescription>{cardDescription}</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center gap-x-12">
            <div className="space-y-2">
              <div className="mb-1 font-medium text-muted-foreground text-sm">
                You give
              </div>
              <TokenDisplay
                address={isUserOfferOwner ? tokenFrom : tokenTo}
                amount={isUserOfferOwner ? amountFrom : amountTo}
              />
            </div>

            <ArrowRightIcon className="mt-5" />

            <div className="space-y-2">
              <div className="mb-1 font-medium text-muted-foreground text-sm">
                You get
              </div>
              <TokenDisplay
                address={isUserOfferOwner ? tokenTo : tokenFrom}
                amount={isUserOfferOwner ? amountTo : amountFrom}
              />
            </div>

            <RateDisplay
              address1={tokenFrom}
              address2={tokenTo}
              amount1={amountFrom}
              amount2={amountTo}
            />
          </div>

          {optionalTaker ? (
            <div className="my-6 flex items-center gap-x-4">
              <div className="relative size-12">
                <ArrowRightIcon className="absolute inset-0 m-auto" />
              </div>
              <div className="flex flex-col">
                <div>{optionalTaker}</div>
                <div className="text-muted-foreground text-sm">Receiver</div>
              </div>
            </div>
          ) : null}

          {isUserOfferOwner || !isUserCanAcceptOffer ? null : (
            <>
              <Separator />

              <div className="my-6 flex items-center gap-2 text-muted-foreground">
                <Checkbox
                  id="infinite-approve"
                  disabled={!!approved}
                  onCheckedChange={(v) => {
                    setInfiniteApprove(!!v)
                  }}
                  checked={infiniteApprove}
                />
                <Label htmlFor="infinite-approve">Infinite approve</Label>
              </div>

              <CardFooter className="flex-col px-0">
                <div className="flex items-center gap-x-2">
                  <Button
                    variant="secondary"
                    disabled={step !== "idle"}
                    onClick={handleApprove}
                  >
                    {step === "approving" ? "Approving..." : "Approve Token"}
                  </Button>
                  <Button
                    variant="outline"
                    disabled={step !== "approved"}
                    onClick={handleAcceptTrade}
                  >
                    {step === "accepting" ? "Accepting..." : "Accept Trade"}
                  </Button>
                </div>

                <div className="my-4 flex w-full items-center justify-center">
                  <StepItem
                    active={step === "idle" || step === "approving"}
                    step={
                      step === "approved" || step === "accepting" ? (
                        <CheckIcon className="size-3" />
                      ) : (
                        1
                      )
                    }
                  />
                  <Separator className="max-w-4" />
                  <StepItem
                    active={step === "approved" || step === "accepting"}
                    step={2}
                  />
                </div>

                <div className="flex w-full items-center justify-between text-muted-foreground text-sm">
                  <div>Gas Price</div>
                  <div className="flex items-center gap-1">
                    {isGasLoading ? (
                      <Skeleton className="h-4 w-10" />
                    ) : (
                      <>
                        <FuelIcon className="size-4" /> ~ {gasFeeEth} ETH
                      </>
                    )}
                  </div>
                </div>
              </CardFooter>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

type StepItemProps = {
  step: number | ReactNode
  active: boolean
}
function StepItem({ step, active }: StepItemProps) {
  return (
    <div
      className={cn(
        "flex size-5 shrink-0 flex-col items-center justify-center rounded-full border text-[10px] text-foreground",
        active
          ? "border-transparent bg-primary text-primary-foreground"
          : "bg-transparent",
      )}
    >
      {step}
    </div>
  )
}
type OfferCompleteProps = {
  tokenFrom?: Address
  tokenTo?: Address
  amountFrom?: bigint
  amountTo?: bigint
  txHash?: `0x${string}`
  chainId: number
}

export function OfferComplete({
  tokenFrom,
  tokenTo,
  amountFrom,
  amountTo,
  txHash,
  chainId,
}: OfferCompleteProps) {
  return (
    <section className="container">
      <Card className="m-auto max-w-2xl">
        <CardHeader>
          <CardTitle>Trade Complete</CardTitle>
          <CardDescription>
            {txHash ? "You have successfully exchanged tokens" : ""}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center gap-x-6">
            <TokenDisplay address={tokenFrom} amount={amountFrom} />
            <ArrowRightIcon />
            <TokenDisplay address={tokenTo} amount={amountTo} />
            <RateDisplay
              address1={tokenFrom}
              address2={tokenTo}
              amount1={amountFrom}
              amount2={amountTo}
            />
          </div>

          {txHash ? (
            <>
              <Separator className="my-6" />
              <div className="flex items-center justify-between text-muted-foreground text-sm">
                <span>Transaction</span>
                <a
                  href={getExplorerLink(chainId, txHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  View on Explorer
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>
    </section>
  )
}
