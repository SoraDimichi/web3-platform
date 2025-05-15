import { DialogContent } from "@/components/ui/dialog"
import type { Address } from "viem"
import type { Token, Tokens } from "@/types/token"
import { type ReactNode, useState } from "react"
import { Stage0 } from "./stage-0"
import { Stage1 } from "./stage-1"
import { Stage2 } from "./stage-2"
import FinalScreen from "./stage-3"

type FormResolverP = {
  children: ReactNode
  tokens: Tokens
  activate: (token: Token) => void
  add: (token: Token) => void
  close: () => void
  stage: number
  setStage: (s: number) => void
}

function FormResolver(p: FormResolverP) {
  const { children, tokens, activate, add, close, stage, setStage } = p
  const [address, setAddress] = useState<Address>("" as Address)

  const stage0 = () => {
    const prev = tokens.get(address)
    if (prev) {
      activate({ address, ...prev })
      return setStage(3)
    }

    return setStage(1)
  }

  const stage1 = () => setStage(2)
  const stage2 = (token: Token) => {
    activate(token)
    add(token)
    setStage(3)
  }

  switch (stage) {
    case 0:
      return (
        <Stage0 address={address} setAddress={setAddress} onClick={stage0} />
      )
    case 1:
      return (
        <Stage1 address={address} onClick={stage1}>
          {children}
        </Stage1>
      )
    case 2:
      return (
        <Stage2 address={address} onClick={stage2}>
          {children}
        </Stage2>
      )
    case 3:
      return (
        <FinalScreen
          name={tokens.get(address)?.name ?? "error"}
          onClick={close}
        />
      )
  }
}

function DialogInner(p: FormResolverP) {
  const { activate, tokens, add, close, children, stage, setStage } = p

  return (
    <DialogContent className="size-[540px] p-8">
      <div className="grid grid-rows-[auto_1fr_auto_auto]">
        <FormResolver
          activate={activate}
          tokens={tokens}
          add={add}
          close={close}
          stage={stage}
          setStage={setStage}
        >
          {children}
        </FormResolver>
      </div>
    </DialogContent>
  )
}

export default DialogInner
