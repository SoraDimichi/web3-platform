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
import { zodResolver } from "@hookform/resolvers/zod"
import { type DefaultValues, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

const salesStageFormSchema = z.object({
  stage: z.number(),
})
type SalesStageFormValues = z.infer<typeof salesStageFormSchema>
type DefaultStageFormValues = Partial<DefaultValues<SalesStageFormValues>>

type SalesStageFormProps = {
  title: string
  defaultValues: DefaultStageFormValues
}

export const SalesStageForm = ({
  title,
  defaultValues,
}: SalesStageFormProps) => {
  const form = useForm<SalesStageFormValues>({
    resolver: zodResolver(salesStageFormSchema),
    defaultValues: defaultValues,
  })

  function onSubmit(data: SalesStageFormValues) {
    toast("You submitted the following values", {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
        <FormField
          control={form.control}
          name="stage"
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
      </form>
    </Form>
  )
}
