import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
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
import { zodResolver } from "@hookform/resolvers/zod"
import { readContracts } from "@wagmi/core"
import { CircleCheckBig, TriangleAlert } from "lucide-react"
// import { watchAsset } from "@wagmi/core"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { type Address, erc20Abi } from "viem"
import { useAccount } from "wagmi"
import { z } from "zod"

type CoingeckoImage = {
  image: { small: string; large: string; thumb: string }
}

const getCoingeckoImage = async (a: string): Promise<CoingeckoImage> => {
  return fetch(`https://api.coingecko.com/api/v3/coins/ethereum/contract/${a}`)
    .then((res) => res.json())
    .catch(() => ({
      image: {
        small: undefined,
        large: undefined,
        thumb: undefined,
      },
    }))
}

const readTokenContract = async (address: Address) => {
  const a = { address, abi: erc20Abi }
  const names = ["symbol", "decimals", "name"]
  const contracts = names.map((functionName) => ({ ...a, functionName }))
  return readContracts(config, { contracts }).then((items) => {
    for (const item of items) {
      if (item.status === "failure") {
        throw Error("not enough data to add token")
      }
    }
    return Object.fromEntries(
      items.map((item, i) => [names[i], item.result]),
    ) as { symbol: string; decimals: number; name: string }
  })
}
const readUserBalance = async (addressUser: Address, addressToken: Address) =>
  readContracts(config, {
    contracts: [
      {
        address: addressToken,
        abi: erc20Abi,
        functionName: "balanceOf",
        args: [addressUser],
      },
    ],
  }).then(([{ result }]) => result)

const DEFAULT = {
  address: "0x0000000000000000000000000000000000000000",
  name: "0x0000000000000000000000000000000000000000",
  symbol: "UNKNWN",
  decimals: 18,
  image: "/bitmap.png",
  balance: BigInt(0),
}

export const addTokenSchema = z.object({ address: addressSchema })
type FormValues = z.infer<typeof addTokenSchema>

export function SendTokenView() {
  const form = useForm({
    resolver: zodResolver(addTokenSchema),
    defaultValues: { address: "" },
  })
  const [state, setState] = useState({
    stage: 0,
    data: DEFAULT,
  })
  const { address: addressUser } = useAccount()

  if (!addressUser) return null

  async function onSubmit({ address }: FormValues) {
    if (state.stage === 0) {
      const { symbol, decimals, name } = await readTokenContract(address)

      return setState((prev) => {
        return {
          stage: prev.stage + 1,
          data: { ...prev.data, address, symbol, decimals, name },
        }
      })
    }

    if (state.stage === 1) {
      const [{ image }, balance] = await Promise.all([
        getCoingeckoImage(address),
        readUserBalance(addressUser, address),
      ])

      return setState((prev) => ({
        stage: prev.stage + 1,
        data: {
          ...prev.data,
          ...(image && { image: image.large }),
          ...(balance && { balance }),
        },
      }))
    }

    return setState((prev) => ({ ...prev, stage: prev.stage + 1 }))
  }

  const back = () =>
    setState((prev) => {
      if (prev.stage === 1) {
        return { stage: 0, data: DEFAULT }
      }

      return { ...prev, stage: prev.stage - 1 }
    })

  return (
    <section className="container">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">+ Add a custom token</Button>
        </DialogTrigger>
        <DialogContent className="p-8 sm:h-[540px] sm:w-[540px]">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-rows-[auto_1fr_auto_auto]"
            >
              <DialogHeader className="mb-6">
                <DialogTitle>
                  {state.stage <= 2
                    ? "Add a custom token"
                    : "Successful import"}
                </DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                {state.stage <= 2 ? (
                  <>
                    <Alert>
                      <TriangleAlert className="h-4 w-4" />
                      <AlertDescription>
                        Anyone can create a token, including creating fake
                        versions of existing tokens. Be aware of scams and
                        security risks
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
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    {state.stage === 2 && (
                      <div className="grid grid-cols-[min-content_1fr] gap-x-1">
                        <Avatar className="row-span-2 size-12">
                          <AvatarImage
                            src={state.data.image}
                            className="bg-black"
                          />
                        </Avatar>
                        <p className="col-start-2 text-xl">{state.data.name}</p>
                        <p className="col-start-2 text-muted-foreground text-sm">{`${state.data.balance.toString()} ${state.data.symbol}`}</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex h-100 flex-col items-center justify-center gap-6">
                    <CircleCheckBig className="size-26" />
                    <div>{`${state.data.name} token has been added`}</div>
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
                  <Button onClick={back} type="button" className="flex-1">
                    Back
                  </Button>
                )}
                {state.stage <= 2 ? (
                  <Button type="submit" className="flex-1">
                    Next
                  </Button>
                ) : (
                  <DialogClose asChild className="flex-1">
                    <Button
                      onClick={() => setState({ stage: 0, data: DEFAULT })}
                      type="button"
                    >
                      Okay
                    </Button>
                  </DialogClose>
                )}
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
