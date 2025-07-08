import { useWriteNftContract } from "@/generated/wagmi.gen"
import { updateMerkleProofsInIPFS } from "@/lib/merkle/update-proofs"
import type { Distribution } from "@/types/distribution"
import { useCallback } from "react"
import type { Address } from "viem"
import { usePublicClient } from "wagmi"
import { useFetchMerkleRoot } from "./use-fetch-merkle-root"

// 1. Загружает в IPFS
// 2. Обновляет proofs в смарт-контракте
//

export const useUpdateMerkleRoot = (
  distribution: Exclude<Distribution, "publicSale"> = "airDrop",
) => {
  const { writeContractAsync, isPending } = useWriteNftContract()
  const { proofs: prevProofs } = useFetchMerkleRoot()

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
        prevProofs,
        ipfsUri: currentIpfsUri,
        addresses,
        distribution,
      })

      const hash = await writeContractAsync({
        functionName: "setMerkleProofs",
        args: [ipfsHash],
      })

      await publicClient?.waitForTransactionReceipt({ hash })

      return { updatedRoot: root, ipfsHash }
    },
    [writeContractAsync, publicClient, distribution, prevProofs],
  )

  return {
    updateMerkleRoot: update,
    updatePending: isPending,
  }
}
