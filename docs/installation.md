# Installation

## Direct URL install

```bash
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/YOUR_USERNAME/lingokit-ui/main/public/r/lingo-button.json
```

## Namespace install

Add this to your app's `components.json`:

```json
{
  "registries": {
    "@lingokit": "https://raw.githubusercontent.com/YOUR_USERNAME/lingokit-ui/main/public/r/{name}.json"
  }
}
```

Install components:

```bash
pnpm dlx shadcn@latest add @lingokit/lingo-button
pnpm dlx shadcn@latest add @lingokit/lingo-progress
pnpm dlx shadcn@latest add @lingokit/lingo-quest-card
```

Install everything:

```bash
pnpm dlx shadcn@latest add @lingokit/lingo-all
```

## Local testing

Run a static server from this repo and install from local URLs:

```bash
pnpm build:registry
npx serve public
pnpm dlx shadcn@latest add http://localhost:3000/r/lingo-button.json
```
