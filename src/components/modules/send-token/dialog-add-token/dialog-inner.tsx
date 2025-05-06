import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Form } from "@/components/ui/form"
import Amount from "./amount"
import Warning from "./alert"
import Final from "./final-screen"
import Inputs from "./inputs"
import type useAddTokenForm from "@/hooks/use-add-token-form"
import Buttons from "./Buttons"

export type DialogInnerProps = Omit<
  ReturnType<typeof useAddTokenForm>,
  "reset" | "close"
>

function DialogInner(p: DialogInnerProps) {
  const { stage, data, form, onSubmit, back } = p

  return (
    <DialogContent className="size-[540px] p-8">
      <Form {...form}>
        <form
          onSubmit={onSubmit}
          className="grid grid-rows-[auto_1fr_auto_auto]"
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
              <Final {...data} />
            )}
          </div>
          <Buttons
            back={back}
            stage={stage}
            isSubmitting={form.formState.isSubmitting}
          />
        </form>
      </Form>
    </DialogContent>
  )
}

export default DialogInner
