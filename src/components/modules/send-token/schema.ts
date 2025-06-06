import addressSchema from "@/lib/schema-address"
import { isAddress } from "viem"
import type { Address } from "viem"
import { z } from "zod"

export const tokenSchema = z.object({
  address: z.string().refine((val) => isAddress(val), {
    message: "Invalid token address format",
  }) as z.ZodType<Address>,
  name: z.string().min(1, "Token name is required"),
  symbol: z.string().min(1, "Token symbol is required"),
  decimals: z
    .number()
    .int()
    .nonnegative("Decimals must be a non-negative integer"),
  image: z.string(),
})

export const schema = z.object({
  to: addressSchema,
  amount: z.bigint(),
  token: addressSchema,
})

export type SendTokenFormValues = z.infer<typeof schema>
