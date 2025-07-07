import {
  nftContractAbi,
  nftContractAddress,
  useReadNftContractGetMerkleProofs,
} from "@/generated/wagmi.gen";
import { generateMerkleTree } from "@/lib/merkle";
import { useEffect, useState } from "react";
import { type Hex, isHex, keccak256 } from "viem";
import { useAccount, useReadContract } from "wagmi";
import { useFetchMerkleRoot } from "../ipfs";
import { Distribution } from "@/types/distribution";
import { phaseResolver } from "@/lib/merkle/update-proofs";

const functionName = {
  airDrop: "canClaimAirDrop",
  whiteListSale: "isWhiteListed",
} as const;

export const useCheckWhitelisted = (
  distribution: Exclude<Distribution, "publicSale"> = "airDrop",
) => {
  const { address } = useAccount();
  const { data: ipfsUri } = useReadNftContractGetMerkleProofs();
  const [proof, setProof] = useState<Hex[]>([]);
  const [isReady, setIsReady] = useState(false);
  const phase = phaseResolver[distribution];

  const { proofs } = useFetchMerkleRoot();

  // Загружаем пруфы из IPFS и находим нужный для текущего адреса
  useEffect(() => {
    const loadProof = async () => {
      if (!ipfsUri || !address || !proofs?.[phase]) return;

      try {
        const { tree } = generateMerkleTree(
          proofs?.[phase]?.map((entry) => entry.address),
        );

        const found = tree
          .getHexProof(keccak256(address))
          .filter((p) => isHex(p));

        setProof(found);
      } catch (err) {
        console.error("Ошибка загрузки proof:", err);
        setProof([]);
      } finally {
        setIsReady(true);
      }
    };

    loadProof();
  }, [ipfsUri, address, proofs]);

  // Проверяем возможность получения AirDrop
  const { data: whitelisted, isLoading } = useReadContract({
    abi: nftContractAbi,
    address: nftContractAddress[421614],
    functionName: functionName[distribution],
    args: address ? [proof, address] : undefined,
  });

  return {
    whitelisted: !!whitelisted,
    proof,
    isLoading: !isReady || isLoading,
  };
};
