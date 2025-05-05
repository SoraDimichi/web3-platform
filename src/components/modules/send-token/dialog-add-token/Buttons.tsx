import { Button } from "@/components/ui"
import { DialogFooter } from "@/components/ui/dialog"
import type { DialogInnerProps } from "./dialog-inner"
import { useAccount } from "wagmi"

type ButtonsProps = Pick<DialogInnerProps, "form" | "back" | "stage">

function Buttons({ form, back, stage }: ButtonsProps) {
  const { isConnected } = useAccount()

  return (
    <DialogFooter className="flex gap-4 self-end">
      {(stage === 1 || stage === 2) && (
        <Button
          onClick={back}
          disabled={!isConnected || form.formState.isSubmitting}
          type="button"
          className="flex-1"
        >
          Back
        </Button>
      )}
      <Button
        disabled={!isConnected || form.formState.isSubmitting}
        type="submit"
        className="flex-1"
      >
        {stage <= 2 ? "Next" : "Okay"}
      </Button>
    </DialogFooter>
  )
}

export default Buttons
