import type { Dispatch, SetStateAction } from "react"
import type { InputsProps } from "./inputs"
import { erc20Abi, maxUint256 } from "viem"
import { useWaitForTransactionReceipt, useWriteContract } from "wagmi"
import Inputs from "./inputs"
import InfiniteApprove from "./infinite-approve"
import { Button } from "@/components/ui"
import { ClockIcon } from "lucide-react"
import { useLayoutEffect } from "@tanstack/react-router"
import { useChainId } from "wagmi"
import { tradeContractAddress } from "@/generated/wagmi.gen"
import useAllowance from "@/hooks/use-allowance"

type Step0Props = {
  incrementStep: () => void
  infiniteApproved: boolean
  setInfiniteApproved: Dispatch<SetStateAction<boolean>>
} & Omit<InputsProps, "disabled">

function Step0(props: Step0Props) {
  const {
    tokenFrom,
    amountFrom,
    incrementStep,
    setError,
    error,
    infiniteApproved,
    setInfiniteApproved,
  } = props
  const {
    data: hash,
    writeContractAsync: approve,
    status: statusApprove,
  } = useWriteContract()

  const { isLoading: isLoadingAllowance, refetch: checkAllowance } =
    useAllowance(tokenFrom, false)

  const chainId = useChainId()

  const handleApprove = async () => {
    try {
      const { data: allowance } = await checkAllowance({ throwOnError: true })

      if (typeof allowance !== "bigint") return
      if (!infiniteApproved && allowance >= amountFrom) return incrementStep()
      const strictAllowance = amountFrom - allowance

      return approve({
        address: tokenFrom,
        abi: erc20Abi,
        functionName: "approve",
        args: [
          tradeContractAddress[chainId as keyof typeof tradeContractAddress],
          infiniteApproved ? maxUint256 : strictAllowance,
        ],
      })
    } catch (e: unknown) {
      setError(String(e))
    }
  }

  const { isLoading: isRecieptLoading, isSuccess } =
    useWaitForTransactionReceipt({ hash, query: { enabled: !!hash } })

  useLayoutEffect(() => {
    if (!isSuccess) return
    incrementStep()
  })

  const isLoading =
    statusApprove === "pending" || isLoadingAllowance || isRecieptLoading

  return (
    <>
      <Inputs {...props} disabled={isLoading} />
      <div>
        <InfiniteApprove
          disabled={isLoading}
          infiniteApproved={infiniteApproved}
          setInfiniteApproved={setInfiniteApproved}
        />
        <div className="mb-4 text-sm">
          To create an offer, you will have to sign two transactions: Approve
          and Create
        </div>
      </div>
      <div className="mt-auto mb-2 flex gap-4">
        <Button
          className="flex-1"
          disabled={isLoading || !!error}
          onClick={handleApprove}
        >
          {isLoading && <ClockIcon className="h-4 w-4 animate-spin" />}
          Approve Token
        </Button>
        <Button className="flex-1" disabled={true}>
          Create Trade
        </Button>
      </div>
    </>
  )
}

export default Step0
