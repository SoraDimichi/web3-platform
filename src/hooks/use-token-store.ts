import { TOKENS_MAP } from "@/constants/tokens"
import useLocalTokens from "@/hooks/use-local-tokens"
import type { Tokens } from "@/types/token"
import { useChainId } from "wagmi"

function useTokenStore() {
  const [localTokens, addToken, deleteToken] = useLocalTokens()

  const chainId = useChainId()

  const basicTokens = TOKENS_MAP[chainId]
  const allTokens: Tokens = new Map([
    ...basicTokens.entries(),
    ...localTokens.entries(),
  ])

  return { localTokens, basicTokens, allTokens, addToken, deleteToken }
}

export default useTokenStore
