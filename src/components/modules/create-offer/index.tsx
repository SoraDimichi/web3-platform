import { AddressInput } from "@/components/modules/token-input/dialog-add-token/inputs"
import TokenInput from "@/components/modules/token-input"
import { erc20Abi, type Address } from "viem"
import { useState } from "react"
import { useChainId, useWriteContract } from "wagmi"
import { Button } from "@/components/ui"
import { TRADE_CONTRACT } from "@/constants/trade-contract"
import { DEFAULT_TOKEN_ADDRESS, MAX_UINT256 } from "@/constants/tokens"
import { useWriteTradeContractInitiateTrade } from "@/generated/wagmi.gen"
import ContainerWithWarning from "./container-with-warning"
import Header from "./header"
import FinalScreen from "./final-screen"
import Rate from "./rate"
import InfiniteApprove from "./infinite-approve"

type NewOfferProps = {
  amountFrom?: bigint
  tokenFrom?: Address
  amountTo?: bigint
  tokenTo?: Address
  optionalTaker?: Address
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

  const [step, setStep] = useState(0)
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
        TRADE_CONTRACT.address[chainId],
        infiniteApproved ? MAX_UINT256 : amountFrom,
      ],
    })
      .then(() => setStep(1))
      .catch((err) => setError(err.toString()))

  const {
    writeContractAsync: create,
    data: tradeId,
    status: statusTrade,
  } = useWriteTradeContractInitiateTrade()

  const handleCreate = () =>
    create({
      args: [
        tokenFrom,
        tokenTo,
        amountFrom,
        amountTo,
        optionalTaker || DEFAULT_TOKEN_ADDRESS,
      ],
    })
      .then(() => setStep(2))
      .catch((err) => setError(err.toString()))

  const isLoading = statusTrade === "pending" || statusApprove === "pending"

  return (
    <ContainerWithWarning>
      <Header step={step} />
      <div className="mx-auto h-[452px] w-full rounded-xl border-2 p-4 font-sans">
        {step === 2 ? (
          <FinalScreen tradeId={Number(tradeId)} />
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
            <InfiniteApprove
              infiniteApproved={infiniteApproved}
              setInfiniteApproved={setInfiniteApproved}
              disabled={step !== 0}
            />
            <div className="mb-4 text-sm">
              To create an offer, you will have to sign two transactions:
              Approve and Create
            </div>
            <div className="mb-2 flex gap-4">
              <Button
                className="flex-1"
                disabled={step === 1 || isLoading}
                onClick={handleApprove}
              >
                Approve Token
              </Button>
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
      </div>
    </ContainerWithWarning>
  )
}

export default NewOffer
