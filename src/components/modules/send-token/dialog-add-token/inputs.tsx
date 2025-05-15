import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type useDecimalsERC20 from "@/hooks/use-decimals-erc-20"
import type useNameERC20 from "@/hooks/use-name-erc-20"
import type { Address } from "viem"
import { PLACEHOLDER_TOKEN } from "@/constants/placeholder-token"
import addressSchema from "@/lib/schema-address"
import { useState } from "react"

export function Decimals(p: ReturnType<typeof useDecimalsERC20>) {
  const decimals = p.data ?? PLACEHOLDER_TOKEN.decimals

  return (
    <div className="col-span-1 mb-6 flex flex-col gap-2">
      <Label htmlFor="decimals" className="text-right">
        Token decimal
      </Label>
      <Input
        readOnly
        id="decimals"
        value={p.isLoading ? "loading..." : decimals?.toString()}
        className="col-span-3 uppercase opacity-50 focus:ring-0"
      />
    </div>
  )
}

export function Name(p: ReturnType<typeof useNameERC20>) {
  const name = p.data ?? PLACEHOLDER_TOKEN.name

  return (
    <>
      <div className="col-span-4 mb-6 flex flex-col gap-2">
        <Label htmlFor="name" className="text-right">
          Token name
        </Label>
        <Input
          readOnly
          id="name"
          value={p.isLoading ? "loading..." : name?.toString()}
          className="col-span-3 uppercase opacity-50 focus:ring-0"
        />
      </div>
    </>
  )
}

type AddressInputProps = {
  value: Address
  onChange: (value: Address) => void
  error: string
  setError: (error: string) => void
}
export const AddressInput = (p: AddressInputProps) => {
  const { value, onChange, error, setError } = p

  const [touched, setTouched] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value
    onChange(nextValue as Address)
    if (!addressSchema.safeParse(nextValue).success) {
      setError("Invalid address")
    } else {
      setError("")
    }
  }

  const handleBlur = () => {
    setTouched(true)
    if (!addressSchema.safeParse(value).success) {
      setError("Invalid address")
    } else {
      setError("")
    }
  }

  return (
    <div className="col-span-4 mb-3 flex flex-col">
      <Label className="mb-2">Token contract address</Label>
      <Input
        className={`border ${error && touched ? "border-red-500" : "border-gray-300"} rounded px-3 py-2`}
        placeholder="0x50327C6C5A14dCADE707aBAD2e27EB517DF87ab5"
        value={value}
        onBlur={handleBlur}
        onChange={handleChange}
      />
      {error && touched ? (
        <div className="h-5 text-red-500 text-sm whitespace-nowrap overflow-hidden text-ellipsis">
          {error}
        </div>
      ) : (
        <div className="h-5" />
      )}
    </div>
  )
}
