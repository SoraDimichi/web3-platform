import { getRouteApi } from "@tanstack/react-router"

const routeApi = getRouteApi("/trade-erc-20/$offer/")

export function OfferView() {
  const params = routeApi.useParams()

  return (
    <section className="container">
      Hello, Offer View! Offer ID = {params.offer}
    </section>
  )
}
