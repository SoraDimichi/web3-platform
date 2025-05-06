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
import type { State } from "@/hooks/use-add-token-form"
import { useAccount } from "wagmi"

type InputsProps = {
  stage: number
  data: State
  form: UseFormReturn<{ address: string }>
}
function Inputs({ stage, data, form }: InputsProps) {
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
      <div className="col-span-4 mb-6 flex flex-col gap-2">
        <Label htmlFor="name" className="text-right">
          Token name
        </Label>
        <Input
          readOnly
          id="name"
          value={data.name}
          className="col-span-3 uppercase opacity-50"
        />
      </div>
      <div className="col-span-1 mb-6 flex flex-col gap-2">
        <Label htmlFor="decimals" className="text-right">
          Token decimal
        </Label>
        <Input
          readOnly
          id="decimal"
          className="col-span-1 opacity-50"
          value={data.decimals}
        />
      </div>
    </fieldset>
  )
}

export default Inputs
