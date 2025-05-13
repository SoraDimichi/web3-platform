import type { State } from "."

export const DEFAULT_IMAGE_PATH = "/bitmap.png"
export const DEFAULT_STATE: State = {
  address: "0x0000000000000000000000000000000000000000",
  name: "0x0000000000000000000000000000000000000000",
  symbol: "UNKNWN",
  decimals: 18,
  image: DEFAULT_IMAGE_PATH,
  balanceOf: BigInt(0),
}
