import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import type { Token, Tokens } from "@/types/token"
import { useState } from "react"
import DialogInner from "./dialog-inner"

export type DialogAddTokenP = {
  tokens: Tokens
  activate: (t: Token) => void
  add: (t: Token) => void
}

function DialogAddToken(p: DialogAddTokenP) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="xs">
          + Add a custom token
        </Button>
      </DialogTrigger>
      <DialogInner {...p} close={() => setOpen(false)} />
    </Dialog>
  )
}

export default DialogAddToken
