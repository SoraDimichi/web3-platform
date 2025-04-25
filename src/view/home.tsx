import { Button } from "@/components/ui/button"

export function HomeView() {
  return (
    <section className="fade-in container animate-in font-heading">
      <div className="my-12 flex flex-col items-center justify-center gap-y-12">
        <h1 className="text-center font-semibold text-4xl">
          Web3 platform for everything in crypto
        </h1>
        <Button variant="secondary" size="lg">
          Start using now
        </Button>
      </div>
    </section>
  )
}
