import CreateOfferView from "@/components/modules/create-offer"
import { Route } from "@/routes/trade-erc-20/create-offer"
import type { Address } from "viem"
import { isAddress } from "viem"

function parseAddress(value: string | undefined): Address | undefined {
  if (!value) return undefined
  return isAddress(value) ? value : undefined
}

function parseBigInt(value: string | undefined): bigint | undefined {
  if (!value) return undefined

  const stringValue = String(value)
  const cleanValue = stringValue.replace(/^"(.*)"$/, "$1")

  try {
    const parsed = BigInt(cleanValue)
    return parsed > 0n ? parsed : undefined
  } catch {
    return undefined
  }
}

export default function CreateOfferPage() {
  const search = Route.useSearch()

  const props = {
    tokenFrom: parseAddress(search.tokenFrom),
    tokenTo: parseAddress(search.tokenTo),
    amountFrom: parseBigInt(search.amountFrom),
    amountTo: parseBigInt(search.amountTo),
    optionalTaker: parseAddress(search.optionalTaker),
  }

  return <CreateOfferView {...props} />
}
