import { Button } from "@/components/ui"
import { DialogFooter } from "@/components/ui/dialog"
import { useAccount } from "wagmi"
import { useIsFetching } from "@tanstack/react-query"

export function useIsLoading() {
  return !!useIsFetching({
    predicate: (query) => query.state.status === "pending",
  })
}

export function Back({ onClick }: { onClick: () => void }) {
  const { isConnected } = useAccount()
  const isSubmitting = useIsLoading()

  return (
    <Button
      onClick={onClick}
      disabled={!isConnected || isSubmitting}
      type="button"
      className="flex-1"
    >
      Back
    </Button>
  )
}

type NextP = { children: string; onClick: () => void }

export function Next({ children, onClick }: NextP) {
  const { isConnected } = useAccount()
  const isSubmitting = useIsLoading()

  return (
    <DialogFooter className="flex gap-4 self-end">
      <Button
        onClick={onClick}
        disabled={!isConnected || isSubmitting}
        className="flex-1"
      >
        {children}
      </Button>
    </DialogFooter>
  )
}
