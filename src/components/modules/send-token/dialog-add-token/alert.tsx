import { Alert, AlertDescription } from "@/components/ui/alert"
import { TriangleAlert } from "lucide-react"

function Warning() {
  return (
    <Alert>
      <TriangleAlert className="h-4 w-4" />
      <AlertDescription>
        Anyone can create a token, including creating fake versions of existing
        tokens. Be aware of scams and security risks
      </AlertDescription>
    </Alert>
  )
}

export default Warning
