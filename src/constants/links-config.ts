import type { LinkOptions } from "@tanstack/react-router"

type LinkType = {
  to: LinkOptions["to"]
  title: string
}

export const HEADER_LINKS: LinkType[] = [
  {
    to: "/send-erc-20",
    title: "Send ERC-20",
  },
  {
    to: "/trade-erc-20",
    title: "Trade ERC-20",
  },
  {
    to: "/nft-collection",
    title: "NFT Collection",
  },
] as const
