import type { Dispatch, SetStateAction } from "react"
import type { InputsProps } from "./inputs"
import { erc20Abi, maxUint256 } from "viem"
import { useChainId, useWriteContract } from "wagmi"
import { tradeContractAddress } from "@/generated/wagmi.gen"
import Inputs from "./inputs"
import InfiniteApprove from "./infinite-approve"
import { Button } from "@/components/ui"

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
  const { writeContractAsync: approve, status: statusApprove } =
    useWriteContract()

  const chainId = useChainId()
  const handleApprove = () =>
    approve({
      address: tokenFrom,
      abi: erc20Abi,
      functionName: "approve",
      args: [
        tradeContractAddress[chainId as keyof typeof tradeContractAddress],
        infiniteApproved ? maxUint256 : amountFrom,
      ],
    })
      .then(incrementStep)
      .catch((err) => setError(err.toString()))

  const isLoading = statusApprove === "pending"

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
