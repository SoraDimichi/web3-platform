import { PLACEHOLDER_TOKEN } from "@/constants/placeholder-token"
import {
  DEFAULT_TOKEN,
  DEFAULT_TOKEN_ADDRESS,
  TOKENS_MAP,
} from "@/constants/tokens"
import useLocalTokens from "@/hooks/use-local-tokens"
import type { Token, Tokens } from "@/types/token"
import { useState } from "react"
import { type Address, getAddress } from "viem"

export function useTokenManagement(address: Address) {
  const [localTokens, addToken, deleteToken] = useLocalTokens()

  const chainId = useChainId()

  const basicTokens = TOKENS_MAP[chainId]
  const allTokens: Tokens = new Map(
    [
      ...Array.from(basicTokens.entries()),
      ...Array.from(localTokens.entries()),
    ].map(([address, token]) => [getAddress(address), token]),
  )
  const removeToken = (address: Address) => {
    if (activeToken.address === address) setActiveToken(DEFAULT_TOKEN)
    deleteToken(address)
  }

  return {
    activeToken,
    localTokens,
    basicTokens,
    setActiveToken,
    allTokens,
    addToken,
    removeToken,
  }
}
