import type { Address } from "viem"
import { useState } from "react"
import { Spinner } from "@/components/ui"
import { DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"
import { maxUint256 } from "viem"
import ContainerWithWarning from "./container-with-warning"
import Header from "./header"
import FinalScreen from "./final-screen"
import { useLayoutEffect } from "@tanstack/react-router"
import Step0 from "./step-0"
import Step1 from "./step-1"
import useAllowance from "@/hooks/use-allowance"

type NewOfferProps = {
  amountFrom?: bigint
  tokenFrom?: Address
  amountTo?: bigint
  tokenTo?: Address
  optionalTaker?: Address
}

function NewOffer(props: NewOfferProps) {
  const { 
    tokenFrom: tokenFromInitial = DEFAULT_TOKEN_ADDRESS, 
    amountFrom: amountFromInitial,
    amountTo: amountToInitial,
    tokenTo: tokenToInitial,
    optionalTaker: optionalTakerInitial,
  } = props
  
  // Безопасно обрабатываем переданные параметры
  const safeProps = {
    amountFrom: amountFromInitial || 0n,
    amountTo: amountToInitial || 0n,
    tokenTo: tokenToInitial || DEFAULT_TOKEN_ADDRESS,
    optionalTaker: optionalTakerInitial || ("" as Address),
  }

  const [tokenFrom, setTokenFrom] = useState(tokenFromInitial)
  const [step, setStep] = useState(1)

  const isNative = tokenFrom === DEFAULT_TOKEN_ADDRESS
  const {
    data: allowance,
    isLoading: isLoadingAllowance,
    error,
  } = useAllowance(tokenFrom, !isNative)

  const isMaxAllowance = allowance === maxUint256
  const skipped = isNative || isMaxAllowance

  useLayoutEffect(() => {
    setStep(skipped ? 1 : 0)
  }, [skipped])

  const incrementStep = () => setStep((prev) => prev + 1)

  return (
    <ContainerWithWarning>
      <Header step={step} />
      <div className="mx-auto flex h-[452px] w-full flex-col rounded-xl border-2 p-4 font-sans">
        {isLoadingAllowance ? (
          <Spinner size="large" className="self-center" />
        ) : (
          <StepResolver
            error={error?.toString() || ""}
            step={step}
            skipped={skipped}
            setTokenFrom={setTokenFrom}
            incrementStep={incrementStep}
            tokenFrom={tokenFrom}
            {...safeProps}
          />
        )}
      </div>
    </ContainerWithWarning>
  )
}

type StepResolverProps = NewOfferProps & {
  setTokenFrom: (token: Address) => void
  tokenFrom: Address
  incrementStep: () => void
  step: number
  skipped: boolean
  error: string
}
function StepResolver(props: StepResolverProps) {
  const {
    amountFrom: amountFromInitial = 0n,
    amountTo: amountToInititial = 0n,
    tokenTo: tokenToInitial = DEFAULT_TOKEN_ADDRESS,
    optionalTaker: optionalTakerInitial = "" as Address,
    error: errorInitial,
    tokenFrom,
    setTokenFrom,
    incrementStep,
    step,
    skipped,
  } = props
  const [amountFrom, setAmountFrom] = useState(amountFromInitial)
  const [amountTo, setAmountTo] = useState(amountToInititial)
  const [tokenTo, setTokenTo] = useState(tokenToInitial)
  const [optionalTaker, setOptionalTaker] =
    useState<Address>(optionalTakerInitial)
  const [error, setError] = useState(errorInitial)
  const [infiniteApproved, setInfiniteApproved] = useState(false)
  const [tradeId, setTradeId] = useState<string | undefined>()

  const common = {
    amountFrom,
    setAmountFrom,
    amountTo,
    incrementStep,
    setAmountTo,
    tokenTo,
    setTokenTo,
    error,
    setError,
    tokenFrom,
    setTokenFrom,
    infiniteApproved,
    optionalTaker,
    setOptionalTaker,
  }

  switch (step) {
    case 0:
      return <Step0 {...common} setInfiniteApproved={setInfiniteApproved} />
    case 1:
      return <Step1 {...common} skipped={skipped} setTradeId={setTradeId} />
    case 2:
      return <FinalScreen tradeId={tradeId} />
  }
}

export default NewOffer
