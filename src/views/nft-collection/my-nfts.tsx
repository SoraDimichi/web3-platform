import { NFTCard } from "@/components/modules/nft";
import { Spinner } from "@/components/ui";
import { nftContract as address } from "@/constants/nft-contract";
import { nftContractAbi as abi } from "@/generated/wagmi.gen";
import { useNftMetadata } from "@/hooks/use-nft-metadata";
import { useAccount, useReadContract } from "wagmi";

const NftCard = ({ id }: { id: bigint }) => {
  const { data: tokenURI, error: tokenURIError } = useReadContract({
    abi,
    address,
    functionName: "tokenURI",
    args: [id],
    query: {
      staleTime: Number.POSITIVE_INFINITY,
    },
  });

  const { data: metadata, error: metadataError } = useNftMetadata(tokenURI);

  const src = metadata?.image.replace("ipfs://", "https://ipfs.io/ipfs/");

  const hasError = metadataError || tokenURIError;

  return (
    <NFTCard id={Number(id)}>
      {hasError ? (
        <span className="text-center text-red-800">
          Something went wrong...
        </span>
      ) : (
        <img
          src={src}
          alt={metadata?.name}
          className="m-auto size-fit w-full bg-purple-300"
        />
      )}
    </NFTCard>
  );
};

const MyNFTsView = () => {
  const { address: user } = useAccount();

  if (!user) return null;

  const { data, isLoading, error } = useReadContract({
    abi,
    address,
    functionName: "tokensOfOwner" as const,
    args: [user],
  });

  if (isLoading) return <Spinner size="large" className="text-white" />;

  if (error)
    return <div className="text-center text-red-800">Failed to load NFTs</div>;

  if (!data?.length)
    return <div className="text-center">You don't own any NFTs</div>;

  return (
    <div className="grid grid-cols-3 gap-12 pb-12">
      {data.map((id) => (
        <NftCard id={id} key={id.toString()} />
      ))}
    </div>
  );
};

export default MyNFTsView;
