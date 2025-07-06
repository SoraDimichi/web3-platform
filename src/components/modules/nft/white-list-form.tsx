import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Spinner } from "@/components/ui"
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
import { useFetchMerkleRoot } from "@/hooks/ipfs"
import { useManageWhitelist, useUserRoles } from "@/hooks/nft"
import { PlusIcon, XIcon } from "lucide-react"
import { type Address, isAddress } from "viem"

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
      address: "0xd488eA02A4A0D19069ff342F89Fb75117f6793a0",
    },
  })

  const { addUserToWhitelist } = useManageWhitelist()

  async function onSubmit(data: WhiteListFormValues) {
    if (!isAddress(data.address)) return

    try {
      await addUserToWhitelist(data.address)
      toast.success("User successfully added")
    } catch (error) {
      console.error(error)
      toast.error("Couldn't add user")
      throw "Error while adding user to Airdrop"
    }
  }

  const { isWhitelistManager } = useUserRoles()

  const anyPending = false

  return (
    <Form {...form}>
      <div className="w-1/2 space-y-8 overflow-hidden">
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
              {anyPending ? (
                <Spinner />
              ) : (
                <>
                  <PlusIcon className="size-4" /> Add
                </>
              )}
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
  const { isWhitelistManager } = useUserRoles()

  const { proofs } = useFetchMerkleRoot()
  const participants = proofs?.airdrop?.map((entry) => entry.address)

  const { removeUserFromWhitelist, updatePending } = useManageWhitelist()
  const handleRemoveAddress = async (address: Address) => {
    try {
      await removeUserFromWhitelist(address)
      toast.success("Address successfully removed")
    } catch (error) {
      toast.error("Some error happened while removing user")
      console.error(error)
      throw "Cannot remove this address"
    }
  }

  return (
    <fieldset className="space-y-3" disabled={!isWhitelistManager}>
      <h5 className="font-medium text-sm">Participants:</h5>

      <ul className="flex max-h-[400px] max-w-full flex-col gap-y-2 overflow-y-auto pr-2 text-sm">
        {participants?.map((p) => (
          <li key={p} className="inline-flex items-center gap-x-2.5 truncate">
            <div className="w-full max-w-1/2 grow truncate">{p}</div>
            <Button
              size="icon"
              className="size-3 shrink-0 cursor-pointer"
              aria-label="Remove address"
              onClick={() => {
                handleRemoveAddress(p)
              }}
            >
              {updatePending ? (
                <Spinner className="size-2" />
              ) : (
                <XIcon className="size-2" />
              )}
            </Button>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}
