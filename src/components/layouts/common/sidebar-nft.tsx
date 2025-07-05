import { Separator } from "@/components/ui/separator";
import {
  NFT_SIDEBAR_LINKS,
  type SidebarLinkType,
} from "@/constants/links-config";
import {
  nftContractAbi as abi,
  nftContract as address,
} from "@/constants/nft-contract";
import { useUserRoles } from "@/hooks/nft";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";
import { useReadContract } from "wagmi";
import { useReadNftContractTotalSupply } from "@/generated/wagmi.gen";

type SidebarLinkProps = PropsWithChildren<
  Omit<SidebarLinkType, "functionName">
>;
function SidebarLink({ title, to, children }: SidebarLinkProps) {
  return (
    <Link
      to={to}
      className="relative w-min whitespace-nowrap text-[34px] text-gray-400 hover:text-white [&.active]:text-white"
    >
      {children}
      {title}
    </Link>
  );
}

function SidebarLinkWithStatus({ title, to, functionName }: SidebarLinkType) {
  const { data, isLoading } = useReadContract({
    abi,
    address,
    functionName,
  });

  const available = data !== 0;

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
  );
}

function ProgresBar() {
  const { data: current, isLoading: isTotalSupplyLoading } =
    useReadNftContractTotalSupply();

  const { data: max, isLoading: isMaxSupplyLoading } = useReadContract({
    abi,
    address,
    functionName: "MAX_SUPPLY" as const,
    query: {
      staleTime: Number.POSITIVE_INFINITY,
    },
  });

  return (
    <div className="relative col-span-2 row-start-1 flex h-7 w-full items-center overflow-hidden rounded-full bg-gray-800">
      {!(isTotalSupplyLoading && isMaxSupplyLoading) && (
        <>
          <div
            className="absolute top-0 left-0 h-full bg-gray-500"
            style={{ width: `${(Number(current) / Number(max)) * 100}%` }}
          />
          <div className="w-full text-center">{`${current}/${max} NFT are already minted`}</div>
        </>
      )}
    </div>
  );
}

export function SidebarNFT({ children }: PropsWithChildren) {
  const { isStaff } = useUserRoles();

  return (
    <div className="container grid h-full grid-cols-[auto_minmax(min-content,1fr)] grid-rows-[auto_minmax(min-content,1fr)] gap-x-26 gap-y-24">
      <ProgresBar />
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
  );
}
