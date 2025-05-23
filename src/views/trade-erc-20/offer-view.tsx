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
import { useReadTradeContractGetOfferDetails } from "@/generated/wagmi.gen"
import { parseOfferDetails } from "@/lib/token"
import { cn } from "@/lib/utils"
import { getRouteApi } from "@tanstack/react-router"
import { ArrowRightIcon, FuelIcon } from "lucide-react"

const routeApi = getRouteApi("/trade-erc-20/$offer/")

export function OfferView() {
  const params = routeApi.useParams()

  const { data: offerDetailsRaw } = useReadTradeContractGetOfferDetails({
    args: [BigInt(params.offer)],
  })

  const { tokenFrom, tokenTo, amountFrom, amountTo, optionalTaker } =
    parseOfferDetails(offerDetailsRaw)

  return (
    <section className="container">
      <Card className="m-auto max-w-2xl">
        <CardHeader>
          <CardTitle>Offer ID #{params.offer}</CardTitle>
          <CardDescription>
            You will have to sign 2 transactions: Approval of token & Accept
            Trade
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

          <Separator />

          <div className="my-6 flex items-center gap-2 text-muted-foreground">
            <Checkbox id="infinite-approve" />
            <Label htmlFor="infinite-approve">Infinite approve</Label>
          </div>

          <CardFooter className="flex-col px-0">
            <div className="flex items-center gap-x-2">
              <Button variant="secondary">Approve Token</Button>
              <Button variant="outline" disabled>
                Accept Trade
              </Button>
            </div>

            <div className="my-4 flex w-full items-center justify-center">
              <StepItem active step={1} />
              <Separator className="max-w-4" />
              <StepItem active={false} step={2} />
            </div>

            <div className="flex w-full items-center justify-between text-muted-foreground text-sm">
              <div>Gas Price</div>
              <div className="flex items-center gap-1">
                <FuelIcon className="size-4" /> ~ 11.43 $
              </div>
            </div>
          </CardFooter>
        </CardContent>
      </Card>
    </section>
  )
}

type StepItemProps = {
  step: number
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
