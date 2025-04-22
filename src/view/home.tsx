import { Button } from "@/components/ui/button"

export function HomeView() {
  return (
    <section className="fade-in container animate-in font-heading">
      <div className="my-12 flex flex-col items-center justify-center gap-y-12">
        <h2 className="font-semibold text-4xl">
          Web3 platform for everything in crypto
        </h2>
        <Button variant="secondary" size="lg">
          Start using now
        </Button>
      </div>
    </section>
  )
}
