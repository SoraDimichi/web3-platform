import { Separator } from "@/components/ui/separator"
import {
  NFT_SIDEBAR_LINKS,
  type SidebarLinkType,
} from "@/constants/links-config"
import {
  nftContractAbi as abi,
  nftContract as address,
} from "@/constants/nft-contract"
import { useUserRoles } from "@/hooks/nft"
import { cn } from "@/lib/utils"
import { Link } from "@tanstack/react-router"
import type { PropsWithChildren } from "react"
import { useReadContract } from "wagmi"

type SidebarLinkProps = PropsWithChildren<Omit<SidebarLinkType, "functionName">>
function SidebarLink({ title, to, children }: SidebarLinkProps) {
  return (
    <Link
      to={to}
      className="relative w-min whitespace-nowrap text-[34px] text-gray-400 hover:text-white [&.active]:text-white"
    >
      {children}
      {title}
    </Link>
  )
}

function SidebarLinkWithStatus({ title, to, functionName }: SidebarLinkType) {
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
    <SidebarLink to={to} title={title}>
      {!isLoading && (
        <span className="absolute top-[-30px] right-[0] w-[0] whitespace-nowrap">
          <span
            className={`transform whitespace-nowrap rounded-full border border-current px-2 py-0.5 text-current text-xs ${cn(available && "!border-[#6CFF47] bg-blue-400 text-white opacity-100")}`}
          >
            {available ? "Available now" : "Soon"}
          </span>
        </span>
      )}
    </SidebarLink>
  )
}

export function SidebarNFT({ children }: PropsWithChildren) {
  const { isStaff } = useUserRoles()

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
        {NFT_SIDEBAR_LINKS.map((data) => (
          <SidebarLinkWithStatus {...data} key={data.functionName} />
        ))}
        <SidebarLink title="My NFTs" to="/nft-collection/user/my-nfts" />
        {isStaff ? (
          <>
            <Separator />
            <SidebarLink title="Admin Panel" to="/nft-collection/admin" />
          </>
        ) : null}
      </nav>
      <div className="col-start-2 row-start-2 self-stretch">{children}</div>
    </div>
  )
}
