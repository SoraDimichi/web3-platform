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

export const useCheckWhitelisted = () => {
  const { address } = useAccount();
  const { data: ipfsUri } = useReadNftContractGetMerkleProofs();
  const [proof, setProof] = useState<Hex[]>([]);
  const [isReady, setIsReady] = useState(false);

  const { proofs } = useFetchMerkleRoot();

  // Загружаем пруфы из IPFS и находим нужный для текущего адреса
  useEffect(() => {
    const loadProof = async () => {
      if (!ipfsUri || !address || !proofs?.airdrop) return;

      try {
        const { tree } = generateMerkleTree(
          proofs.airdrop.map((entry) => entry.address),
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
    functionName: "canClaimAirDrop",
    args: address ? [proof, address] : undefined,
  });

  return {
    whitelisted: !!whitelisted,
    isLoading: !isReady || isLoading,
  };
};
