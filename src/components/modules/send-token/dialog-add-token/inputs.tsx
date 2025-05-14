import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import type { UseFormReturn } from "react-hook-form"
import { useAccount } from "wagmi"
import {
  useDecimals,
  useName,
} from "@/hooks/use-add-token-form/add-token-hooks"
import type { Address } from "viem"
import { DEFAULT_STATE } from "@/hooks/use-add-token-form/constants"

type InputsProps = {
  stage: number
  form: UseFormReturn<{ address: string }>
}

function Decimals({ form, stage }: InputsProps) {
  const { address } = form.watch()
  const { isLoading, data, error } = useDecimals(
    address as Address,
    stage === 1,
  )

  const decimals = data ?? DEFAULT_STATE.decimals

  return (
    <div className="col-span-1 mb-6 flex flex-col gap-2">
      <Label htmlFor="decimals" className="text-right">
        {error?.message ?? "Token decimal"}
      </Label>
      <Input
        readOnly
        id="decimals"
        value={isLoading ? "loading..." : decimals?.toString()}
        className="col-span-1 opacity-50"
      />
    </div>
  )
}

function Name({ form, stage }: InputsProps) {
  const { address } = form.watch()
  const { isLoading, data, error } = useName(address as Address, stage === 1)

  const name = data ?? DEFAULT_STATE.name

  return (
    <>
      <div className="col-span-4 mb-6 flex flex-col gap-2">
        <Label htmlFor="name" className="text-right">
          {error?.message ?? "Token name"}
        </Label>
        <Input
          readOnly
          id="name"
          value={isLoading ? "loading..." : name?.toString()}
          className="col-span-3 uppercase opacity-50"
        />
      </div>
    </>
  )
}

function Inputs({ stage, form }: InputsProps) {
  const { isConnected } = useAccount()
  return (
    <fieldset
      disabled={!isConnected}
      className="mb-6 grid grid-cols-4 self-end"
    >
      <FormField
        control={form.control}
        name="address"
        render={({ field }) => (
          <FormItem className="col-span-4 flex flex-col">
            <FormLabel>Token contract address</FormLabel>
            <FormControl>
              <Input
                placeholder="0x50327C6C5A14dCADE707aBAD2e27EB517DF87ab5"
                {...field}
                readOnly={stage === 1}
              />
            </FormControl>
            <div className="mb-4 h-[20px]">
              <FormMessage />
            </div>
          </FormItem>
        )}
      />
      <Name stage={stage} form={form} />
      <Decimals stage={stage} form={form} />
    </fieldset>
  )
}

export default Inputs
