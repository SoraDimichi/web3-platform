import type { Token, Tokens } from "@/types/token"
import useLocalStorage from "use-local-storage"
import type { Address } from "viem"

function useLocalTokens() {
  const [tokens, setTokens] = useLocalStorage<Tokens>("tokens", [])

  const addToken = ({ address, ...meta }: Token) =>
    setTokens((prev) => {
      if (!prev) {
        return prev
      }

      return [...prev, [address, meta]]
    })

  const removeToken = (address: Address) => {
    setTokens((prev) => {
      if (!prev) {
        return prev
      }

      return prev.filter(([a]) => a === address)
    })
  }

  return [tokens, addToken, removeToken] as const
}

export default useLocalTokens
