# Research Notes

## 8bitcn

- Public positioning: “8-bit components and blocks,” open source and copy-paste.
- GitHub usage pattern: install components with `pnpm dlx shadcn@latest add @8bitcn/button`.
- Library breadth: components, blocks, themes, XP bars, mana bars, progress, game-like primitives.
- Takeaway for LingoKit: win by combining a clear aesthetic with shadcn-compatible distribution.

## shadcn registry

- `registry.json` describes a flat custom component registry.
- `registry-item.json` describes installable items.
- `files[].target` can use placeholders like `@ui/`, `@lib/`, `@components/`, and `@hooks/`.
- Namespaced registries can be added under `components.json -> registries`.

## Duolingo-like UI/UX patterns

Publicly visible and researched patterns to abstract:

- Rounded cards and clean tab systems.
- Streaks and daily goals.
- XP, rewards, achievements, levels.
- Hearts/lives and recoverable failure.
- Small-group leaderboards.
- Lesson paths with locked/current/done states.
- Friendly coaching voice and character bubbles.
- Visual reminders/widgets that focus on habit maintenance.

## Legal/brand line

LingoKit should describe itself as “gamified learning UI” or “playful learning UI,” not “Duolingo UI.” It can mention that it is inspired by public gamification patterns, but it should not copy brand assets, exact colors, proprietary characters, product names, or layouts in a confusing way.
