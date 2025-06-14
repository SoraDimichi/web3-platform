import { useAccount } from "wagmi"
import { Guest } from "./guest"
import { Connected } from "./connected"

function NFTCollectionHome() {
  const { isConnected } = useAccount()

  return isConnected ? <Connected /> : <Guest />
}

export default NFTCollectionHome
