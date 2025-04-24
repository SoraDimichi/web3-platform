import { Link } from "@tanstack/react-router"
import { ConnectButton } from "@rainbow-me/rainbowkit"
import logo from "@/assets/logo.svg"

export function Header() {
  return (
    <header className="container flex h-[100px] w-full items-center gap-x-8 font-heading">
      <div className="flex gap-16">
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>

        <div className="flex gap-x-10 ">
          <Link to="/send-token" className="[&.active]:font-bold">
            Send ERC-20
          </Link>
          <Link to="/trade-token" className="[&.active]:font-bold">
            Trade ERC-20
          </Link>
          <Link to="/nft-collection" className="[&.active]:font-bold">
            NFT Collection
          </Link>
        </div>
      </div>
      <div className="ml-auto">
        <ConnectButton />
      </div>
    </header>
  )
}
