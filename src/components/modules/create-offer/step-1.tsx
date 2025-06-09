import { Button } from "@/components/ui"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"
import { useWriteTradeContractInitiateTrade } from "@/generated/wagmi.gen"
import useAllowance from "@/hooks/use-allowance"
import { useLayoutEffect } from "@tanstack/react-router"
import { ClockIcon } from "lucide-react"
import { useWaitForTransactionReceipt } from "wagmi"
import InfiniteApprove from "./infinite-approve"
import Inputs, { type InputsProps } from "./inputs"

type Step1Props = {
  setTradeId: (id: string) => void
  skipped: boolean
  incrementStep: () => void
  infiniteApproved: boolean
} & Omit<InputsProps, "disabled">

function Step1(props: Step1Props) {
  const {
    tokenFrom,
    tokenTo,
    amountFrom,
    amountTo,
    optionalTaker,
    incrementStep,
    infiniteApproved,
    setTradeId,
    setError,
    error,
    skipped,
  } = props

  const {
    data: allowance,
    isLoading: isLoadingAllowance,
    refetch,
  } = useAllowance(tokenFrom, false)

  const {
    data: hash,
    writeContractAsync: create,
    status: statusTrade,
  } = useWriteTradeContractInitiateTrade()

  const { isLoading: isRecieptLoading, isSuccess } =
    useWaitForTransactionReceipt({ hash, query: { enabled: !!hash } })

  const isNative = tokenFrom === DEFAULT_TOKEN_ADDRESS

  const handleCreate = async () => {
    if (!isNative) await refetch()

    if (isNative || (allowance && allowance >= amountFrom)) {
      create({
        args: [
          tokenFrom,
          tokenTo,
          amountFrom,
          amountTo,
          optionalTaker || DEFAULT_TOKEN_ADDRESS,
        ],
        ...(tokenFrom === DEFAULT_TOKEN_ADDRESS && { value: amountFrom }),
      }).catch((err) => setError(err.toString()))
    }
  }

  useLayoutEffect(() => {
    if (!isSuccess) return
    setTradeId(String(hash))
    incrementStep()
  })

  const isLoading =
    statusTrade === "pending" || isRecieptLoading || isLoadingAllowance

  const approvedSpecificAmount = !skipped && !infiniteApproved

  return (
    <>
      <Inputs
        {...props}
        disabled={isLoading}
        disabledFrom={approvedSpecificAmount}
      />
      {!skipped && (
        <>
          <InfiniteApprove infiniteApproved={infiniteApproved} disabled />
          <div className="mb-4 text-sm">
            To create an offer, you will have to sign two transactions: Approve
            and Create
          </div>
        </>
      )}
      <div className="mt-auto mb-2 flex gap-4">
        {!skipped && (
          <Button className="flex-1" disabled>
            Approve Token
          </Button>
        )}
        <Button
          onClick={handleCreate}
          className="flex-1"
          disabled={isLoading || !!error}
        >
          {isLoading && <ClockIcon className="h-4 w-4 animate-spin" />}
          Create Trade
        </Button>
      </div>
    </>
  )
}

export default Step1
