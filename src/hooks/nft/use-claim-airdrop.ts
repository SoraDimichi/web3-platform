import { useWriteNftContractClaimAirdrop } from "@/generated/wagmi.gen"
import { generateMerkleTree } from "@/lib/merkle"
import { toast } from "sonner"
import { isHex, keccak256 } from "viem"
import { useAccount, usePublicClient } from "wagmi"
import { useFetchMerkleRoot } from "../ipfs"

export const useClaimAirDrop = () => {
  const { address } = useAccount()
  const publicClient = usePublicClient()

  const { writeContractAsync: claim, ...rest } =
    useWriteNftContractClaimAirdrop()
  const { proofs } = useFetchMerkleRoot()

  const claimAirdrop = async () => {
    if (!proofs || !address || !publicClient) return

    try {
      const { tree } = generateMerkleTree(
        proofs.airdrop.map((entry) => entry.address),
      )

      const found = tree.getHexProof(keccak256(address)).filter((p) => isHex(p))
      const hash = await claim({
        args: [found, 1n],
      })

      const waitPromise = publicClient.waitForTransactionReceipt({ hash })
      toast.promise(waitPromise, {
        loading: "Waiting for claim receipt...",
        success: "Airdrop successfully claimed! 🥳",
        error: "Claim failed",
      })
      await waitPromise
    } catch (error) {
      toast.error("Cannot claim airdrop")
      console.error(error)
      throw "Cannot claim airdrop"
    }
  }

  return { claimAirdrop, ...rest }
}
