import { SendTokenView } from "@/view/send-token"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/send-token")({
  component: SendTokenView,
})
