import { nftContractAbi, nftContractConfig } from "@/generated/wagmi.gen";
import { Distribution } from "@/types/distribution";
import { useAccount, useReadContract, useReadContracts } from "wagmi";

const contract = {
  abi: nftContractAbi,
  address: nftContractConfig.address[421614],
};

const functionNames = {
  publicSale: "allowedToWhiteListMintAmount",
  whiteListSale: "allowedToWhiteListMintAmount",
  airDrop: "allowedToClaimDropAmount",
} as const;

export const useRemainingTokens = (distribution: Distribution) => {
  const { address } = useAccount();

  return useReadContract({
    ...contract,
    functionName: functionNames[distribution],
    args: address ? [address] : undefined,
  });
};
