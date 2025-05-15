import { DialogFooter } from "@/components/ui/dialog"
import Warning from "./alert"
import Inputs from "./inputs"
import { Next } from "./Buttons"
import type { Address } from "viem"
import type { ReactNode } from "react"
import { Header } from "./header"

type Stage1Props = {
  address: Address
  children: ReactNode
  onClick: () => void
}

export function Stage1(p: Stage1Props) {
  const { address, children, onClick } = p

  return (
    <>
      <Header>Add a custom token</Header>
      <div className="flex flex-col gap-4">
        <Warning />
        <Inputs address={address} />
      </div>
      <DialogFooter className="flex gap-4 self-end">
        {children}
        <Next onClick={onClick}>Next</Next>
      </DialogFooter>
    </>
  )
}
