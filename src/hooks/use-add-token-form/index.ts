import addressSchema from "@/lib/schema-address"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import type { Token, Tokens } from "@/types/token"
import type { Address } from "viem"
import { errorHandler } from "./error-handler"
import useReadForFirstStage from "./use-read-for-first-stage"
import useReadForSecondStage, {
  DEFAULT_IMAGE_PATH,
} from "./use-read-for-second-stage"
import { useChainId } from "wagmi"

export type State = Token & { balanceOf: bigint }

export const DEFAULT_STATE: State = {
  address: "0x0000000000000000000000000000000000000000",
  name: "0x0000000000000000000000000000000000000000",
  symbol: "UNKNWN",
  decimals: 18,
  image: DEFAULT_IMAGE_PATH,
  balanceOf: BigInt(0),
}

export const addTokenSchema = z.object({ address: addressSchema })
type FormValues = z.infer<typeof addTokenSchema>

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

  const chainId = useChainId()

  const readForFirstStage = useReadForFirstStage()

  const reset = () => {
    form.reset()
    setState({ stage: 0, data: DEFAULT_STATE })
  }

  const stage0 = (address: Address) => {
    const prev = tokens.get(address)
    if (prev) {
      activate({ address, ...prev })
      return setState((prevState) => ({
        stage: 3,
        data: { ...prevState.data, name: prev.name },
      }))
    }

    return readForFirstStage(address).then(({ decimals, name }) =>
      setState((prevState) => ({
        stage: prevState.stage + 1,
        data: { ...prevState.data, address, decimals, name },
      })),
    )
  }

  const readForSecondStage = useReadForSecondStage()
  const stage1 = async (address: Address) => {
    if (!addressUser) throw Error("No user address provided")

    return readForSecondStage(address, addressUser).then((response) =>
      setState((prevState) => ({
        stage: prevState.stage + 1,
        data: { ...prevState.data, ...response },
      })),
    )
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
      const result = await stageHandler[stage](address)
      return result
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
