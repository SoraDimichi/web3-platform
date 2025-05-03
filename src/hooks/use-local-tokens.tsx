import type { Token, Tokens } from "@/types/token"
import useLocalStorage from "use-local-storage"
import type { Address } from "viem"

const serializer = (map: Tokens | undefined) =>
  map ? JSON.stringify([...map.entries()]) : ""
const parser = (str: string): Tokens => new Map(JSON.parse(str))

const options = { serializer, parser }

function useLocalTokens() {
  const [tokens, setTokens] = useLocalStorage<Tokens>(
    "tokens",
    new Map(),
    options,
  )

  const addToken = ({ address, ...rest }: Token) =>
    setTokens((prev) => {
      if (!prev) return
      const updated = new Map(prev)
      updated.set(address, rest)
      return updated
    })

  const removeToken = (address: Address) => {
    setTokens((prev) => {
      if (!prev?.has(address)) return prev

      const updated = new Map(prev)
      updated.delete(address)
      return updated
    })
  }

  return [tokens, addToken, removeToken] as const
}

export default useLocalTokens
