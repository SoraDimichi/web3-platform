import { DialogFooter } from "@/components/ui/dialog"
import Warning from "./alert"
import Inputs from "./inputs"
import { Next } from "./Buttons"
import type { Address } from "viem"
import { Header } from "./header"
import { useState } from "react"

type Stage0Props = {
  address: Address
  setAddress: (address: Address) => void
  onClick: () => void
}

export function Stage0({ address, setAddress, onClick }: Stage0Props) {
  const [error, setError] = useState("")

  return (
    <>
      <Header>Add a custom token</Header>
      <div className="flex flex-col gap-4">
        <Warning />
        <Inputs
          address={address}
          setAddress={setAddress}
          error={error}
          setError={setError}
        />
      </div>
      <DialogFooter className="flex gap-4 self-end">
        <Next onClick={onClick} disabled={!!error}>
          Next
        </Next>
      </DialogFooter>
    </>
  )
}
