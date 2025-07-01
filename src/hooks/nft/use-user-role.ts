import {
  ROLE_LABELS,
  nftContract,
  nftContractAbi,
} from "@/constants/nft-contract"
import { useAccount, useReadContracts } from "wagmi"

type RoleKeys = (typeof ROLE_LABELS)[keyof typeof ROLE_LABELS]

export const useUserRoles = () => {
  const { address } = useAccount()

  const roleKeys = Object.keys(ROLE_LABELS) as RoleKeys[]
  const rolesValues = Object.values(ROLE_LABELS)

  const { data, isLoading, isError, refetch } = useReadContracts({
    contracts: roleKeys.map((role) => ({
      address: nftContract,
      abi: nftContractAbi,
      functionName: "hasRole",
      args: address ? [role, address] : undefined,
    })),
    query: { enabled: !!address },
  })

  const roles = rolesValues.reduce<Record<RoleKeys, boolean>>(
    (acc, key, i) => {
      acc[key] = Boolean(data?.[i]?.result)
      return acc
    },
    {} as Record<RoleKeys, boolean>,
  )

  const isStaff = Object.values(roles).some(Boolean)

  return {
    ...roles,
    isStaff,
    isLoading,
    isError,
    refetch,
  }
}
