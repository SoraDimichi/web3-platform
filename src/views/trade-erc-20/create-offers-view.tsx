import { AddressInput } from "@/components/modules/send-token/dialog-add-token/inputs"
import TokenInput from "@/components/modules/send-token/token-input"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Token } from "@/types/token"
import { erc20Abi, type Address } from "viem"
import { useState } from "react"
import { useAccount, useChainId, useWriteContract } from "wagmi"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui"
import { TRADE_CONTRACT } from "@/constants/trade-contract"
import {
  DEFAULT_TOKEN,
  DEFAULT_TOKEN_ADDRESS,
  MAIN_NET_ID,
  MAX_UINT256,
} from "@/constants/tokens"
import { useWriteTradeContractInitiateTrade } from "@/generated/wagmi.gen"
import { CircleCheckBig } from "lucide-react"
import CopyToClipboardButton from "./copy-to-clipboard-button"

const STEPS = ["Approve", "Create", "Share"]

function NewOffer() {
  const [amountFrom, setAmountFrom] = useState("0")
  const [tokenFrom, setTokenFrom] = useState<Token>(DEFAULT_TOKEN)

  const [amountTo, setAmountTo] = useState("0")
  const [tokenTo, setTokenTo] = useState<Token>(DEFAULT_TOKEN)
  const [receiver, setReceiver] = useState<Address>("" as Address)
  const [step, setStep] = useState(0)
  const [error, setError] = useState("")
  const [infiniteApproved, setInfiniteApproved] = useState(false)
  const chainId = useChainId()

  const toggleApprove = () => setInfiniteApproved((previous) => !previous)

  const approveNumber = infiniteApproved
    ? BigInt(Number(amountFrom) * tokenFrom.decimals)
    : MAX_UINT256

  const { writeContractAsync: approve } = useWriteContract()

  const handleApprove = () =>
    approve({
      address: tokenFrom.address,
      abi: erc20Abi,
      functionName: "approve",
      args: [TRADE_CONTRACT.address[chainId], approveNumber],
    })
      .then(() => setStep(1))
      .catch((err) => setError(err.toString()))

  const {
    writeContractAsync: create,
    data: tradeId,
    isSuccess,
  } = useWriteTradeContractInitiateTrade()

  const { status } = useAccount()

  const handleCreate = () =>
    create({
      args: [
        tokenFrom.address,
        tokenTo.address,
        BigInt(Number(amountFrom) * tokenFrom.decimals),
        BigInt(Number(amountTo) * tokenTo.decimals),
        receiver || DEFAULT_TOKEN_ADDRESS,
      ],
    })
      .then(() => setStep(2))
      .catch((err) => setError(err.toString()))

  const isMainnet = chainId === MAIN_NET_ID
  const isConnected = status === "connected"
  const blockedInterface = isMainnet || !isConnected

  return (
    <div
      className={cn(
        "w-[860px] self-center",
        blockedInterface && "pointer-events-none",
      )}
    >
      <div className="mb-2 grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <span className="font-bold text-2xl">New offer</span>
        <span className="justify-self-end">{STEPS[step]}</span>
        <div className="flex items-center gap-2">
          {STEPS.map((key, i) => (
            <div
              key={key}
              className={`h-7 w-7 rounded-full border-2 border-white ${cn(i === step && "border-white bg-white text-black")} flex items-center justify-center font-bold text-lg`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
      {blockedInterface && (
        <h1>
          {isConnected
            ? "This feature works only for Sepolia and Polygon amoy nets"
            : "connect to use interface"}
        </h1>
      )}
      <div className="mx-auto h-[452px] w-full rounded-xl border-2 p-4 font-sans">
        {step === 2 ? (
          isSuccess && (
            <div className="flex h-full flex-col items-center justify-center gap-4">
              <CircleCheckBig className="size-22" />
              <h2>Offer has been created</h2>
              <CopyToClipboardButton
                text={`${window.location.href}/${tradeId?.toString()}`}
              />
            </div>
          )
        ) : (
          <>
            <div className="mb-4 flex gap-8">
              <div className="flex-1">
                <div className="mb-2 font-semibold text-xl">From</div>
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
                <div className="mb-2 font-semibold text-xl">To</div>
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
            <div className="mb-2 flex gap-4">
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
                className="w-full"
                error={error}
                setError={setError}
                value={receiver}
                onChange={setReceiver}
              />
            </div>
            <div className="mb-2 text-sm">
              Service fee 0.01% (0.02 WETH). Receiver will get 98.99 WETH
            </div>
            <div className="mb-4 flex items-center">
              <input
                type="checkbox"
                checked={infiniteApproved}
                onChange={toggleApprove}
                id="infiniteApprove"
              />
              <Label htmlFor="infiniteApprove" className="ml-2 text-base">
                Infinite approve
              </Label>
            </div>
            <div className="mb-4 text-sm">
              To create an offer, you will have to sign two transactions:
              Approve and Create
            </div>
            <div className="mb-2 flex gap-4">
              <Button
                className="flex-1"
                disabled={step === 1}
                onClick={handleApprove}
              >
                Approve Token
              </Button>
              <Button
                onClick={handleCreate}
                className="flex-1"
                disabled={step === 0}
              >
                Create Trade
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default NewOffer
