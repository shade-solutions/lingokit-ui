import { LingoButton } from "@/components/ui/lingo-button"
import { LingoCharacterBubble } from "@/components/ui/lingo-character-bubble"
import { LingoHearts } from "@/components/ui/lingo-hearts"
import { LingoLeaderboard } from "@/components/ui/lingo-leaderboard"
import { LingoLessonPath } from "@/components/ui/lingo-lesson-path"
import { LingoQuestCard } from "@/components/ui/lingo-quest-card"
import { LingoStreak } from "@/components/ui/lingo-streak"

export default function LearningHomePage() {
  return (
    <main className="min-h-screen bg-[var(--lingo-soft)] p-6">
      <section className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-[var(--lingo-muted)]">Unit 2</p>
              <h1 className="text-4xl font-black tracking-tight text-[var(--lingo-ink)]">Food and travel</h1>
            </div>
            <div className="flex items-center gap-2">
              <LingoHearts current={4} />
              <LingoStreak days={18} />
            </div>
          </div>

          <LingoCharacterBubble mood="coach">You are one lesson away from your daily XP goal.</LingoCharacterBubble>

          <LingoLessonPath
            lessons={[
              { id: "1", title: "Order coffee", eyebrow: "Lesson 1", state: "done" },
              { id: "2", title: "Ask for directions", eyebrow: "Lesson 2", state: "current" },
              { id: "3", title: "Book a hotel", eyebrow: "Lesson 3", state: "locked" }
            ]}
          />

          <LingoButton size="xl" fullWidth>Continue</LingoButton>
        </div>

        <aside className="space-y-5">
          <LingoQuestCard title="Daily quest" description="Complete 2 speaking lessons" value={50} reward="+15 XP" />
          <LingoLeaderboard
            currentUserId="you"
            users={[
              { id: "mila", name: "Mila", xp: 480 },
              { id: "you", name: "You", xp: 430 },
              { id: "sam", name: "Sam", xp: 390 }
            ]}
          />
        </aside>
      </section>
    </main>
  )
}
