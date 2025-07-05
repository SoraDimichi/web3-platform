import { nftContract } from "@/constants/nft-contract";
import { nftContractAbi } from "@/generated/wagmi.gen";
import { Distribution } from "@/types/distribution";
import { useReadContract } from "wagmi";

export const usePrice = (functionName: Distribution) =>
  functionName === "airDrop"
    ? { isLoading: false, data: 0n }
    : useReadContract({
        abi: nftContractAbi,
        address: nftContract,
        functionName: (functionName +
          "Price") as `${Exclude<Distribution, "airDrop">}Price`,
      });
