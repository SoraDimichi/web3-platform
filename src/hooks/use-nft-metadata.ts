import { useQuery, type UseQueryResult } from "@tanstack/react-query"

type NftMetadata = { name: string; image: string }

const fetchNftMetadata = (tokenURI: string): Promise<NftMetadata> =>
  fetch(tokenURI).then((res) => res.json())

export const useNftMetadata = (
  tokenURI: string | undefined,
): UseQueryResult<NftMetadata, Error> =>
  useQuery({
    queryKey: ["nft-metadata", tokenURI],
    queryFn: tokenURI ? () => fetchNftMetadata(tokenURI) : undefined,
    staleTime: Number.POSITIVE_INFINITY,
    enabled: !!tokenURI,
  })
