import fs from "node:fs/promises"
import path from "node:path"

const root = process.cwd()
const source = JSON.parse(await fs.readFile(path.join(root, "registry/items.json"), "utf8"))
const outDir = path.join(root, "public/r")

const cssVars = {
  theme: {
    "font-display": "Nunito, sans-serif",
    "font-body": "Nunito Sans, Varela Round, sans-serif"
  },
  light: {
    "lingo-green": "#58cc02",
    "lingo-green-shadow": "#46a302",
    "lingo-blue": "#1cb0f6",
    "lingo-blue-shadow": "#1899d6",
    "lingo-red": "#ff4b4b",
    "lingo-red-shadow": "#e53535",
    "lingo-yellow": "#ffc800",
    "lingo-yellow-shadow": "#e6b400",
    "lingo-orange": "#ff9600",
    "lingo-orange-shadow": "#e68600",
    "lingo-purple": "#ce82ff",
    "lingo-purple-shadow": "#b86ce6",
    "lingo-ink": "#4b4b4b",
    "lingo-muted": "#777777",
    "lingo-placeholder": "#afafaf",
    "lingo-border": "#e5e5e5",
    "lingo-surface": "#ffffff"
  },
  dark: {
    "lingo-green": "#76c13b",
    "lingo-green-shadow": "#5da02a",
    "lingo-blue": "#45bbf2",
    "lingo-blue-shadow": "#2b96c9",
    "lingo-red": "#ff6666",
    "lingo-red-shadow": "#cc4444",
    "lingo-yellow": "#ffd933",
    "lingo-yellow-shadow": "#ccae29",
    "lingo-orange": "#ffaa33",
    "lingo-orange-shadow": "#cc8829",
    "lingo-purple": "#d999ff",
    "lingo-purple-shadow": "#ad7acc",
    "lingo-ink": "#f7f7f7",
    "lingo-muted": "#afafaf",
    "lingo-placeholder": "#777777",
    "lingo-border": "#333333",
    "lingo-surface": "#1a1a1a"
  }
}

function targetFor(filePath) {
  const name = path.basename(filePath)
  if (filePath.startsWith("src/components/ui/")) return `@ui/${name}`
  if (filePath.startsWith("src/lib/")) return `@lib/${name}`
  return `~/${name}`
}

await fs.mkdir(outDir, { recursive: true })

const registryItems = []

for (const [name, meta] of Object.entries(source)) {
  const files = []

  for (const sourcePath of meta.files) {
    const content = await fs.readFile(path.join(root, sourcePath), "utf8")
    files.push({
      path: sourcePath,
      type: sourcePath.startsWith("src/components/ui/") ? "registry:ui" : "registry:file",
      target: targetFor(sourcePath),
      content
    })
  }

  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: meta.type,
    title: meta.title,
    description: meta.description,
    dependencies: meta.dependencies ?? [],
    files,
    cssVars
  }

  await fs.writeFile(path.join(outDir, `${name}.json`), JSON.stringify(item, null, 2))

  registryItems.push({
    name,
    type: meta.type,
    title: meta.title,
    description: meta.description,
    dependencies: meta.dependencies ?? [],
    files: [{ path: `public/r/${name}.json`, type: meta.type }]
  })
}

await fs.writeFile(
  path.join(outDir, "registry.json"),
  JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "lingokit",
    homepage: "https://github.com/shade-solutions/lingokit-ui",
    items: registryItems
  }, null, 2)
)

console.log(`Built ${Object.keys(source).length} registry items in public/r`)
