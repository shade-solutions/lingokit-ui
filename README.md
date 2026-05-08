# LingoKit UI

A shadcn-style registry for **Duolingo-like, gamified learning UI** without copying Duolingo branding, mascots, illustrations, or trademarked assets.

LingoKit gives you copy-paste React components for playful learning products: raised buttons, soft cards, XP bars, hearts, streaks, quest cards, lesson paths, rewards, character bubbles, and leaderboards.

> Not affiliated with Duolingo. This project studies public UI/UX patterns such as gamification, progress feedback, habit loops, and rounded tactile surfaces, then turns them into an original design system.

## Why this exists

8bitcn proved that a strong visual theme can work as a shadcn-compatible registry: open source, copy-paste, installable component-by-component, and opinionated enough to feel cohesive. LingoKit applies that same distribution model to playful learning apps.

## Install in a shadcn project

Initialize shadcn first:

```bash
pnpm dlx shadcn@latest init
```

Install directly from a deployed registry item URL:

```bash
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/shade-solutions/lingokit-ui/main/public/r/lingo-button.json
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/shade-solutions/lingokit-ui/main/public/r/lingo-all.json
```

Or configure a namespace in `components.json`:

```json
{
  "registries": {
    "@lingokit": "https://raw.githubusercontent.com/shade-solutions/lingokit-ui/main/public/r/{name}.json"
  }
}
```

Then install like shadcn:

```bash
pnpm dlx shadcn@latest add @lingokit/lingo-button
pnpm dlx shadcn@latest add @lingokit/lingo-quest-card
pnpm dlx shadcn@latest add @lingokit/lingo-all
```

## Components

| Component | Purpose |
|---|---|
| `LingoButton` | Raised, tactile CTAs with strong pressed states. |
| `LingoCard` | Rounded lesson/reward cards with soft depth. |
| `LingoProgress` | XP/progress bars with optional segmented milestones. |
| `LingoHearts` | Mistake/life indicators for learning flows. |
| `LingoStreak` | Daily habit/streak badge with optional freeze state. |
| `LingoQuestCard` | Quest/task card with reward, progress, and CTA. |
| `LingoLessonPath` | Mobile-first zig-zag lesson node path. |
| `LingoRewardDialog` | Reward reveal modal for XP/gems/badges. |
| `LingoLeaderboard` | Small cohort leaderboard for XP competition. |
| `LingoCharacterBubble` | Friendly coach/character speech bubble. |

## Quick usage

```tsx
import { LingoButton } from "@/components/ui/lingo-button"
import { LingoQuestCard } from "@/components/ui/lingo-quest-card"

export default function App() {
  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <LingoQuestCard
        title="Daily quest"
        description="Complete 2 listening lessons"
        value={50}
        reward="+15 XP"
        cta="Start lesson"
      />
      <LingoButton size="lg">Continue</LingoButton>
    </main>
  )
}
```

## Build your own registry JSON

The source components live in `src/components/ui`. Registry item JSON files are generated into `public/r`.

```bash
pnpm install
pnpm build:registry
```

## Design principles

See [`design.md`](./design.md) for the complete product/design spec.

Core rules:

1. **Reward every meaningful action** with XP, badges, progress, or celebratory copy.
2. **Make progress visible** through paths, bars, counters, and completion states.
3. **Use tactile UI**: rounded corners, chunky borders, pressed states, soft shadows.
4. **Keep choices simple**: one primary next action per screen.
5. **Be playful, not childish**: readable type, accessible focus, clear hierarchy.
6. **Stay original**: no Duolingo logo, Duo mascot, proprietary art, exact UI cloning, or confusing branding.

## License

MIT
