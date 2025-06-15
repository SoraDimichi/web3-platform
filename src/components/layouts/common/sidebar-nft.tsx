import { Link } from "@tanstack/react-router"
import type { PropsWithChildren } from "react"
import {
  nftContractAbi as abi,
  nftContract as address,
} from "@/constants/nft-contract"
import { useReadContract } from "wagmi"
import { cn } from "@/lib/utils"
import { NFT_SIDEBAR_LINKS } from "@/constants/links-config"

type SidebarLinkProps = PropsWithChildren<{ name: string; to: string }>
function SidebarLink({ name, to, children }: SidebarLinkProps) {
  return (
    <Link
      to={to}
      className="relative w-min whitespace-nowrap text-[34px] text-gray-400 hover:text-white [&.active]:text-white"
    >
      {children}
      {name}
    </Link>
  )
}

type SidebarLinkWithStatusProps = (typeof NFT_SIDEBAR_LINKS)[number]
function SidebarLinkWithStatus({
  name,
  to,
  functionName,
}: SidebarLinkWithStatusProps) {
  const { data, isLoading } = useReadContract({
    abi,
    address,
    functionName,
    query: {
      staleTime: 1000 * 60 * 60 * 24 * 7,
    },
  })

  const available = data !== 0

  return (
    <SidebarLink to={to} name={name}>
      {!isLoading && (
        <span className="absolute top-[-30px] right-[0] w-[0] whitespace-nowrap">
          <span
            className={`transform whitespace-nowrap rounded-full border border-current px-2 py-0.5 text-current text-xs ${cn(available && "!border-[#6CFF47] bg-blue-400 opacity-100 text-white")}`}
          >
            {available ? "Available now" : "Soon"}
          </span>
        </span>
      )}
    </SidebarLink>
  )
}

export function SidebarNFT({ children }: PropsWithChildren) {
  return (
    <div className="container grid h-screen grid-cols-[auto_minmax(min-content,1fr)] grid-rows-[auto_minmax(min-content,1fr)] gap-x-26 gap-y-24">
      <div className="relative col-span-2 row-start-1 flex h-7 w-full items-center overflow-hidden rounded-full bg-gray-800">
        <div
          className="absolute top-0 left-0 h-full bg-gray-500"
          style={{ width: "27%" }}
        />
        <div className="w-full text-center">27/100 NFT are already minted</div>
      </div>
      <nav className="mb-auto flex w-80 flex-col space-y-6 rounded-lg border border-gray-300 bg-gray-900 p-6">
        {Object.entries(NFT_SIDEBAR_LINKS).map(([name, data]) => (
          <SidebarLinkWithStatus {...data} key={name} />
        ))}
        <SidebarLink name="My NFTs" to="/nft-collection/user/my-nfts" />
      </nav>
      <div className="col-start-2 row-start-2 self-stretch">{children}</div>
    </div>
  )
}
