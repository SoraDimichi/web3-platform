import { nftContractAbi, nftContractAddress } from "@/generated/wagmi.gen";
import { fetchRootFromIPFS } from "@/lib/thirdweb";
import { useQuery } from "@tanstack/react-query";
import { useReadContract } from "wagmi";

export const useFetchMerkleRoot = () => {
  const {
    data: uri,
    isLoading: uriLoading,
    refetch: refetchUri,
  } = useReadContract({
    abi: nftContractAbi,
    address: nftContractAddress[421614],
    functionName: "getMerkleProofs",
  });

  console.log(uri);

  const {
    data: proofs,
    isLoading,
    refetch: refetchFile,
    ...rest
  } = useQuery({
    queryKey: ["ipfs-proofs", uri],
    queryFn: () => fetchRootFromIPFS(uri),
    enabled: !!uri,
  });

  const refetchProofs = async () => {
    await refetchUri();
    await refetchFile();
  };

  return {
    proofs,
    proofsLoading: uriLoading || isLoading,
    refetch: refetchProofs,
    ...rest,
  };
};
