import { AddressInput } from "@/components/modules/token-input/dialog-add-token/inputs"
import TokenInput from "@/components/modules/token-input"
import { erc20Abi, type Address } from "viem"
import { useEffect, useState } from "react"
import { useAccount, useChainId, useWriteContract } from "wagmi"
import { Button, Spinner } from "@/components/ui"
import { DEFAULT_TOKEN_ADDRESS, MAX_UINT256 } from "@/constants/tokens"
import {
  tradeContractAddress,
  useWriteTradeContractInitiateTrade,
} from "@/generated/wagmi.gen"
import ContainerWithWarning from "./container-with-warning"
import Header from "./header"
import FinalScreen from "./final-screen"
import Rate from "./rate"
import InfiniteApprove from "./infinite-approve"
import { useReadContract } from "wagmi"
import { erc20Abi as abi } from "viem"

type NewOfferProps = {
  amountFrom?: bigint
  tokenFrom?: Address
  amountTo?: bigint
  tokenTo?: Address
  optionalTaker?: Address
}

function useAllowance(address: Address, enabled = false) {
  const { address: addressUser } = useAccount()

  if (!addressUser) {
    return {
      data: null,
      error: Error("No addressUser provided"),
      isError: true,
      isSuccess: false,
      isLoading: false,
    }
  }

  const chainId = useChainId()

  return useReadContract({
    address: address,
    abi,
    functionName: "allowance",
    args: [
      addressUser,
      tradeContractAddress[chainId as keyof typeof tradeContractAddress],
    ],
    query: { enabled },
  })
}

function NewOffer(p: NewOfferProps) {
  const {
    amountFrom: amountFromInitial = 0n,
    tokenFrom: tokenFromInitial = DEFAULT_TOKEN_ADDRESS,
    amountTo: amountToInititial = 0n,
    tokenTo: tokenToInitial = DEFAULT_TOKEN_ADDRESS,
    optionalTaker: optionalTakerInitial = "" as Address,
  } = p

  const [amountFrom, setAmountFrom] = useState(amountFromInitial)
  const [tokenFrom, setTokenFrom] = useState(tokenFromInitial)
  const [amountTo, setAmountTo] = useState(amountToInititial)
  const [tokenTo, setTokenTo] = useState(tokenToInitial)
  const [optionalTaker, setOptionalTaker] =
    useState<Address>(optionalTakerInitial)

  const [step, setStep] = useState(1)
  const [error, setError] = useState("")
  const [infiniteApproved, setInfiniteApproved] = useState(false)
  const chainId = useChainId()

  const { writeContractAsync: approve, status: statusApprove } =
    useWriteContract()

  const handleApprove = () =>
    approve({
      address: tokenFrom,
      abi: erc20Abi,
      functionName: "approve",
      args: [
        tradeContractAddress[chainId as keyof typeof tradeContractAddress],
        infiniteApproved ? MAX_UINT256 : amountFrom,
      ],
    })
      .then(() => setStep(1))
      .catch((err) => setError(err.toString()))

  const isNative = tokenFrom === DEFAULT_TOKEN_ADDRESS
  const { data: allowance, isLoading: isLoadingAllowance } = useAllowance(
    tokenFrom,
    !isNative,
  )

  const isMaxAllowance = allowance === MAX_UINT256
  const skip = isNative || isMaxAllowance

  const {
    writeContractAsync: create,
    data: tradeId,
    status: statusTrade,
  } = useWriteTradeContractInitiateTrade()

  useEffect(() => {
    if (skip) return setStep(1)
    setStep(0)
  }, [skip])

  const args = [
    tokenFrom,
    tokenTo,
    amountFrom,
    amountTo,
    optionalTaker || DEFAULT_TOKEN_ADDRESS,
  ] as const

  const handleCreate = () =>
    create({
      args,
      ...(tokenFrom === DEFAULT_TOKEN_ADDRESS && { value: amountFrom }),
    })
      .then(() => setStep(2))
      .catch((err) => setError(err.toString()))

  const isLoading = statusTrade === "pending" || statusApprove === "pending"

  return (
    <ContainerWithWarning>
      <Header step={step} />
      <div className="mx-auto flex h-[452px] w-full flex-col rounded-xl border-2 p-4 font-sans">
        {step === 2 ? (
          <FinalScreen tradeId={tradeId} />
        ) : (
          <>
            <div className="mb-4 flex gap-8">
              <div className="flex-1">
                <div className="mb-2 font-semibold text-xl">From</div>
                <TokenInput
                  disabled={isLoading}
                  amount={amountFrom}
                  token={tokenFrom}
                  setAmount={setAmountFrom}
                  setToken={setTokenFrom}
                />
              </div>
              <div className="flex-1">
                <div className="mb-2 font-semibold text-xl">To</div>
                <TokenInput
                  disabled={isLoading}
                  amount={amountTo}
                  token={tokenTo}
                  setAmount={setAmountTo}
                  setToken={setTokenTo}
                  noBalance
                />
              </div>
            </div>
            <div>
              <div className="mb-2 flex gap-4">
                <Rate amountFrom={amountFrom} amountTo={amountTo} />
                <AddressInput
                  className="w-full"
                  error={error}
                  setError={setError}
                  value={optionalTaker}
                  onChange={setOptionalTaker}
                />
              </div>
              <div className="mb-2 text-sm">
                Service fee 0.01% (0.02 WETH). Receiver will get 98.99 WETH
              </div>
            </div>
            {isLoadingAllowance ? (
              <Spinner size="large" />
            ) : (
              <>
                {!skip && (
                  <div>
                    <InfiniteApprove
                      infiniteApproved={isMaxAllowance || infiniteApproved}
                      setInfiniteApproved={setInfiniteApproved}
                      disabled={step !== 0}
                    />
                    <div className="mb-4 text-sm">
                      To create an offer, you will have to sign two
                      transactions: Approve and Create
                    </div>
                  </div>
                )}
                <div className="mt-auto mb-2 flex gap-4">
                  {!skip && (
                    <Button
                      className="flex-1"
                      disabled={step === 1 || isLoading}
                      onClick={handleApprove}
                    >
                      Approve Token
                    </Button>
                  )}
                  <Button
                    onClick={handleCreate}
                    className="flex-1"
                    disabled={step === 0 || isLoading}
                  >
                    Create Trade
                  </Button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </ContainerWithWarning>
  )
}

export default NewOffer
