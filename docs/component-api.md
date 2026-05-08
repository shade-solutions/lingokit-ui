# Component API

## LingoButton

```tsx
<LingoButton variant="primary" size="lg">Continue</LingoButton>
```

Variants: `primary`, `secondary`, `danger`, `warning`, `ghost`, `outline`.
Sizes: `sm`, `md`, `lg`, `xl`, `icon`.

## LingoCard

```tsx
<LingoCard variant="raised">
  <LingoCardHeader>
    <LingoCardTitle>Unit 1</LingoCardTitle>
  </LingoCardHeader>
  <LingoCardContent>Basics</LingoCardContent>
</LingoCard>
```

## LingoProgress

```tsx
<LingoProgress value={72} label="Daily XP" helper="72 / 100 XP" />
```

## LingoHearts

```tsx
<LingoHearts current={4} total={5} />
```

## LingoStreak

```tsx
<LingoStreak days={42} freezeActive />
```

## LingoQuestCard

```tsx
<LingoQuestCard
  title="Daily quest"
  description="Complete 2 listening lessons"
  value={50}
  reward="+15 XP"
  cta="Start"
/>
```

## LingoLessonPath

```tsx
<LingoLessonPath
  lessons={[
    { id: "1", title: "Basics", state: "done" },
    { id: "2", title: "Food", state: "current" },
    { id: "3", title: "Travel", state: "locked" }
  ]}
/>
```

## LingoRewardDialog

```tsx
<LingoRewardDialog open title="Quest complete!" reward="+30 XP" />
```

## LingoLeaderboard

```tsx
<LingoLeaderboard
  currentUserId="you"
  users={[
    { id: "you", name: "You", xp: 320 },
    { id: "mila", name: "Mila", xp: 410 }
  ]}
/>
```

## LingoCharacterBubble

```tsx
<LingoCharacterBubble name="Coach" mood="happy">
  You are one lesson away from your goal.
</LingoCharacterBubble>
```
