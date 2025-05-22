import TokenInput from "@/components/modules/token-input"
import { Button } from "@/components/ui"
import { Form, FormField } from "@/components/ui/form.tsx"
import { Input } from "@/components/ui/input"
import { DEFAULT_TOKEN } from "@/constants/tokens"
import { useSendToken } from "@/hooks/useSendTokens.ts"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import type { Address } from "viem"
import { useChainId } from "wagmi"
import { type SendTokenFormValues, schema } from "./schema"

function SendTokenInner() {
  const form = useForm<SendTokenFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      to: "" as Address,
      amount: 0n,
      token: DEFAULT_TOKEN.address,
    },
    mode: "all",
  })

  const {
    control,
    setValue,
    watch,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = form

  const amount = watch("amount")
  const to = watch("to")
  const token = watch("token")

  const { send, error } = useSendToken({ to, amount, token })

  const handleSubmitForm = form.handleSubmit(async () => {
    const ok = await send() // isSubmitSuccessful не сработал
    if (ok) {
      reset({
        to: "" as Address,
        amount: 0n,
        token: token,
      })
    }
  })

  const setAmount = (value: bigint) =>
    setValue("amount", value, { shouldValidate: true })

  const setActiveToken = (token: Address) => {
    setValue("token", token, { shouldValidate: true })
  }

  const isButtonDisabled = isSubmitting || !isValid

  const renderErrors = () => (
    <>
      {errors?.to?.message && (
        <p className="mt-1 text-red-500 text-sm">{errors.to.message}</p>
      )}
      {errors?.amount?.message && (
        <p className="mt-1 text-red-500 text-sm">{errors.amount.message}</p>
      )}
      {errors?.token?.message && (
        <p className="mt-1 text-red-500 text-sm">{errors.token.message}</p>
      )}
      {error && <p className="mt-1 text-red-500 text-sm">{error}</p>}
    </>
  )

  return (
    <Form {...form}>
      <form className="justife-center mx-auto flex w-[740px] flex-col items-center gap-4 rounded-xl bg-[#333] p-4">
        <TokenInput
          amount={amount}
          setAmount={setAmount}
          setToken={setActiveToken}
          disabled={isSubmitting}
        />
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
        {renderErrors()}
        <Button
          size="lg"
          variant="outline"
          className="w-[640px]"
          type="button"
          disabled={isButtonDisabled}
          onClick={handleSubmitForm}
        >
          {isSubmitting ? "Sending..." : "Send"}
        </Button>
      </form>
    </Form>
  )
}

function SendToken() {
  const chainId = useChainId()

  return <SendTokenInner key={chainId} />
}

export default SendToken
