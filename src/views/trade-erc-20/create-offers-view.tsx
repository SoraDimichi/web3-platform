import { AddressInput } from "@/components/modules/send-token/dialog-add-token/inputs"
import TokenInput from "@/components/modules/send-token/token-input"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PLACEHOLDER_TOKEN } from "@/constants/placeholder-token"
import type { Token } from "@/types/token"
import type { Address } from "viem"
import { useState } from "react"
import { useChainId } from "wagmi"

const steps = [
  { label: "Approve", step: 1 },
  { label: "Create", step: 2 },
  { label: "Share", step: 3 },
]

function NewOffer() {
  const [amountFrom, setAmountFrom] = useState("0")
  const [tokenFrom, setTokenFrom] = useState<Token>(PLACEHOLDER_TOKEN)

  const [amountTo, setAmountTo] = useState("0")
  const [tokenTo, setTokenTo] = useState<Token>(PLACEHOLDER_TOKEN)

  const [receiver, setReceiver] = useState<Address>(
    "0x0000000000000000000000000000000000000000",
  )

  const [error, setError] = useState("")
  const [infiniteApprove, setInfiniteApprove] = useState(false)
  const [approved, setApproved] = useState(false)
  const handleApprove = () => setApproved(true)

  const chainId = useChainId()

  return (
    <div className="w-[860px]">
      <div className="flex justify-between items-start mb-2">
        <span className="text-2xl font-bold">New offer</span>
        <div className="flex gap-2 items-center">
          {steps.map((s, i) => (
            <div
              key={s.step}
              className={`w-7 h-7 rounded-full border-2 ${i === 0 ? "bg-black text-white border-black" : "bg-white border-black"} flex items-center justify-center font-bold text-lg`}
            >
              {s.step}
            </div>
          ))}
        </div>
      </div>
      <div className="border-2 rounded-xl p-4 w-full mx-auto font-sans">
        <div className="flex gap-8 mb-4">
          <div className="flex-1">
            <div className="text-xl font-semibold mb-2">From</div>
            <TokenInput
              chainId={chainId}
              isLoading={false}
              amount={amountFrom}
              setAmount={setAmountFrom}
              token={tokenFrom}
              setToken={setTokenFrom}
            />
          </div>
          <div className="flex-1">
            <div className="text-xl font-semibold mb-2">To</div>
            <TokenInput
              chainId={chainId}
              isLoading={false}
              amount={amountTo}
              setAmount={setAmountTo}
              token={tokenTo}
              setToken={setTokenTo}
            />
          </div>
        </div>
        <div className="flex gap-4 mb-2">
          <div className="col-span-1 mb-6 flex flex-col gap-2">
            <Label htmlFor="rate" className="text-right">
              Rate
            </Label>
            <Input
              readOnly
              id="rate"
              type="number"
              value={
                (Number(amountTo) * tokenTo.decimals) /
                (Number(amountFrom) * tokenFrom.decimals) || 0
              }
              className="col-span-3 uppercase opacity-50 focus:ring-0"
            />
          </div>
          <AddressInput
            error={error}
            setError={setError}
            value={receiver}
            onChange={setReceiver}
          />
        </div>

        <div className="text-sm text-[#444] mb-2">
          Service fee 0.01% (0.02 WETH). Receiver will get 98.99 WETH
        </div>
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            checked={infiniteApprove}
            onChange={(e) => setInfiniteApprove(e.target.checked)}
            id="infiniteApprove"
            className="w-4 h-4 accent-yellow-500"
          />
          <label
            htmlFor="infiniteApprove"
            className="ml-2 text-base text-[#444]"
          >
            Infinite approve
          </label>
        </div>
        <div className="text-sm text-[#444] mb-4">
          To create an offer, you will have to sign two transactions: Approve
          and Create
        </div>
        <div className="flex gap-4 mb-2">
          <button
            className={`flex-1 py-3 rounded-full text-lg font-bold ${approved ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "bg-yellow-400 hover:bg-yellow-300 text-black"}`}
            disabled={approved}
            onClick={handleApprove}
          >
            Approve Token
          </button>
          <button
            className={`flex-1 py-3 rounded-full text-lg font-bold ${approved ? "bg-yellow-400 hover:bg-yellow-300 text-black" : "bg-gray-200 text-gray-500 cursor-not-allowed"}`}
            disabled={!approved}
          >
            Create Trade
          </button>
        </div>
        <div className="flex gap-1 justify-center items-center mt-2">
          <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-lg font-bold">
            û
          </div>
          <div className="h-1 w-12 bg-[#c8dbed]" />
          <div className="w-6 h-6 rounded-full border-2 border-[#c8dbed] flex items-center justify-center text-lg font-bold text-[#888]">
            2
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewOffer
