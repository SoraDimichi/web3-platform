import type { Token, Tokens } from "@/types/token"
import useLocalStorage from "use-local-storage"
import type { Address } from "viem"

function useLocalTokens() {
  const [tokens, setTokens] = useLocalStorage<Tokens>("tokens", {})

  const addToken = ({ address, ...rest }: Token) =>
    setTokens((prev) => ({ ...prev, ...{ [address]: rest } }))

  const removeToken = (address: Address) => {
    setTokens((prev) => {
      if (!(prev && address in prev)) return
      const { [address]: _, ...rest } = prev
      return rest
    })
  }

  return [tokens, addToken, removeToken] as const
}

export default useLocalTokens
