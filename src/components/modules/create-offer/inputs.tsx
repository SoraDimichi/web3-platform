import type { Address } from "viem"
import TokenInput from "../token-input"
import Rate from "./rate"
import { AddressInput } from "../token-input/dialog-add-token/inputs"

export type InputsProps = {
  disabled: boolean
  disabledFrom?: boolean
  setTokenFrom: (address: Address) => void
  setAmountFrom: (amount: bigint) => void
  setTokenTo: (address: Address) => void
  setAmountTo: (amount: bigint) => void
  setOptionalTaker: (address: Address) => void
  setError: (error: string) => void
  error: string
  amountFrom: bigint
  tokenFrom: Address
  amountTo: bigint
  tokenTo: Address
  optionalTaker: Address
}

function Inputs(props: InputsProps) {
  const {
    disabled,
    amountFrom,
    tokenFrom,
    disabledFrom,
    setAmountFrom,
    setTokenFrom,
    amountTo,
    tokenTo,
    setAmountTo,
    setTokenTo,
    error,
    setError,
    optionalTaker,
    setOptionalTaker,
  } = props

  return (
    <>
      <div className="mb-4 flex gap-8">
        <div className="flex-1">
          <div className="mb-2 font-semibold text-xl">From</div>
          <TokenInput
            disabled={disabledFrom || disabled}
            amount={amountFrom}
            token={tokenFrom}
            setAmount={setAmountFrom}
            setToken={setTokenFrom}
          />
        </div>
        <div className="flex-1">
          <div className="mb-2 font-semibold text-xl">To</div>
          <TokenInput
            disabled={disabled}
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
    </>
  )
}

export default Inputs
