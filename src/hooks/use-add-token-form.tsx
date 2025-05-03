import { readForFirstStage, readForZeroStage } from "@/lib/api/add-token"
import addressSchema from "@/lib/schema-address"
import type { Token, Tokens } from "@/types/token"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import type { Address } from "viem"
import { z } from "zod"

export const addTokenSchema = z.object({ address: addressSchema })
type FormValues = z.infer<typeof addTokenSchema>
export type State = Token & { balanceOf: bigint }
const DEFAULT_STATE: State = {
  address: "0x0000000000000000000000000000000000000000",
  name: "0x0000000000000000000000000000000000000000",
  symbol: "UNKNWN",
  decimals: 18,
  image: "/bitmap.png",
  balanceOf: BigInt(0),
}

const errorHandler = (e: unknown) => {
  console.error(e)
  const message =
    e instanceof Error
      ? e.message.length < 40
        ? e.message
        : e.name
      : String(e)
  return message
}

type UseAddTokenFormP = {
  tokens: Tokens
  activate: (t: Token) => void
  add: (t: Token) => void
  addressUser: Address | undefined
  close: () => void
}

function useAddTokenForm(p: UseAddTokenFormP) {
  const { tokens, activate, add, close, addressUser } = p
  const form = useForm({
    resolver: zodResolver(addTokenSchema),
    defaultValues: { address: "" },
  })
  const [{ stage, data }, setState] = useState({
    stage: 0,
    data: DEFAULT_STATE,
  })

  const reset = () => {
    close()
    form.reset()
    setState({ stage: 0, data: DEFAULT_STATE })
  }

  const handleZeroStage = async (address: Address) => {
    const [addr, meta] = tokens.find(([a]) => a === address) || []
    
    if (addr && meta) {
      activate({ address: addr, ...meta })
      return reset()
    }

    const { decimals, name } = await readForZeroStage(address)
    
    setState((prev) => ({
      stage: prev.stage + 1,
      data: { ...prev.data, address, decimals, name },
    }))
  }

  const handleFirstStage = async (address: Address) => {
    if (!addressUser) throw Error("No user address provided")
    const data = await readForFirstStage(address, addressUser)

    setState((prev) => ({
      stage: prev.stage + 1,
      data: { ...prev.data, ...data },
    }))
  }

  const handleSecondStage = () => {
    const { balanceOf: _, ...token } = data
    activate(token)
    add(token)
    setState((prev) => ({ ...prev, stage: prev.stage + 1 }))
  }

  const stageHandler = () => {
    switch (stage) {
      case 0:
        return handleZeroStage
      case 1:
        return handleFirstStage
      case 2:
        return handleSecondStage
      default:
        return reset
    }
  }

  async function onSubmit({ address }: FormValues) {
    try {
      return stageHandler()(address)
    } catch (e: unknown) {
      return form.setError("address", {
        type: "custom",
        message: errorHandler(e),
      })
    }
  }

  const back = () =>
    setState((prev) => ({
      stage: prev.stage === 1 ? 0 : prev.stage - 1,
      data: prev.stage === 1 ? DEFAULT_STATE : prev.data,
    }))

  return {
    onSubmit: form.handleSubmit(onSubmit),
    back,
    form,
    stage,
    data,
    reset,
  }
}

export default useAddTokenForm
