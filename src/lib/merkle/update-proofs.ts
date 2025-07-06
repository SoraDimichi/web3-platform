import { generateMerkleTree } from "@/lib/merkle"
import type { ProofsByPhase } from "@/types/proofs"
import { download } from "thirdweb/storage"
import { upload } from "thirdweb/storage"
import { type Address, isHex } from "viem"
import { IPFSclient } from "../thirdweb"

type Phase = "airdrop" | "private"

/**
 * Загружает IPFS JSON, обновляет proofs для нужной фазы
 */
export async function updateMerkleProofsInIPFS({
  ipfsUri,
  addresses,
  phase = "airdrop",
}: {
  ipfsUri?: string
  addresses: Address[]
  phase?: Phase
}) {
  // Генерируем новые данные
  const { root, proofs } = generateMerkleTree(addresses)

  // Пытаемся загрузить предыдущий IPFS JSON
  let existingData: ProofsByPhase = {}

  if (ipfsUri) {
    try {
      const file = await download({ client: IPFSclient, uri: ipfsUri })
      const text = await file.text()
      existingData = JSON.parse(text)
    } catch (e) {
      console.warn(
        "The old IPFS document could not be downloaded, so we are creating it again.",
        e,
      )
    }
  }

  // Обновляем нужную фазу
  const updatedData: ProofsByPhase = {
    ...existingData,
    [phase]: proofs,
  }

  const file = new File([JSON.stringify(updatedData)], "merkle-proofs.json", {
    type: "application/json",
  })

  const uri = await upload({ client: IPFSclient, files: [file] })

  if (!isHex(root)) {
    throw new Error("Invalid Merkle Root")
  }

  return { ipfsHash: uri, root }
}
