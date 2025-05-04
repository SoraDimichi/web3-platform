import { isAddress } from "viem"
import { z } from "zod"

export const schema = z.object({
  to: z
    .string()
    .min(1, "Recipient is required")
    .refine((val) => isAddress(val), "Invalid address"),
  amount: z.string().refine((val) => {
    const num = Number(val)
    return !Number.isNaN(num) && num > 0
  }, "Invalid amount"),
})
