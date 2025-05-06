import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import type { Token, Tokens } from "@/types/token"
import { useState } from "react"
import DialogInner from "./dialog-inner"
import useAddTokenForm from "@/hooks/use-add-token-form"
import { useAccount } from "wagmi"

export type DialogAddTokenProps = {
  tokens: Tokens
  activate: (token: Token) => void
  add: (token: Token) => void
}

function DialogAddToken({ ...p }: DialogAddTokenProps) {
  const [open, setOpen] = useState(false)
  const { address: addressUser } = useAccount()

  const close = () => {
    setOpen(false)
  }
  const props = useAddTokenForm({ ...p, addressUser, close })

  const onOpenChange = (open: boolean) => {
    if (open && props.stage === 3) props.reset()
    setOpen(open)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="xs">
          + Add a custom token
        </Button>
      </DialogTrigger>
      <DialogInner {...props} />
    </Dialog>
  )
}

export default DialogAddToken
