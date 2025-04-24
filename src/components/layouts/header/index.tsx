import logo from "@/assets/logo.svg"
import { linksConfig } from "@/components/layouts/links-config.ts"
import { ConnectButton } from "@rainbow-me/rainbowkit"
import { Link } from "@tanstack/react-router"

export function Header() {
  return (
    <header className="container flex w-full items-center gap-x-8 py-[32px] font-heading">
      <div className="flex gap-16">
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>

        <div className="flex gap-x-10 ">
          {linksConfig.map((link) => (
            <Link to={link.to} className="[&.active]:font-bold" key={link.to}>
              {link.title}
            </Link>
          ))}
        </div>
      </div>
      <div className="ml-auto">
        <ConnectButton />
      </div>
    </header>
  )
}
