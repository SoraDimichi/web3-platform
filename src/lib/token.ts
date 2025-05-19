import { MAIN_NET_ID, TOKENS_MAP } from "@/constants/tokens"
import type { TokenData, Tokens, TokensByChain } from "@/types/token"
import { type Address, formatUnits } from "viem"

/**
 * Сокращает Ethereum-адрес до формата 0x1234...abcd
 */
export function shortenAddress(address: string, length = 4): string {
  if (!address) return ""
  return `${address.slice(0, 2 + length)}...${address.slice(-length)}`
}

/**
 * Форматирует BigInt значение токена в строку с учётом decimals
 */
export function formatTokenAmount(
  value: bigint,
  decimals = 18,
  precision = 6,
): string {
  const float = Number.parseFloat(formatUnits(value, decimals))
  return float.toFixed(precision)
}

export function formatRate(
  amountFrom: bigint,
  amountTo: bigint,
  fromDecimals = 18,
  toDecimals = 18,
  precision = 6,
): string {
  const from = Number.parseFloat(formatUnits(amountFrom, fromDecimals))
  const to = Number.parseFloat(formatUnits(amountTo, toDecimals))

  if (from === 0) return "0"

  const rate = to / from
  return rate.toFixed(precision)
}

/**
 * Получает локальные токены из localStorage и парсит в Map
 */
function getLocalTokens(): TokensByChain {
  try {
    const raw = localStorage.getItem("tokens")
    if (!raw) return { [MAIN_NET_ID]: new Map() }

    const parsed: TokensByChain = JSON.parse(raw)
    const tokensByChain: TokensByChain = {}

    for (const [chainId, tokenObj] of Object.entries(parsed)) {
      const tokenMap = new Map<Address, TokenData>(
        Object.entries(tokenObj) as [Address, TokenData][],
      )
      tokensByChain[chainId] = tokenMap
    }

    return tokensByChain
  } catch {
    return { [MAIN_NET_ID]: new Map() }
  }
}

/**
 * Получает метаданные токена по адресу и chainId
 */
export function getTokenMeta(
  address: Address,
  chainId: number,
): TokenData | undefined {
  const localTokensByChain = getLocalTokens()
  const localTokens = localTokensByChain[chainId] ?? new Map()
  const constantTokens = TOKENS_MAP[chainId] ?? new Map()

  const all: Tokens = new Map([
    ...constantTokens.entries(),
    ...localTokens.entries(),
  ])

  return all.get(address)
}
