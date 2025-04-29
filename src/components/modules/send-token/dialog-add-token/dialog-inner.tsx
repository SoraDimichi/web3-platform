import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Form } from "@/components/ui/form"
import { useAccount } from "wagmi"
import Amount from "./amount"
import Warning from "./alert"
import useAddTokenForm from "@/hooks/use-add-token-form"
import FinalScreen from "./final-screen"
import type { DialogAddTokenP } from "."
import Inputs from "./inputs"

export type DialogInnerP = DialogAddTokenP & { close: () => void }

function DialogInner(p: DialogInnerP) {
  const { address: addressUser } = useAccount()
  const { form, data, stage, back, onSubmit } = useAddTokenForm({
    ...p,
    addressUser,
  })

  return (
    <DialogContent className="size-[540px] p-8">
      <Form {...form}>
        <form
          onSubmit={onSubmit}
          className={`grid grid-rows-[auto_1fr_auto_auto] ${!addressUser ? "pointer-events-none" : ""}`}
        >
          <DialogHeader className="mb-6">
            <DialogTitle>
              {stage <= 2 ? "Add a custom token" : "Successful import"}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            {stage <= 2 ? (
              <>
                <Warning />
                {stage <= 1 ? (
                  <Inputs data={data} stage={stage} form={form} />
                ) : (
                  <Amount {...data} />
                )}
              </>
            ) : (
              <FinalScreen {...data} />
            )}
          </div>
          <DialogFooter className="flex gap-4 self-end">
            {stage >= 1 && stage <= 2 && (
              <Button
                onClick={back}
                disabled={form.formState.isSubmitting}
                type="button"
                className="flex-1"
              >
                Back
              </Button>
            )}
            <Button
              disabled={form.formState.isSubmitting}
              type="submit"
              className="flex-1"
            >
              {stage <= 2 ? "Next" : "Okay"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default DialogInner
