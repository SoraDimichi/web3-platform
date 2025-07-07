import { useWriteNftContract } from "@/generated/wagmi.gen";
import { useCallback } from "react";
import type { Address } from "viem";
import { useFetchMerkleRoot, useUpdateMerkleRoot } from "../ipfs";
import { Distribution } from "@/types/distribution";
import { phaseResolver } from "@/lib/merkle/update-proofs";

const functionName = {
  whiteListSale: "setMerkleRootWhiteList",
  airDrop: "setMerkleRootAirDrop",
} as const;

export function useManageWhitelist({
  ipfsUri,
  distribution = "airDrop",
}: {
  ipfsUri?: string;
  distribution?: Exclude<Distribution, "publicSale">;
}) {
  const { proofs, refetch } = useFetchMerkleRoot();
  const currentWhitelist =
    proofs?.[phaseResolver[distribution]]?.map((el) => el.address) || [];

  const { updateMerkleRoot } = useUpdateMerkleRoot(distribution);
  const { writeContractAsync } = useWriteNftContract();

  const updateContract = useCallback(
    async (updatedList: Address[]) => {
      const { updatedRoot } = await updateMerkleRoot({
        addresses: updatedList,
        currentIpfsUri: ipfsUri,
      });

      await writeContractAsync({
        args: [updatedRoot],
        functionName: functionName[distribution],
      });

      refetch();
    },
    [ipfsUri, updateMerkleRoot, writeContractAsync, refetch],
  );

  const addUserToWhitelist = useCallback(
    async (address: Address) => {
      if (currentWhitelist.includes(address)) return;

      const updated = [...currentWhitelist, address];
      await updateContract(updated);
    },
    [currentWhitelist, updateContract],
  );

  const removeUserFromWhitelist = useCallback(
    async (address: Address) => {
      const updated = currentWhitelist.filter((a) => a !== address);
      await updateContract(updated);
    },
    [currentWhitelist, updateContract],
  );

  return {
    addUserToWhitelist,
    removeUserFromWhitelist,
    updatePending: false,
  };
}
