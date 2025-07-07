import {
  useReadNftContractCat,
  useWriteNftContractMint,
} from "@/generated/wagmi.gen";
import { useCallback } from "react";
import { toast } from "sonner";
import { toBytes } from "viem";
import { arbitrumSepolia } from "viem/chains";
import { useAccount, usePublicClient, useSignMessage } from "wagmi";
import { usePrice } from "./use-price";
import type { Distribution } from "@/types/distribution";

const distribution = "publicSale" as const;

export const useMint = () => {
  const publicClient = usePublicClient();
  const { address } = useAccount();
  const { signMessageAsync, isPending: signaturePending } = useSignMessage();

  const { data: catMessage, isLoading: catLoading } = useReadNftContractCat();
  const { writeContractAsync: mint, ...rest } = useWriteNftContractMint();
  const { data: price } = usePrice(distribution);

  const mintNft = useCallback(
    async (quantity = 1n) => {
      if (!catMessage) throw new Error("CAT message not loaded");
      if (!price) throw new Error("Cannot get public price");
      if (!publicClient) throw new Error("Public client not found");

      try {
        const rawMessage = toBytes(catMessage);
        const signature = await signMessageAsync({
          message: { raw: rawMessage },
        });

        const hash = await mint({
          args: [quantity, signature],
          value: price * quantity,
          account: address,
          chainId: arbitrumSepolia.id,
        });

        const waitPromise = publicClient.waitForTransactionReceipt({ hash });
        toast.promise(waitPromise, {
          loading: "Waiting for transaction receipt...",
          success: "Transaction successfully accepted! 🥳",
          error: "Transaction failed",
        });

        await waitPromise;
      } catch (error) {
        if (error instanceof Error && error.message.includes("User rejected"))
          return;

        toast.error("Something went wrong while minting");
        throw error;
      }
    },
    [mint, catMessage, address, signMessageAsync, price, publicClient],
  );

  return { mintNft, signaturePending, catLoading, ...rest };
};
