import type { ProofsByPhase } from "@/types/proofs";
import { toast } from "sonner";
import { createThirdwebClient } from "thirdweb";
import { download, upload } from "thirdweb/storage";

const clientId = import.meta.env.VITE_THIRD_WEB_CLIENT_ID;
const secretKey = import.meta.env.VITE_ETHERSCAN_API_KEY;

export const IPFSclient = createThirdwebClient({ clientId, secretKey });

export const uploadProofsToIPFS = async (
  proofs: unknown,
  filename = "whitelist.json",
): Promise<string> => {
  try {
    const jsonBlob = new Blob([JSON.stringify(proofs)], {
      type: "application/json",
    });

    const file = new File([jsonBlob], filename);
    const uri = await upload({ client: IPFSclient, files: [file] });

    return uri;
  } catch (error) {
    console.error("Ошибка при загрузке proofs на IPFS:", error);
    toast.error("Не удалось загрузить whitelist на IPFS");
    throw error;
  }
};

export const fetchRootFromIPFS = async (uri?: string) => {
  if (!uri) {
    toast.error("The URL for downloading the whitelist is not specified");
    throw new Error("Missing IPFS URI");
  }

  try {
    const file = await download({ client: IPFSclient, uri });
    const json = await file.text();
    return JSON.parse(json) as ProofsByPhase;
  } catch (error) {
    console.error("Error receiving data from IPFS:", error);
    toast.error("Couldn't get whitelist from IPFS");
    throw error;
  }
};
