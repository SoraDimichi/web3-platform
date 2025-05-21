import { Button } from "@/components/ui"
import React, { useState } from "react"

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
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
    >
      {copied ? "Copied!" : "Copy"}
    </Button>
  )
}

export default CopyToClipboardButton
