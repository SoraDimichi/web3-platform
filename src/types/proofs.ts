import type { Address, Hex } from "viem"

export interface ProofEntry {
  address: Address
  proof: Hex[]
}

export interface ProofsByPhase {
  [key: string]: ProofEntry[]
}
