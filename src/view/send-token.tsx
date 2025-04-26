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
import { erc20Abi } from "viem"
import { config } from "./config"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

export const addTokenSchema = z
  .object({
    address: z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/, "Invalid Ethereum address"),
    name: z.string().min(1, "required"),
    decimal: z.string().min(1, "required"),
  })
  .required()

export function SendTokenView() {
  const form = useForm<z.infer<typeof addTokenSchema>>({
    resolver: zodResolver(addTokenSchema),
    defaultValues: {
      address: "",
      name: "",
      decimal: "",
    },
  })

  function onSubmit(values: z.infer<typeof addTokenSchema>) {
    // Do something with the form values.
    // ? This will be type-safe and validated.
    console.log(values)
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
                      <FormDescription>
                        This is your public display name.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Token name</FormLabel>
                      <FormControl>
                        <Input placeholder="TRX" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="decimal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Token name</FormLabel>
                      <FormControl>
                        <Input placeholder="6" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
