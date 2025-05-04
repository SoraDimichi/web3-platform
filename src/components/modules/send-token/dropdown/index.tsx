import {
  DropdownMenu,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input.tsx"
import type { Token, Tokens } from "@/types/token"
import { useState } from "react"
import type { Address } from "viem"
import TokenChips from "./token-chips"
import TokensList from "./tokens-list"
import Trigger from "./trigger"

export type DropdownProps = {
  active: Token
  activate: (t: Token) => void
  remove: (a: Address) => void
  tokens: Tokens
  basic: Tokens
}

function Dropdown(p: DropdownProps & { className?: string }) {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  // Объединяем все токены в один массив
  const allTokens = new Map([...p.basic.entries(), ...p.tokens.entries()])

  // Фильтруем все токены
  const filtered = Array.from(allTokens.entries()).filter(
    ([_, token]) =>
      token.symbol.toLowerCase().includes(query.toLowerCase()) ||
      token.name.toLowerCase().includes(query.toLowerCase()),
  )

  const filteredTokens = new Map(filtered)

  const handleTokenSelect = () => {
    setIsOpen(false)
  }

  const handleActivateFromList = (token: Token) => {
    p.activate(token)
    setIsOpen(false)
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <Trigger active={p.active} className={p.className} />
      <DropdownMenuContent>
        <div className="px-2 pb-2 font-semibold text-lg text-white">
          Select a token
        </div>

        <div className="px-2 pb-2">
          <Input
            placeholder="Search asset or paste address"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full bg-[#2A2A2A] px-4 py-2 text-white placeholder:text-[#888]"
          />
        </div>

        {/* Добавляем чипсы популярных токенов */}
        {query === "" && (
          <TokenChips
            tokens={p.basic}
            active={p.active}
            activate={p.activate}
            onSelect={handleTokenSelect}
          />
        )}

        <TokensList
          tokens={filteredTokens}
          active={p.active}
          activate={handleActivateFromList}
          remove={p.remove}
          customTokens={p.tokens}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Dropdown
