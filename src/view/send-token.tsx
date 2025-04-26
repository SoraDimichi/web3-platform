import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { z } from "zod"
import { TriangleAlert } from "lucide-react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { readContracts } from "@wagmi/core"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import config from "@/lib/wagmi-config"
import { erc20Abi, type Address } from "viem"
import addressSchema from "@/lib/schema-address"
import { watchAsset } from "@wagmi/core"

const getMeta = async (a: string): Promise<any> => {
  const response = await fetch(
    `https://api.coingecko.com/api/v3/coins/ethereum/contract/${a}`,
  )
  return response.json()
}

const readContract = async (address: Address) => {
  const a = { address, abi: erc20Abi }
  const names = ["name", "symbol", "decimals"]

  return readContracts(config, {
    contracts: names.map((functionName) => ({ ...a, functionName })),
  }).then((items) =>
    Object.fromEntries(
      items
        .filter((item) => item.status)
        .map((item, i) => [names[i], item.result]),
    ),
  )
}

export const addTokenSchema = z.object({ address: addressSchema })

export function SendTokenView() {
  const form = useForm<z.infer<typeof addTokenSchema>>({
    resolver: zodResolver(addTokenSchema) as any,
    defaultValues: { address: undefined },
  })

  async function onSubmit({ address }: z.infer<typeof addTokenSchema>) {
    const { symbol, decimals } = await readContract(address)
    const image = (await getMeta(address)).image.small

    watchAsset(config, {
      type: "ERC20",
      options: {
        address,
        symbol: `${symbol}`,
        decimals: Number(decimals),
        image,
      },
    })
  }

  return (
    <section className="container">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">+ Add a custom token</Button>
        </DialogTrigger>
        <DialogContent className="p-64px sm:max-w-[640px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <DialogHeader>
                <DialogTitle>Add a custom token</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <Alert>
                  <TriangleAlert className="h-4 w-4" />
                  <AlertDescription>
                    Anyone can create a token, including creating fake versions
                    of existing tokens. Be aware of scams and security risks
                  </AlertDescription>
                </Alert>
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
                {/* <FormField */}
                {/*   control={form.control} */}
                {/*   name="name" */}
                {/*   render={({ field }) => ( */}
                {/*     <FormItem> */}
                {/*       <FormLabel>Token name</FormLabel> */}
                {/*       <FormControl> */}
                {/*         <Input placeholder="TRX" {...field} /> */}
                {/*       </FormControl> */}
                {/*       <FormMessage /> */}
                {/*     </FormItem> */}
                {/*   )} */}
                {/* /> */}
                {/* <FormField */}
                {/*   control={form.control} */}
                {/*   name="decimal" */}
                {/*   render={({ field }) => ( */}
                {/*     <FormItem> */}
                {/*       <FormLabel>Token name</FormLabel> */}
                {/*       <FormControl> */}
                {/*         <Input placeholder="6" {...field} /> */}
                {/*       </FormControl> */}
                {/*       <FormMessage /> */}
                {/*     </FormItem> */}
                {/*   )} */}
                {/* /> */}
                {/* <div className="grid grid-cols-1 items-center gap-4"> */}
                {/*   <Label htmlFor="address" className="text-right"></Label> */}
                {/*   <Input */}
                {/*     id="address" */}
                {/*     value="0x50327C6C5A14dCADE707aBAD2e27EB517DF87ab5" */}
                {/*     className="col-span-3" */}
                {/*   /> */}
                {/* </div> */}
                {/* <div className="grid grid-cols-1 items-center gap-4"> */}
                {/*   <Label htmlFor="username" className="text-right"> */}
                {/*     Token name */}
                {/*   </Label> */}
                {/*   <Input id="username" value="TRX" className="col-span-3" /> */}
                {/* </div> */}
              </div>
              <DialogFooter>
                <Button type="submit">Submit</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
