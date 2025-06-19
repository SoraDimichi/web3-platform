"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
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
import { Separator } from "@/components/ui/separator"
import { useUserRoles } from "@/hooks/nft"
import { PlusIcon, XIcon } from "lucide-react"
import { isAddress } from "viem"

const whiteListSchema = z
  .object({
    address: z.string().min(3, {
      message: "Wallet address must be at least 3 characters.",
    }),
  })
  .refine(({ address }) => isAddress(address), {
    message: "Invalid wallet address",
    path: ["address"],
  })
type WhiteListFormValues = z.infer<typeof whiteListSchema>

type WhiteListFormProps = {
  title: string
}

export function WhiteListForm({ title }: WhiteListFormProps) {
  const form = useForm<WhiteListFormValues>({
    resolver: zodResolver(whiteListSchema),
    defaultValues: {
      address: "",
    },
  })

  function onSubmit(data: WhiteListFormValues) {
    toast("You submitted the following values", {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
  }

  const { isWhitelistManager } = useUserRoles()

  return (
    <Form {...form}>
      <div className="w-1/2 space-y-8">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-6"
        >
          <h5 className="font-heading text-2xl">
            <span className="font-bold">{title}</span> whitelist
          </h5>

          <fieldset disabled={!isWhitelistManager} className="w-full space-y-6">
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>User address</FormLabel>
                  <FormControl>
                    <Input placeholder="0xabc123..." {...field} />
                  </FormControl>
                  <FormDescription>
                    This user will be added to the whitelist
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              variant="secondary"
              size="sm"
              className="w-24"
            >
              <PlusIcon className="size-4" /> Add
            </Button>
          </fieldset>
        </form>

        <Separator className="opacity-30" />

        <WhiteList />
      </div>
    </Form>
  )
}

const WhiteList = () => {
  const participants = [
    "0x00",
    "0x01",
    "0x02",
    "0x03",
    "0x04",
    "0x05",
    "0x06",
    "0x07",
    "0x08",
    "0x09",
  ]

  const { isWhitelistManager } = useUserRoles()

  return (
    <fieldset className="w-full space-y-3" disabled={!isWhitelistManager}>
      <h5 className="font-medium text-sm">Participants:</h5>

      <ul className="flex max-h-[400px] flex-col gap-y-2 overflow-y-auto pr-2 text-sm">
        {participants.map((p) => (
          <li key={p} className="inline-flex items-center gap-x-2.5">
            <span className="grow">{p}</span>
            <Button
              size="icon"
              className="size-3 shrink-0"
              aria-label="Remove address"
            >
              <XIcon className="size-2" />
            </Button>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}
