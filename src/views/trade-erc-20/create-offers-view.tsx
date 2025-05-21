import TokenInput from "@/components/modules/send-token/token-input";
import { PLACEHOLDER_TOKEN } from "@/constants/placeholder-token";
import { Token } from "@/types/token";
import { useState } from "react";
import { useChainId } from "wagmi";

const tokens = [
  { symbol: "WETH", balance: 5800, icon: "/weth.svg" },
  { symbol: "USDT", balance: 0, icon: "/usdt.svg" }
];

const steps = [
  { label: "Approve", step: 1 },
  { label: "", step: 2 },
  { label: "", step: 3 }
];

function NewOffer() {
  const [amountFrom, setAmountFrom] = useState("2620");
  const [tokenFrom, setTokenFrom] = useState<Token>(PLACEHOLDER_TOKEN);

  const [amountTo, setAmountTo] = useState("2620");
  const [tokenTo, setTokenTo] = useState<Token>(PLACEHOLDER_TOKEN);

  const [rate, setRate] = useState("2620");
  const [receiver, setReceiver] = useState("0x0000000000000000000000000000000000000000");
  const [infiniteApprove, setInfiniteApprove] = useState(false);
  const [approved, setApproved] = useState(false);
  const handleApprove = () => setApproved(true);

  const chainId = useChainId();

  return (
    <div className="w-[860px]">
      <div className="flex justify-between items-start mb-2">
        <span className="text-2xl font-bold">New offer</span>
        <div className="flex gap-2 items-center">
          {steps.map((s, i) => (
            <div key={s.step}
              className={`w-7 h-7 rounded-full border-2 ${i === 0 ? "bg-black text-white border-black" : "bg-white border-black"} flex items-center justify-center font-bold text-lg`}>
              {s.step}
            </div>
          ))}
        </div>
      </div>
      <div className="border-2 rounded-xl p-4 w-full mx-auto font-sans">
        <div className="flex gap-8 mb-4">
          <div className="flex-1">
            <div className="text-xl font-semibold mb-2">From</div>
            <TokenInput chainId={chainId} isLoading={false} amount={amountFrom} setAmount={setAmountFrom} token={tokenFrom} setToken={setTokenFrom} />
          </div>
          <div className="flex-1">
            <div className="text-xl font-semibold mb-2">To</div>
            <TokenInput chainId={chainId} isLoading={false} amount={amountTo} setAmount={setAmountTo} token={tokenTo} setToken={setTokenTo} />
          </div>
        </div>
        <div className="flex gap-4 mb-2">
          <input
            type="number"
            value={rate}
            onChange={e => setRate(e.target.value)}
            className="w-32 bg-white border border-[#c8dbed] rounded-full px-4 py-2 text-lg font-semibold focus:outline-none"
          />
          <input
            type="text"
            value={receiver}
            onChange={e => setReceiver(e.target.value)}
            className="flex-1 bg-white border border-[#c8dbed] rounded-full px-4 py-2 text-lg font-medium focus:outline-none"
            placeholder="Receiver"
          />
        </div>

        <div className="text-sm text-[#444] mb-2">
          Service fee 0.01% (0.02 WETH). Receiver will get 98.99 WETH
        </div>
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            checked={infiniteApprove}
            onChange={e => setInfiniteApprove(e.target.checked)}
            id="infiniteApprove"
            className="w-4 h-4 accent-yellow-500"
          />
          <label htmlFor="infiniteApprove" className="ml-2 text-base text-[#444]">Infinite approve</label>
        </div>
        <div className="text-sm text-[#444] mb-4">
          To create an offer, you will have to sign two transactions: Approve and Create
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
          <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-lg font-bold">û</div>
          <div className="h-1 w-12 bg-[#c8dbed]" />
          <div className="w-6 h-6 rounded-full border-2 border-[#c8dbed] flex items-center justify-center text-lg font-bold text-[#888]">2</div>
        </div>
      </div>
    </div>
  );
};

export default NewOffer;
