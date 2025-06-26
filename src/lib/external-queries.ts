import type { LatestEthPrice } from "@/types/etherscan-api"

export const MarketDataAPI = {
  getNativeTokenLastPrice: async (chainId: number): Promise<LatestEthPrice> => {
    const apiKey = import.meta.env.VITE_ETHERSCAN_API_KEY
    const url = `https://api.etherscan.io/v2/api?chainid=${chainId}&module=stats&action=ethprice&apikey=${apiKey}`

    try {
      const response = await fetch(url)
      if (!response.ok)
        throw new Error(
          `An error occurred when receiving the price: ${response.status}`,
        )

      const data = await response.json()

      if (data.status !== "1") {
        throw new Error(`Etherscan API error: ${data.message}`)
      }

      return data
    } catch (error) {
      console.error("getPrice error:", error)
      throw error
    }
  },
}
