import { Button } from "@/components/ui/"
import { useConnectModal } from "@rainbow-me/rainbowkit"

export function NftHome() {
  const { openConnectModal } = useConnectModal()

  return (
    <div className="min-h-screen bg-[url(/moon.png)] bg-center bg-cover bg-gradient-to-b from-[#010514] to-background">
      <section className=" fade-in container animate-in font-heading">
        <div className="container my-12 flex flex-col gap-y-12 pl-18">
          <h2 className="text-8xl">
            To the
            <br />
            MetaMoon
          </h2>
          <p className="text-2xl">
            From the creators of the first
            <br />
            Cardano NFT-marketplace
          </p>
          <div className="flex gap-6">
            <Button
              variant="secondary"
              size="lg"
              onClick={openConnectModal}
              type="button"
            >
              Connect Wallet
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={openConnectModal}
              type="button"
            >
              Get whitelisted for airdrop
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NftHome
