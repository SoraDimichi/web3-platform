import { DEFAULT_TOKEN } from "@/constants/tokens"

export function AirDrop() {
  return (
    <div className="flex items-start justify-between gap-10">
      <div className="flex-1 space-y-4">
        <h1 className="font-bold text-3xl">
          At this point, no events have been provided; however, updates may
          follow soon.
        </h1>
      </div>
      <div className="w-44 rounded-lg bg-white p-3">
        <div className="aspect-square rounded bg-blue-500" />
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
  )
}
