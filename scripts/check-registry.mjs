import fs from "node:fs/promises"
import path from "node:path"

const dir = path.join(process.cwd(), "public/r")
const files = await fs.readdir(dir)
const jsonFiles = files.filter((file) => file.endsWith(".json"))

for (const file of jsonFiles) {
  JSON.parse(await fs.readFile(path.join(dir, file), "utf8"))
}

console.log(`Checked ${jsonFiles.length} registry JSON files.`)
