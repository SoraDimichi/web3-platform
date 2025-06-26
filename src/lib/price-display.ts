export function displayNativeAmount(value: number, precision = 16): string {
  if (value === 0) return "0"
  if (value < 0.0001) return "< 0.0001"
  return value.toFixed(value < 1 ? precision : 4).replace(/\.?0+$/, "")
}

export function displayUsd(value: number): string {
  if (value < 0.01 && value > 0) return "< $0.01"
  return `$${value.toFixed(2)}`
}
