import { PLACEHOLDER_TOKEN } from "@/constants/placeholder-token"
import { DEFAULT_TOKEN, DEFAULT_TOKEN_ADDRESS } from "@/constants/tokens"
import type { Token } from "@/types/token"
import { useState } from "react"
import type { Address } from "viem"
import useTokenStore from "./use-token-store"

export function useTokenManagement(address: Address) {
  const { localTokens, basicTokens, allTokens, addToken, deleteToken } =
    useTokenStore()
  const value = allTokens.get(address)
  const defaultToken =
    address === DEFAULT_TOKEN_ADDRESS
      ? DEFAULT_TOKEN
      : value
        ? { address, ...value }
        : PLACEHOLDER_TOKEN

  const [activeToken, setActiveToken] = useState<Token>(defaultToken)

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
