import { Alert, AlertDescription } from "@/components/ui/alert"
import { MAIN_NET_ID } from "@/constants/tokens"
import { cn } from "@/lib/utils"
import { TriangleAlert } from "lucide-react"
import type { PropsWithChildren } from "react"
import { useAccount, useChainId } from "wagmi"

const CONNECT_WALLET =
  "Please connect your wallet to enable full access to the platform's features."
const INVALID_NET = "This feature works only for Sepolia and Polygon amoy nets"

function ContainerWithWarning({ children }: PropsWithChildren) {
  const chainId = useChainId()
  const { isConnected } = useAccount()

  const isMainnet = chainId === MAIN_NET_ID
  const blockedInterface = isMainnet || !isConnected

  return (
    <>
      <div
        className={cn(
          "w-[860px] self-center",
          blockedInterface && "pointer-events-none",
        )}
      >
        {blockedInterface && (
          <Alert className="mb-4">
            <TriangleAlert className="h-4 w-4" />
            <AlertDescription>
              {isConnected ? INVALID_NET : CONNECT_WALLET}
            </AlertDescription>
          </Alert>
        )}
        {children}
      </div>
    </>
  )
}

export default ContainerWithWarning
