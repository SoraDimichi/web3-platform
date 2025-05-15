import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import type { Token, Tokens } from "@/types/token"
import { useState } from "react"
import DialogInner from "./dialog-inner"
import { Back } from "./Buttons"

export type DialogAddTokenProps = {
  tokens: Tokens
  activate: (token: Token) => void
  add: (token: Token) => void
}

function DialogAddToken({ activate, tokens, add }: DialogAddTokenProps) {
  const [open, setOpen] = useState(false)
  const [stage, setStage] = useState(0)

  const close = () => setOpen(false)
  const reset = () => setStage(0)
  const back = () => {
    setStage((prev) => {
      if (prev === 1) return 0
      return prev - 1
    })
  }

  const onOpenChange = (open: boolean) => {
    if (open && stage === 3) reset()
    setOpen(open)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="xs">
          + Add a custom token
        </Button>
      </DialogTrigger>
      <DialogInner
        stage={stage}
        setStage={setStage}
        activate={activate}
        tokens={tokens}
        add={add}
        close={close}
      >
        <Back onClick={back} />
      </DialogInner>
    </Dialog>
  )
}

export default DialogAddToken
