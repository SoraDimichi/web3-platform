import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAccount } from "wagmi"
import {
  useDecimals,
  useName,
} from "@/hooks/use-add-token-form/add-token-hooks"
import type { Address } from "viem"
import { DEFAULT_STATE } from "@/hooks/use-add-token-form/constants"

type DisabledInputProps = {
  disabled?: boolean
  address: Address
}

function Decimals({ address, disabled }: DisabledInputProps) {
  const { isLoading, data, error } = useDecimals(address as Address, disabled)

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

function Name({ address, disabled }: DisabledInputProps) {
  const { isLoading, data, error } = useName(address, disabled)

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

type InputsP = {
  address: Address
  setAddress?: (a: Address) => void
}

function Inputs({ address, setAddress = () => {} }: InputsP) {
  const { isConnected } = useAccount()

  const disabled = !setAddress

  return (
    <fieldset
      disabled={!isConnected}
      className="mb-6 grid grid-cols-4 self-end"
    >
      <div className="col-span-4 flex flex-col">
        <Label>Token contract address</Label>
        <Input
          placeholder="0x50327C6C5A14dCADE707aBAD2e27EB517DF87ab5"
          readOnly={disabled}
          value={address}
          onChange={(e) => setAddress(e.target.value as Address)}
        />
        {/* <div className="mb-4 h-[20px]"> */}
        {/*   <FormMessage /> */}
        {/* </div> */}
      </div>
      <Name disabled={disabled} address={address} />
      <Decimals disabled={disabled} address={address} />
    </fieldset>
  )
}

export default Inputs
