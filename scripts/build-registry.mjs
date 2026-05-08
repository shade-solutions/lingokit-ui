import fs from "node:fs/promises"
import path from "node:path"

const root = process.cwd()
const source = JSON.parse(await fs.readFile(path.join(root, "registry/items.json"), "utf8"))
const outDir = path.join(root, "public/r")

const cssVars = {
  theme: {
    "font-sans": "Nunito, Inter, ui-sans-serif, system-ui, sans-serif"
  },
  light: {
    "lingo-green": "oklch(0.73 0.20 142)",
    "lingo-green-shadow": "oklch(0.55 0.17 142)",
    "lingo-blue": "oklch(0.70 0.16 235)",
    "lingo-blue-shadow": "oklch(0.54 0.14 235)",
    "lingo-yellow": "oklch(0.87 0.17 88)",
    "lingo-orange": "oklch(0.76 0.18 55)",
    "lingo-red": "oklch(0.66 0.21 27)",
    "lingo-purple": "oklch(0.65 0.18 300)",
    "lingo-mint": "oklch(0.92 0.08 160)",
    "lingo-ink": "oklch(0.25 0.03 250)",
    "lingo-muted": "oklch(0.66 0.03 250)",
    "lingo-surface": "oklch(1 0 0)",
    "lingo-soft": "oklch(0.97 0.02 150)",
    "lingo-border": "oklch(0.89 0.02 250)"
  },
  dark: {
    "lingo-green": "oklch(0.76 0.18 142)",
    "lingo-green-shadow": "oklch(0.58 0.15 142)",
    "lingo-blue": "oklch(0.74 0.14 235)",
    "lingo-blue-shadow": "oklch(0.58 0.12 235)",
    "lingo-yellow": "oklch(0.86 0.14 88)",
    "lingo-orange": "oklch(0.76 0.16 55)",
    "lingo-red": "oklch(0.70 0.18 27)",
    "lingo-purple": "oklch(0.70 0.16 300)",
    "lingo-mint": "oklch(0.30 0.06 160)",
    "lingo-ink": "oklch(0.96 0.01 250)",
    "lingo-muted": "oklch(0.75 0.02 250)",
    "lingo-surface": "oklch(0.20 0.02 250)",
    "lingo-soft": "oklch(0.26 0.03 250)",
    "lingo-border": "oklch(0.36 0.03 250)"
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
