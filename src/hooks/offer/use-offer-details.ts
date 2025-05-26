import { useReadTradeContractGetOfferDetails } from "@/generated/wagmi.gen"
import { useTokenManagement } from "@/hooks/useTokenManagement"
import { parseOfferDetails } from "@/lib/token"
import { useAccount, useChainId } from "wagmi"

const EMPTY_OPTIONAL_TAKER_ADDRESS =
  "0x0000000000000000000000000000000000000000"

export function useOfferDetails(offerId: string) {
  const chainId = useChainId()
  const { address: userAddress, chain } = useAccount()
  const { allTokens } = useTokenManagement(chainId)

  const { data: offerDetailsRaw, isLoading: detailsLoading } =
    useReadTradeContractGetOfferDetails({
      args: [BigInt(offerId)],
    })

  const parsed = parseOfferDetails(offerDetailsRaw)

  const {
    tokenFrom,
    tokenTo,
    amountFrom,
    amountTo,
    optionalTaker,
    completed,
    creator,
  } = parsed

  const isUserOfferOwner = creator === userAddress
  const isUserCanAcceptOffer =
    optionalTaker === userAddress ||
    optionalTaker === EMPTY_OPTIONAL_TAKER_ADDRESS

  const tokenToSymbol = tokenTo ? allTokens.get(tokenTo)?.symbol : undefined
  const isNativeTokenTo =
    tokenTo && tokenToSymbol && chain?.nativeCurrency.symbol === tokenToSymbol

  return {
    detailsLoading,
    tokenFrom,
    tokenTo,
    amountFrom,
    amountTo,
    optionalTaker,
    completed,
    creator,
    isUserOfferOwner,
    isNativeTokenTo,
    isUserCanAcceptOffer,
  }
}
