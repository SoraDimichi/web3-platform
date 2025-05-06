import addressSchema from "@/lib/schema-address"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { readForZeroStage, readForFirstStage } from "@/lib/api/add-token"
import type { Token, Tokens } from "@/types/token"
import type { Address } from "viem"
import { useReadContracts } from "wagmi"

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

type UseAddTokenFormProps = {
  tokens: Tokens
  activate: (token: Token) => void
  add: (token: Token) => void
  addressUser: Address | undefined
  close: () => void
}

function useAddTokenForm(p: UseAddTokenFormProps) {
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
    form.reset()
    setState({ stage: 0, data: DEFAULT_STATE })
  }

  const stage0 = async (address: Address) => {
    const previouslyAddedToken = tokens.get(address)
    if (previouslyAddedToken) {
      activate({ address, ...previouslyAddedToken })
      return setState((prev) => ({
        data: { ...prev.data, name: previouslyAddedToken.name },
        stage: 3,
      }))
    }

    const { decimals, name } = await readForZeroStage(address)

    setState((prev) => ({
      stage: prev.stage + 1,
      data: { ...prev.data, address, decimals, name },
    }))
  }

  const stage1 = async (address: Address) => {
    if (!addressUser) throw Error("No user address provided")
    const data = await readForFirstStage(address, addressUser)

    setState((prev) => ({
      stage: prev.stage + 1,
      data: { ...prev.data, ...data },
    }))
  }

  const stage2 = () => {
    const { balanceOf: _, ...token } = data
    activate(token)
    add(token)
    setState((prev) => ({ ...prev, stage: prev.stage + 1 }))
  }

  const stageHandler = [stage0, stage1, stage2, close]

  async function onSubmit({ address }: FormValues) {
    try {
      return stageHandler[stage](address)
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
