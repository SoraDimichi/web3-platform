import React, { useState } from "react";

const tokens = [
  { symbol: "WETH", balance: 5800, icon: "/weth.svg" },
  { symbol: "USDT", balance: 0, icon: "/usdt.svg" }
];

const steps = [
  { label: "Approve", step: 1 },
  { label: "", step: 2 },
  { label: "", step: 3 }
];

const NewOffer = () => {
  const [fromAmount, setFromAmount] = useState("1");
  const [fromToken] = useState(tokens[0]);
  const [toAmount, setToAmount] = useState("2620");
  const [toToken] = useState(tokens[1]);
  const [rate, setRate] = useState("2620");
  const [receiver, setReceiver] = useState("0x0000000000000000000000000000000000000000");
  const [infiniteApprove, setInfiniteApprove] = useState(false);
  const [approved, setApproved] = useState(false);

  const handleApprove = () => setApproved(true);

  return (
    <div className="bg-[#fff8df] border-2 border-[#c8dbed] rounded-xl p-4 max-w-3xl mx-auto font-sans">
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
      <hr className="border-[#e6e4e4] mb-4" />

      <div className="flex gap-8 mb-4">
        {/* From */}
        <div className="flex-1">
          <div className="text-xl font-semibold mb-2">From</div>
          <div className="bg-white rounded-2xl border border-[#c8dbed] p-4 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="number"
                value={fromAmount}
                onChange={e => setFromAmount(e.target.value)}
                className="text-2xl w-20 bg-transparent border-none outline-none font-semibold"
              />
              <div className="flex items-center gap-2">
                <img src="https://cryptologos.cc/logos/wrapped-ether-weth-logo.png?v=029" alt="WETH" className="w-7 h-7 rounded-full" />
                <span className="font-semibold text-base">{fromToken.symbol}</span>
                <svg width="16" height="16" fill="none" className="ml-1"><path d="M5.5 6L8 8.5L10.5 6" stroke="#222" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-xs text-[#888]">Balance {fromToken.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <button className="ml-2 px-2 py-0.5 bg-gray-100 text-xs rounded font-medium">Max</button>
              <button className="ml-2 px-2 py-0.5 bg-gray-100 text-xs rounded font-medium">+ Add a custom token</button>
            </div>
          </div>
        </div>
        {/* To */}
        <div className="flex-1">
          <div className="text-xl font-semibold mb-2">To</div>
          <div className="bg-white rounded-2xl border border-[#c8dbed] p-4 flex flex-col gap-2 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="number"
                value={toAmount}
                onChange={e => setToAmount(e.target.value)}
                className="text-2xl w-20 bg-transparent border-none outline-none font-semibold"
              />
              <div className="flex items-center gap-2">
                <img src="https://cryptologos.cc/logos/tether-usdt-logo.png?v=029" alt="USDT" className="w-7 h-7 rounded-full" />
                <span className="font-semibold text-base">{toToken.symbol}</span>
                <svg width="16" height="16" fill="none" className="ml-1"><path d="M5.5 6L8 8.5L10.5 6" stroke="#222" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="ml-2 px-2 py-0.5 bg-gray-100 text-xs rounded font-medium">+ Add a custom token</button>
            </div>
          </div>
        </div>
      </div>
      {/* Rate and Receiver */}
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
      {/* Actions */}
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
      {/* Steps at bottom */}
      <div className="flex gap-1 justify-center items-center mt-2">
        <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-lg font-bold">û</div>
        <div className="h-1 w-12 bg-[#c8dbed]" />
        <div className="w-6 h-6 rounded-full border-2 border-[#c8dbed] flex items-center justify-center text-lg font-bold text-[#888]">2</div>
      </div>
    </div>
  );
};

export default NewOffer;
