import { cn } from "@/lib/utils"

const STEPS = ["Approve", "Create", "Share"]

function Header({ step }: { step: number }) {
  return (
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
  )
}

export default Header
