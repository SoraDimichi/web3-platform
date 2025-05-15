import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAccount } from "wagmi"
import type { Address } from "viem"
import AddressInput from "./address-input"
import { PLACEHOLDER_TOKEN } from "@/constants/placeholder-token"
import useDecimalsERC20 from "@/hooks/use-decimals-erc-20"
import useNameERC20 from "@/hooks/use-name-erc-20"

type DisabledInputProps = {
  disabled?: boolean
  address: Address
}

function Decimals({ address, disabled }: DisabledInputProps) {
  const { isLoading, data, error } = useDecimalsERC20(
    address as Address,
    disabled,
  )

  const decimals = data ?? PLACEHOLDER_TOKEN.decimals

  return (
    <div className="col-span-1 mb-6 flex flex-col gap-2">
      <Label htmlFor="decimals" className="text-right">
        {error?.message ?? "Token decimal"}
      </Label>
      <Input
        readOnly
        id="decimals"
        value={isLoading ? "loading..." : decimals?.toString()}
        className="col-span-3 uppercase opacity-50 focus-visible:ring-transparent"
      />
    </div>
  )
}

function Name({ address, disabled }: DisabledInputProps) {
  const { isLoading, data, error } = useNameERC20(address, disabled)

  const name = data ?? PLACEHOLDER_TOKEN.name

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
          className="col-span-3 uppercase opacity-50 focus-visible:ring-transparent"
        />
      </div>
    </>
  )
}

type InputsP = {
  address: Address
  setAddress?: (a: Address) => void
  error?: string
  setError?: (error: string) => void
}
function Inputs(p: InputsP) {
  const { isConnected } = useAccount()
  const { address, setAddress = () => {}, error = "", setError = () => {} } = p
  const disabled = !setAddress

  return (
    <fieldset
      disabled={!isConnected}
      className="mb-6 grid grid-cols-4 self-end"
    >
      <AddressInput
        value={address}
        onChange={(val: Address) => setAddress(val)}
        disabled={disabled}
        error={error}
        setError={setError}
      />
      <Name disabled={disabled} address={address} />
      <Decimals disabled={disabled} address={address} />
    </fieldset>
  )
}

export default Inputs
