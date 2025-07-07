import { generateMerkleTree } from "@/lib/merkle";
import type { ProofsByPhase } from "@/types/proofs";
import { download } from "thirdweb/storage";
import { upload } from "thirdweb/storage";
import { type Address, isHex } from "viem";
import { IPFSclient } from "../thirdweb";
import { Distribution } from "@/types/distribution";

type Phase = "airdrop" | "private";

/**
 * Загружает IPFS JSON, обновляет proofs для нужной фазы
 */

type UpdateMerkleProofsInIPFSProps = {
  ipfsUri?: string;
  addresses: Address[];
  prevProofs?: ProofsByPhase;
  distribution?: Exclude<Distribution, "publicSale">;
};

export const phaseResolver = {
  airDrop: "airdrop",
  whiteListSale: "private",
} as const;

async function updateMerkleProofsInIPFS(p: UpdateMerkleProofsInIPFSProps) {
  const { ipfsUri, prevProofs, addresses, distribution = "airDrop" } = p;
  // Генерируем новые данные
  const { root, proofs } = generateMerkleTree(addresses);

  // Пытаемся загрузить предыдущий IPFS JSON
  let existingData: ProofsByPhase = {};

  if (ipfsUri) {
    try {
      const file = await download({ client: IPFSclient, uri: ipfsUri });
      const text = await file.text();
      existingData = JSON.parse(text);
    } catch (e) {
      console.warn(
        "The old IPFS document could not be downloaded, so we are creating it again.",
        e,
      );
    }
  }

  // Обновляем нужную фазу
  const updatedData: ProofsByPhase = {
    ...existingData,
    ...prevProofs,
    [phaseResolver[distribution]]: proofs,
  };

  const file = new File([JSON.stringify(updatedData)], "merkle-proofs.json", {
    type: "application/json",
  });

  const uri = await upload({ client: IPFSclient, files: [file] });

  if (!isHex(root)) {
    throw new Error("Invalid Merkle Root");
  }

  return { ipfsHash: uri, root };
}

export { updateMerkleProofsInIPFS };
