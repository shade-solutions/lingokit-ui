# LingoKit Design System

LingoKit is a playful learning-product UI system inspired by public gamification patterns seen in language-learning apps. It is intentionally **not** a Duolingo clone. Do not use Duolingo logos, Duo, proprietary illustrations, exact branded colors, screenshots, or copy that implies affiliation.

## Product promise

Help teams build learning apps that feel motivating, light, and habit-forming by default.

## Research synthesis

### 8bitcn model

8bitcn is a useful precedent because it does three things well:

- Owns one aesthetic: retro 8-bit UI.
- Distributes through shadcn-style install commands.
- Treats components and blocks as copy-paste source, not a black-box package.

LingoKit follows that model with a different aesthetic: gamified learning UI.

### Duolingo-like UX patterns to abstract

The transferable design ideas are:

- **XP as immediate feedback** after learning actions.
- **Streaks as habit memory** and loss-aversion motivator.
- **Hearts/lives as a gentle constraint** for mistakes and retries.
- **Quests as scoped daily tasks** with visible progress and rewards.
- **Lesson paths as guided progression** with locked/current/done states.
- **Small leaderboards** instead of impossible global competition.
- **Cards, tabs, and simplified spacing** to keep screens consistent.
- **Friendly characters and voice** for coaching, reminders, and success states.

## Visual language

### Shape

- Corners: large and friendly. Use `rounded-2xl` and `rounded-3xl` for most surfaces.
- Borders: chunky on interactive components. Use `border-2` or `border-b-4`.
- Elevation: physical, touchable, and stateful. Default components sit on a thick lower border; pressed components move down.
- Cards: clear sections, soft background, high whitespace.

### Color tokens

These are original LingoKit tokens. They are close to the category of playful learning colors without copying a brand palette exactly.

```css
:root {
  --lingo-green: oklch(0.73 0.20 142);
  --lingo-green-shadow: oklch(0.55 0.17 142);
  --lingo-blue: oklch(0.70 0.16 235);
  --lingo-blue-shadow: oklch(0.54 0.14 235);
  --lingo-yellow: oklch(0.87 0.17 88);
  --lingo-orange: oklch(0.76 0.18 55);
  --lingo-red: oklch(0.66 0.21 27);
  --lingo-purple: oklch(0.65 0.18 300);
  --lingo-mint: oklch(0.92 0.08 160);
  --lingo-ink: oklch(0.25 0.03 250);
  --lingo-muted: oklch(0.66 0.03 250);
  --lingo-surface: oklch(1 0 0);
  --lingo-soft: oklch(0.97 0.02 150);
  --lingo-border: oklch(0.89 0.02 250);
}
```

### Type

- Use a rounded, friendly sans-serif if available.
- Recommended stack: `Nunito, Inter, ui-sans-serif, system-ui, sans-serif`.
- Keep the number of type sizes small:
  - Display: page title or reward reveal.
  - Title: cards, sections, dialogs.
  - Body: instruction and description.
  - Caption: XP, labels, secondary metadata.

### Motion

- Motion should reinforce state, not decorate everything.
- Use short durations: 120–220ms.
- Recommended motion moments:
  - Button press: translate down, lower border compresses.
  - XP gain: small scale/pop.
  - Reward reveal: scale and fade in.
  - Lesson node: current node pulses subtly.
- Respect reduced motion.

## Interaction rules

### Primary CTA

One primary action per screen. It should be chunky, green, bottom-aligned on mobile when possible.

### Progress

Always pair progress with a number or label:

- `45 / 100 XP`
- `2 of 3 quests`
- `Unit 4, Lesson 6`

### Rewards

Reward copy should be short and joyful:

- `+15 XP`
- `Quest complete!`
- `Streak saved`
- `Level up!`

### Failure states

Do not shame users. Use gentle recovery:

- `Try again`
- `Review mistakes`
- `Use a freeze`
- `Practice to earn hearts`

## Accessibility

- Every interactive component needs `focus-visible` styles.
- Color can reinforce meaning, but never be the only signal.
- Use visible labels for progress, hearts, streaks, and rankings.
- Keep hit targets at least 44px high.
- Avoid infinite motion or provide reduced-motion alternatives.
- Maintain readable contrast for text on colored surfaces.

## Component API conventions

- Props use product language: `xp`, `streak`, `hearts`, `reward`, `locked`, `current`.
- Components are controlled by default where state matters.
- Class overrides use `className`.
- No global app state is assumed.

## Non-goals

- No mascot system.
- No proprietary Duolingo assets.
- No clone of Duolingo screens.
- No addiction/dark-pattern defaults. Streaks and rewards should motivate, not punish.

## Suggested repo roadmap

1. Ship core primitives: button, card, progress, hearts, streak.
2. Ship product blocks: quest card, lesson path, reward dialog, leaderboard.
3. Add Storybook or Ladle examples.
4. Add a registry preview site.
5. Add Figma tokens and examples.
6. Submit to the shadcn registry directory once the public registry is deployed.
