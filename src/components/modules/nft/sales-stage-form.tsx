import { Button } from "@/components/ui"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { STAGE_OPTIONS } from "@/constants/nft-contract"
import { useWriteNftContract } from "@/generated/wagmi.gen"
import { useUserRoles } from "@/hooks/nft"
import { useSalesStage } from "@/hooks/nft/use-sales-stages"
import { zodResolver } from "@hookform/resolvers/zod"
import { type DefaultValues, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

const salesStageFormSchema = z.object({
  status: z.number(),
})
type SalesStageFormValues = z.infer<typeof salesStageFormSchema>
type DefaultStageFormValues = Partial<DefaultValues<SalesStageFormValues>>

type SalesStageFormProps = {
  title: string
  defaultValues: DefaultStageFormValues
  toggleFunctionName:
    | "toggleAirDrop"
    | "toggleWhiteListSale"
    | "togglePublicSale"
}

export const SalesStageForm = ({
  title,
  defaultValues,
  toggleFunctionName,
}: SalesStageFormProps) => {
  const form = useForm<SalesStageFormValues>({
    resolver: zodResolver(salesStageFormSchema),
    defaultValues: defaultValues,
  })

  const { isSellPhaseManager } = useUserRoles()
  const { refetch, isRefetching } = useSalesStage()
  const { writeContractAsync, isPending } = useWriteNftContract()

  async function onSubmit(data: SalesStageFormValues) {
    try {
      await writeContractAsync({
        functionName: toggleFunctionName,
        args: [data.status],
      })

      toast.success("Stage successfully toggled")
      refetch()
    } catch (error) {
      toast.error("Stage toggle error happened", {
        description: JSON.stringify(error, null, 2),
      })
    }
  }

  const isLoading = isRefetching || isPending

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3">
        <fieldset
          className="w-full space-y-6"
          disabled={!isSellPhaseManager || isLoading}
        >
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="font-bold font-heading text-2xl">
                  {title}
                </FormLabel>
                <FormControl>
                  <RadioGroup
                    className="flex flex-col"
                    defaultValue={field.value.toString()}
                    onValueChange={(v) => {
                      field.onChange(Number(v))
                    }}
                  >
                    {STAGE_OPTIONS.map((option) => (
                      <FormItem
                        key={option.value}
                        className="flex items-center gap-3"
                      >
                        <FormControl>
                          <RadioGroupItem value={option.value.toString()} />
                        </FormControl>
                        <FormLabel className="font-normal">
                          {option.label}
                        </FormLabel>
                      </FormItem>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" variant="secondary" size="sm">
            Save stage
          </Button>
        </fieldset>
      </form>
    </Form>
  )
}
