import { Spinner } from "@/components/ui"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"
import { useReadTradeContractFeeBasisPoints } from "@/generated/wagmi.gen"
import useDecimalsERC20 from "@/hooks/use-decimals-erc-20"
import useSymbolERC20 from "@/hooks/use-name-erc-20"
import { parseUnits, formatUnits, type Address } from "viem"

const Fee = ({ amount, tokenFrom }: { amount: bigint; tokenFrom: Address }) => {
  const { data, isLoading: isLoadingFeeBasis } =
    useReadTradeContractFeeBasisPoints({
      query: { staleTime: Number.POSITIVE_INFINITY },
    })
  const isNativeCurrency = tokenFrom !== DEFAULT_TOKEN_ADDRESS
  const { data: decimal, isLoading: isLoadingDecimals } = useDecimalsERC20(
    tokenFrom,
    isNativeCurrency,
  )
  const { data: sym, isLoading: isLoadingSymbol } = useSymbolERC20(
    tokenFrom,
    isNativeCurrency,
  )

  const symbol = sym || "ETH"
  const decimals = decimal || 18
  const amountNumber = Number(formatUnits(amount, decimals))
  const basisPoints = Number(data || 0)
  const feeNumber = (amountNumber * basisPoints) / 100
  const netReceivedNumber = amountNumber - feeNumber

  const fee = parseUnits(feeNumber.toString(), decimals)
  const netReceived = parseUnits(netReceivedNumber.toString(), decimals)

  const isLoading = isLoadingDecimals || isLoadingSymbol || isLoadingFeeBasis

  return (
    <div className="mb-2 h-5 text-sm">
      {isLoading ? (
        <Spinner size="small" />
      ) : (
        `Service fee ${(basisPoints / 100).toFixed(2)}% (${formatUnits(fee, decimals)} ${symbol}). Receiver will get ${formatUnits(netReceived, decimals)} ${symbol}`
      )}
    </div>
  )
}

export default Fee
