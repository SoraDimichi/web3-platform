import { useWriteNftContract } from "@/generated/wagmi.gen"
import { updateMerkleProofsInIPFS } from "@/lib/merkle/update-proofs"
import { useCallback } from "react"
import type { Address } from "viem"
import { usePublicClient } from "wagmi"

// 1. Загружает в IPFS
// 2. Обновляет proofs в смарт-контракте

export const useUpdateMerkleRoot = () => {
  const { writeContractAsync, isPending } = useWriteNftContract()
  const publicClient = usePublicClient()

  const update = useCallback(
    async ({
      addresses,
      currentIpfsUri,
    }: {
      addresses: Address[]
      currentIpfsUri?: string
    }) => {
      const { root, ipfsHash } = await updateMerkleProofsInIPFS({
        ipfsUri: currentIpfsUri,
        addresses,
      })

      const hash = await writeContractAsync({
        functionName: "setMerkleProofs",
        args: [ipfsHash],
      })

      await publicClient?.waitForTransactionReceipt({ hash })

      return { updatedRoot: root, ipfsHash }
    },
    [writeContractAsync, publicClient],
  )

  return {
    updateMerkleRoot: update,
    updatePending: isPending,
  }
}
