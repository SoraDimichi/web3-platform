import addressSchema from "@/lib/schema-address"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import type { Token, Tokens } from "@/types/token"
import type { Address } from "viem"
import { errorHandler } from "./error-handler"
import useFirstStage from "./use-first-stage"
import { DEFAULT_STATE } from "./constants"
import useSecondStage from "./use-second-stage"

export type State = Token & { balanceOf: bigint }

export const addTokenSchema = z.object({ address: addressSchema })
type FormValues = z.infer<typeof addTokenSchema>

type UseAddTokenFormProps = {
  tokens: Tokens
  activate: (token: Token) => void
  add: (token: Token) => void
  close: () => void
}

function useAddTokenForm(p: UseAddTokenFormProps) {
  const { tokens, activate, add, close } = p
  const form = useForm({
    resolver: zodResolver(addTokenSchema),
    defaultValues: { address: "" },
  })

  const data = useRef(DEFAULT_STATE)
  const [stage, setStage] = useState(0)

  const firstStageQuery = useFirstStage(
    form.getValues("address") as Address,
    false,
  )
  const secondStageQuery = useSecondStage(
    form.getValues("address") as Address,
    false,
  )

  const reset = () => {
    form.reset()
    data.current = DEFAULT_STATE
    setStage(0)
  }

  const stage0 = (address: Address) => {
    const prev = tokens.get(address)
    if (prev) {
      activate({ address, ...prev })

      data.current = { ...data.current, name: prev.name }
      return setStage(3)
    }

    return firstStageQuery.refetch({ throwOnError: true }).then((result) => {
      data.current = { ...data.current, ...result.data }
      return setStage(1)
    })
  }

  const stage1 = () =>
    secondStageQuery.refetch({ throwOnError: true }).then((result) => {
      data.current = { ...data.current, ...result.data }
      return setStage(2)
    })

  const stage2 = () => {
    const { balanceOf: _, ...token } = data.current

    activate(token)
    add(token)
    setStage(3)
  }

  const stageHandler = [stage0, stage1, stage2, close]

  async function onSubmit({ address }: FormValues) {
    try {
      const result = await stageHandler[stage](address)
      return result
    } catch (e: unknown) {
      return form.setError("address", {
        type: "custom",
        message: errorHandler(e),
      })
    }
  }

  const back = () => {
    setStage((prev) => {
      if (prev === 1) {
        data.current = DEFAULT_STATE
        return 0
      }
      return prev - 1
    })
  }

  return {
    onSubmit: form.handleSubmit(onSubmit),
    back,
    form,
    stage,
    data: data.current,
    reset,
  }
}

export default useAddTokenForm
