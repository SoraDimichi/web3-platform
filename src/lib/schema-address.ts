import { type Address, isAddress } from "viem"
import { z } from "zod"

const addressSchema = z.string().refine((value: string) => isAddress(value), {
  message: "Invalid address",
}) as z.ZodType<Address>

export default addressSchema
