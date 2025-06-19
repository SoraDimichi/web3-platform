import fs from "node:fs"
import path from "node:path"

const filePath = path.resolve("src/generated/wagmi.gen.ts")
const abiVarName = "nftContractAbi"

const fileContent = fs.readFileSync(filePath, "utf-8")

// Пропускаем, если уже патчен
if (fileContent.includes(": Abi = [")) {
  console.info("✅ Already patched:", abiVarName)
  process.exit(0)
}

// Добавляем импорт
let patchedContent = fileContent
if (!fileContent.includes(`from "viem"`)) {
  patchedContent = `import type { Abi } from "viem"\n\n${patchedContent}`
}

// Добавляем тип для ABI
patchedContent = patchedContent.replace(
  new RegExp(`export const ${abiVarName} = \\[`),
  `export const ${abiVarName}: Abi = [`,
)

fs.writeFileSync(filePath, patchedContent, "utf-8")
console.info("✅ Patched ABI type for:", abiVarName)
