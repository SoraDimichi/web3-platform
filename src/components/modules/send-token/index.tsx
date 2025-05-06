import TokenInput, {
  type TokenInputProps,
} from "@/components/modules/send-token/token-input"
import { Button } from "@/components/ui"
import { FormField } from "@/components/ui/form.tsx"
import { Input } from "@/components/ui/input"
import {
  DEFAULT_TOKEN,
  DEFAULT_TOKEN_ADDRESS,
  MAIN_NET_ID,
  TOKENS_MAP,
} from "@/constants/tokens"
import useLocalTokens from "@/hooks/use-local-tokens"
import { useSendToken } from "@/hooks/useSendTokens.ts"
import type { Token, Tokens } from "@/types/token"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Form, useForm } from "react-hook-form"
import { type Address, formatUnits } from "viem"
import { useAccount, useBalance } from "wagmi"
import { schema } from "./schema"

function SendToken() {
  const { address: paymentAddress, chain } = useAccount()

  const chainId = chain?.id ?? MAIN_NET_ID

  const [active, activate] = useState<Token>(DEFAULT_TOKEN)
  const [local, add, del] = useLocalTokens()

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { to: "", amount: "" },
    mode: "onTouched",
  })

  const {
    control,
    setValue,
    watch,
    reset,
    formState: { errors, isValid, isSubmitting, isSubmitSuccessful },
  } = form

  const amount = watch("amount")
  const to = watch("to")

  const { send, error } = useSendToken({
    to: to as Address,
    amount,
    token: active,
  })

  const { data: balance, refetch } = useBalance({
    address: paymentAddress,
    ...(active.address !== DEFAULT_TOKEN_ADDRESS
      ? { token: active.address }
      : {}),
    chainId,
  })

  const handleSubmitForm = async () => {
    await send()
    await refetch()
    if (isSubmitSuccessful) {
      reset()
    }
  }

  const remove = (address: Address) => {
    if (active.address === address) activate(DEFAULT_TOKEN)
    del(address)
  }

  const basic = TOKENS_MAP[chainId]

  const all: Tokens = new Map([...basic.entries(), ...local.entries()])

  const formattedBalance = formatUnits(
    balance?.value ?? 0n,
    balance?.decimals ?? 18,
  )
  const formatted = Number(formattedBalance).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })

  const tokenInputProps: TokenInputProps = {
    amount,
    setAmount: (value) => setValue("amount", value, { shouldValidate: true }),
    active,
    activate,
    remove,
    formattedBalance,
    formatted,
    local,
    all,
    add,
    basic,
  }

  const isButtonDisabled = isSubmitting || !isValid

  return (
    <Form
      {...form}
      onSubmit={handleSubmitForm}
      className="justife-center mx-auto flex w-[740px] flex-col items-center gap-4 rounded-xl bg-[#333] p-4"
    >
      <TokenInput {...tokenInputProps} />
      <FormField
        control={control}
        name="to"
        render={({ field }) => (
          <div className="w-[640px] rounded-xl bg-[#515151]">
            <Input
              placeholder="0x0000000000000000000000000000000000000000"
              {...field}
            />
          </div>
        )}
      />
      {errors?.to?.message && (
        <p className="mt-1 text-red-500 text-sm">{errors.to.message}</p>
      )}
      {errors?.amount?.message && (
        <p className="mt-1 text-red-500 text-sm">{errors.amount.message}</p>
      )}
      {error && <p className="mt-1 text-red-500 text-sm">{error}</p>}
      <Button
        size="lg"
        variant="outline"
        className="w-[640px]"
        type="submit"
        disabled={isButtonDisabled}
      >
        {isSubmitting ? "Sending..." : "Send"}
      </Button>
    </Form>
  )
}

export default SendToken
