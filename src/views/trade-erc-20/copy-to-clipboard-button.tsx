import { Button } from "@/components/ui"
import type React from "react"
import { useState } from "react"

const CopyToClipboardButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(
      () => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000) // Reset copied state after 2 seconds
      },
      (err) => {
        console.error("Failed to copy text: ", err)
      },
    )
  }

  return (
    <Button
      onClick={handleCopy}
      className="w-70 rounded bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
    >
      {copied
        ? "Share the link with someone!"
        : "Click to copy the link into clickboard"}
    </Button>
  )
}

export default CopyToClipboardButton
