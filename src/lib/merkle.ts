import { MerkleTree } from "merkletreejs"
import { type Address, type Hex, keccak256 } from "viem"

// export const createMerkleTree = (addresses: string[]) =>
//   new MerkleTree(addresses, keccak256, {
//     hashLeaves: true,
//     sortPairs: true,
//   })

export function generateMerkleTree(addresses: Address[]) {
  const leaves = addresses.map((addr) => keccak256(addr))
  const tree = new MerkleTree(leaves, keccak256, { sortPairs: true })
  const root = tree.getHexRoot()

  const proofs = addresses.map((address) => ({
    address,
    proof: tree.getHexProof(keccak256(address)) as Hex[],
  }))

  return { tree, root, proofs }
}
