import * as React from "react"
import { Crown, Medal } from "lucide-react"

import { cn } from "@/lib/utils"

export interface LingoLeaderboardUser {
  id: string
  name: string
  xp: number
  avatar?: string
}

export interface LingoLeaderboardProps extends React.HTMLAttributes<HTMLDivElement> {
  users: LingoLeaderboardUser[]
  currentUserId?: string
  title?: string
}

function LingoLeaderboard({ users, currentUserId, title = "Weekly league", className, ...props }: LingoLeaderboardProps) {
  const sorted = [...users].sort((a, b) => b.xp - a.xp)

  return (
    <div className={cn("rounded-3xl border-2 border-b-4 border-[var(--lingo-border)] bg-white p-4 text-[var(--lingo-ink)]", className)} {...props}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-black tracking-tight">{title}</h3>
        <span className="rounded-full bg-[var(--lingo-surface-subtle)] px-3 py-1 text-xs font-black uppercase tracking-wide text-[var(--lingo-muted)]">XP</span>
      </div>
      <div className="space-y-2">
        {sorted.map((user, index) => {
          const rank = index + 1
          const isCurrentUser = user.id === currentUserId
          return (
            <div
              key={user.id}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-2 p-2",
                isCurrentUser ? "border-[var(--lingo-blue-shadow)] bg-[color-mix(in_oklch,var(--lingo-blue),white_90%)]" : "border-transparent bg-[var(--lingo-surface-subtle)]"
              )}
            >
              <div className="grid size-9 place-items-center rounded-xl bg-white text-sm font-black">
                {rank === 1 ? <Crown aria-label="Rank 1" className="size-5 fill-[var(--lingo-yellow)] text-[var(--lingo-orange)]" /> : rank <= 3 ? <Medal aria-label={`Rank ${rank}`} className="size-5 text-[var(--lingo-orange)]" /> : rank}
              </div>
              <div className="grid size-10 place-items-center overflow-hidden rounded-2xl bg-[var(--lingo-mint)] text-sm font-black uppercase">
                {user.avatar ? <img src={user.avatar} alt="" className="size-full object-cover" /> : user.name.slice(0, 1)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-black">{user.name}</div>
                {isCurrentUser && <div className="text-xs font-bold text-[var(--lingo-blue-shadow)]">You</div>}
              </div>
              <div className="text-sm font-black">{user.xp.toLocaleString()}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { LingoLeaderboard }
