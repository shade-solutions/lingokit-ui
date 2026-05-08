import * as React from "react"
import { Check, Lock, Star } from "lucide-react"

import { cn } from "@/lib/utils"

export type LingoLessonState = "locked" | "current" | "done"

export interface LingoLesson {
  id: string
  title: string
  eyebrow?: string
  state: LingoLessonState
}

export interface LingoLessonPathProps extends React.HTMLAttributes<HTMLDivElement> {
  lessons: LingoLesson[]
  onLessonClick?: (lesson: LingoLesson) => void
}

function LingoLessonPath({ lessons, onLessonClick, className, ...props }: LingoLessonPathProps) {
  return (
    <div className={cn("relative mx-auto flex max-w-sm flex-col gap-5 py-2", className)} {...props}>
      <div aria-hidden="true" className="absolute left-1/2 top-8 h-[calc(100%-4rem)] w-1 -translate-x-1/2 rounded-full bg-[var(--lingo-border)]" />
      {lessons.map((lesson, index) => {
        const offset = index % 2 === 0 ? "self-start" : "self-end"
        const isLocked = lesson.state === "locked"
        const isCurrent = lesson.state === "current"
        const isDone = lesson.state === "done"

        return (
          <button
            key={lesson.id}
            type="button"
            disabled={isLocked}
            onClick={() => onLessonClick?.(lesson)}
            className={cn(
              "group relative z-10 flex w-[72%] items-center gap-3 rounded-3xl border-2 border-b-4 bg-white p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color-mix(in_oklch,var(--lingo-green),white_65%)] disabled:cursor-not-allowed disabled:opacity-70 active:translate-y-1 active:border-b-2",
              offset,
              isDone && "border-[var(--lingo-green-shadow)]",
              isCurrent && "border-[var(--lingo-blue-shadow)] bg-[color-mix(in_oklch,var(--lingo-blue),white_90%)]",
              isLocked && "border-[var(--lingo-border)] bg-[var(--lingo-surface-subtle)]"
            )}
          >
            <span
              className={cn(
                "grid size-12 shrink-0 place-items-center rounded-2xl border-2",
                isDone && "border-[var(--lingo-green-shadow)] bg-[var(--lingo-green)] text-white",
                isCurrent && "border-[var(--lingo-blue-shadow)] bg-[var(--lingo-blue)] text-white",
                isLocked && "border-[var(--lingo-border)] bg-white text-[var(--lingo-muted)]"
              )}
            >
              {isDone && <Check aria-hidden="true" className="size-6" />}
              {isCurrent && <Star aria-hidden="true" className="size-6 fill-current" />}
              {isLocked && <Lock aria-hidden="true" className="size-5" />}
            </span>
            <span className="min-w-0">
              {lesson.eyebrow && <span className="block text-xs font-black uppercase tracking-wide text-[var(--lingo-muted)]">{lesson.eyebrow}</span>}
              <span className="block truncate text-base font-black text-[var(--lingo-ink)]">{lesson.title}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { LingoLessonPath }
