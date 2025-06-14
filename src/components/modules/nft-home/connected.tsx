import { DEFAULT_TOKEN } from "@/constants/tokens"

export function Connected() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#010514] to-background">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="relative flex h-7 w-full items-center overflow-hidden rounded-full bg-gray-800">
          <div
            className="absolute top-0 left-0 h-full bg-gray-500"
            style={{ width: "27%" }}
          />
          <div className="w-full text-center">
            27/100 NFT are already minted
          </div>
        </div>
        <div className="flex items-start justify-between gap-10">
          <div className="container w-64 space-y-4 rounded-lg border border-gray-400 p-6">
            <div className="relative">
              <span className="font-semibold text-2xl">AirDrop</span>
              <span className="-translate-y-1/2 absolute top-1/2 right-0 transform rounded-full bg-blue-400 px-2 py-0.5 text-white text-xs">
                Soon
              </span>
            </div>
            <div className="relative text-gray-400 text-xl">
              Private Presale
              <span className="-translate-y-1/2 absolute top-1/2 right-0 transform rounded-full bg-blue-400 px-2 py-0.5 text-white text-xs">
                Soon
              </span>
            </div>
            <div className="relative text-gray-400 text-xl">
              Public Sale
              <span className="-translate-y-1/2 absolute top-1/2 right-0 transform rounded-full bg-blue-400 px-2 py-0.5 text-white text-xs">
                Soon
              </span>
            </div>
            <div className="text-gray-400 text-xl">My NFTs</div>
          </div>

          <div className="flex-1 space-y-4">
            <h1 className="font-bold text-3xl">
              At this point, no events have been provided; however, updates may
              follow soon.
            </h1>
          </div>

          <div className="w-44 rounded-lg bg-white p-3">
            <div className="rounded bg-blue-500 aspect-square" />
            <div className="mt-2 flex justify-between text-black text-xs">
              <span>#01</span>
              <span className="flex items-center gap-1">
                <span className="text-xs">0.5 ETH</span>
                <span className="w-6 rounded-full bg-blue-200">
                  <img className="" src={DEFAULT_TOKEN.image} alt="ethereum" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
