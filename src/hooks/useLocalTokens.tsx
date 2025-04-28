import type { Token } from "@/types/Token"
import useLocalStorage from "use-local-storage"

type TokenData = Omit<Token, "address">
type Tokens = Record<string, TokenData>

function useLocalTokens() {
  const [tokens, setTokens] = useLocalStorage<Tokens>("tokens", {})

  const addToken = ({ address, ...rest }: Token) =>
    setTokens((prev) => ({ ...prev, ...{ [address]: rest } }))

  const removeToken = (symbol: string) => {
    setTokens((prev) => {
      if (!(prev && symbol in prev)) return
      const { [symbol]: _, ...rest } = prev
      return rest
    })
  }

  return { tokens, addToken, removeToken }
}

export default useLocalTokens
