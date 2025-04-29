import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import addressSchema from "@/lib/schema-address"
import config from "@/lib/wagmi-config"
import type { Token } from "@/types/Token"
import { zodResolver } from "@hookform/resolvers/zod"
import { readContracts } from "@wagmi/core"
import { CircleCheckBig, TriangleAlert } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { type Address, erc20Abi } from "viem"
import { useAccount } from "wagmi"
import { z } from "zod"
import type { Tokens } from "../useLocalTokens"
import getCoingeckoImage from "./get-coingecko-image"
import Amount from "./amount"

const readForFirstStage = async (address: Address) => {
  const a = { address, abi: erc20Abi }
  const names = ["decimals", "name"]
  const contracts = names.map((functionName) => ({ ...a, functionName }))
  return readContracts(config, { contracts }).then((items) => {
    for (const item of items) {
      if (item.error) throw item.error
    }
    return Object.fromEntries(
      items.map((item, i) => [names[i], item.result]),
    ) as { decimals: number; name: string }
  })
}

const readForSecondStage = async (
  addressToken: Address,
  addressUser: Address,
) => {
  const contracts = [
    {
      address: addressToken,
      abi: erc20Abi,
      functionName: "balanceOf",
      args: [addressUser],
    },
    { address: addressToken, abi: erc20Abi, functionName: "symbol" },
  ]
  return readContracts(config, { contracts }).then((items) => {
    for (const item of items) {
      if (item.error) throw item.error
    }
    return Object.fromEntries(
      items.map((item, i) => [contracts[i].functionName, item.result]),
    ) as { symbol: string; balanceOf: bigint }
  })
}

export type State = Token & { balanceOf: bigint }
const DEFAULT_STATE: State = {
  address: "0x0000000000000000000000000000000000000000",
  name: "0x0000000000000000000000000000000000000000",
  symbol: "UNKNWN",
  decimals: 18,
  image: "/bitmap.png",
  balanceOf: BigInt(0),
}

export const addTokenSchema = z.object({ address: addressSchema })

type FormValues = z.infer<typeof addTokenSchema>

type DialogInnerP = DialogAddTokenP & { close: () => void }

function DialogInner({ tokens, activate, add, close }: DialogInnerP) {
  const form = useForm({
    resolver: zodResolver(addTokenSchema),
    defaultValues: { address: "" },
  })
  const [state, setState] = useState({ stage: 0, data: DEFAULT_STATE })

  const { address: addressUser } = useAccount()

  async function onSubmit({ address }: FormValues) {
    try {
      if (state.stage === 0) {
        if (tokens?.[address]) {
          activate({ address, ...tokens[address] })
          return close()
        }

        const { decimals, name } = await readForFirstStage(address)

        return setState((prev) => {
          return {
            stage: prev.stage + 1,
            data: { ...prev.data, address, decimals, name },
          }
        })
      }

      if (state.stage === 1) {
        if (!addressUser) throw Error("No user address provided")
        const [{ image }, { balanceOf, symbol }] = await Promise.all([
          getCoingeckoImage(address),
          readForSecondStage(address, addressUser),
        ])
        return setState((prev) => ({
          stage: prev.stage + 1,
          data: {
            ...prev.data,
            balanceOf,
            symbol,
            ...(image && { image: image.large }),
          },
        }))
      }
    } catch (e: unknown) {
      console.error(e)
      const message =
        e instanceof Error
          ? e.message.length < 40
            ? e.message
            : e.name
          : String(e)
      return form.setError("address", { type: "custom", message })
    }

    if (state.stage === 2) {
      const { balanceOf: _, ...token } = state.data
      activate(token)
      add(token)
      return setState((prev) => ({ ...prev, stage: prev.stage + 1 }))
    }

    close()
    form.reset()
    return setState({ stage: 0, data: DEFAULT_STATE })
  }

  const back = () =>
    setState((prev) => {
      if (prev.stage === 1) {
        return { stage: 0, data: DEFAULT_STATE }
      }

      return { ...prev, stage: prev.stage - 1 }
    })

  return (
    <DialogContent className="size-[540px] p-8">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={`grid grid-rows-[auto_1fr_auto_auto] ${!addressUser ? "pointer-events-none" : ""}`}
        >
          <DialogHeader className="mb-6">
            <DialogTitle>
              {state.stage <= 2 ? "Add a custom token" : "Successful import"}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            {state.stage <= 2 ? (
              <>
                <Alert>
                  <TriangleAlert className="h-4 w-4" />
                  <AlertDescription>
                    Anyone can create a token, including creating fake versions
                    of existing tokens. Be aware of scams and security risks
                  </AlertDescription>
                </Alert>
                {state.stage <= 1 && (
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Token contract address</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="0x50327C6C5A14dCADE707aBAD2e27EB517DF87ab5"
                            {...field}
                            readOnly={state.stage >= 1}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {state.stage === 2 && <Amount {...state.data} />}
              </>
            ) : (
              <div className="flex h-100 flex-col items-center justify-center gap-6">
                <CircleCheckBig className="size-22" />
                <p>
                  <span className="uppercase">{state.data.name}</span> token has
                  been added
                </p>
              </div>
            )}
          </div>
          {state.stage <= 1 && (
            <div className="mb-4 grid grid-cols-4 self-end">
              <div className="col-span-4 mb-6 flex flex-col gap-4">
                <Label htmlFor="name" className="text-right">
                  Token name
                </Label>
                <Input
                  readOnly
                  id="name"
                  value={state.data.name}
                  className="col-span-3 uppercase opacity-50"
                />
              </div>
              <div className="col-span-1 mb-6 flex flex-col gap-4">
                <Label htmlFor="decimals" className="text-right">
                  Token decimal
                </Label>
                <Input
                  readOnly
                  id="decimal"
                  className="col-span-1 opacity-50"
                  value={state.data.decimals}
                />
              </div>
            </div>
          )}
          <DialogFooter className="flex gap-4 self-end">
            {state.stage >= 1 && state.stage <= 2 && (
              <Button
                onClick={back}
                disabled={form.formState.isSubmitting}
                type="button"
                className="flex-1"
              >
                Back
              </Button>
            )}
            <Button
              disabled={form.formState.isSubmitting}
              type="submit"
              className="flex-1"
            >
              {state.stage <= 2 ? "Next" : "Okay"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

type DialogAddTokenP = {
  tokens: Tokens
  activate: (t: Token) => void
  add: (t: Token) => void
}

export function DialogAddToken(p: DialogAddTokenP) {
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

export default DialogInner
