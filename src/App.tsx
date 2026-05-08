import { 
  LingoButton, 
  LingoCard, 
  LingoProgress, 
  LingoHearts, 
  LingoStreak, 
  LingoQuestCard, 
  LingoLessonPath, 
  LingoRewardDialog, 
  LingoLeaderboard, 
  LingoCharacterBubble,
  LingoInput,
  LingoToggle
} from "@/components/ui"
import { useState } from "react"
import { Github, Package, Rocket, Palette, Type, Component } from "lucide-react"

export default function App() {
  const [xp, setXp] = useState(45)
  const [hearts, setHearts] = useState(3)
  const [streak, setStreak] = useState(12)

  return (
    <div className="min-h-screen bg-[var(--lingo-surface)] text-[var(--lingo-ink)] font-body">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b-2 border-[var(--lingo-border)] bg-[var(--lingo-surface)]/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--lingo-green)] rounded-lg flex items-center justify-center shadow-[0_2px_0_var(--lingo-green-shadow)]">
              <span className="text-white font-display text-xl leading-none pt-1">L</span>
            </div>
            <span className="font-display text-2xl text-[var(--lingo-green)] pt-1">LingoKit UI</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#components" className="font-bold hover:text-[var(--lingo-green)] transition-colors">Components</a>
            <a href="https://github.com/shade-solutions/lingokit-ui" target="_blank" className="text-[var(--lingo-muted)] hover:text-[var(--lingo-ink)]">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="font-display text-6xl lg:text-7xl leading-tight text-[var(--lingo-ink)]">
              Build <span className="text-[var(--lingo-green)]">playful</span> learning apps.
            </h1>
            <p className="text-xl text-[var(--lingo-muted)] max-w-xl">
              A shadcn-style registry for gamified UI components. Tactile, friendly, and designed for habit-forming education products.
            </p>
            <div className="flex flex-wrap gap-4">
              <LingoButton size="lg" className="px-8">
                <Rocket className="w-5 h-5 mr-2" />
                Get Started
              </LingoButton>
              <LingoButton variant="secondary" size="lg" className="px-8" onClick={() => window.open('https://github.com/shade-solutions/lingokit-ui', '_blank')}>
                <Github className="w-5 h-5 mr-2" />
                View Source
              </LingoButton>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--lingo-green)]/10 to-transparent rounded-3xl -rotate-3" />
            <div className="relative space-y-4 p-6 bg-[var(--lingo-surface)] border-2 border-[var(--lingo-border)] rounded-3xl shadow-[0_4px_0_var(--lingo-border)] rotate-3">
               <LingoQuestCard 
                  title="Daily Goal"
                  description="Complete 3 lessons today"
                  value={xp}
                  reward="+15 XP"
                  cta="Start Learning"
               />
               <div className="flex justify-between items-center px-2">
                 <LingoHearts value={hearts} />
                 <LingoStreak value={streak} />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documentation Content */}
      <main className="mx-auto max-w-6xl px-6 py-20 space-y-32">
        
        {/* Installation */}
        <section id="install" className="space-y-8">
          <div className="flex items-center gap-3">
            <Package className="w-8 h-8 text-[var(--lingo-blue)]" />
            <h2 className="font-display text-4xl pt-2">Installation</h2>
          </div>
          <div className="bg-[var(--lingo-surface-subtle)] p-6 rounded-2xl border-2 border-[var(--lingo-border)]">
            <code className="text-sm">
              <span className="text-[var(--lingo-blue)]">npx</span> shadcn@latest add https://lingokit.shade.solutions/r/lingo-all.json
            </code>
          </div>
        </section>

        {/* Design System */}
        <section id="design" className="space-y-12">
          <div className="flex items-center gap-3">
            <Palette className="w-8 h-8 text-[var(--lingo-orange)]" />
            <h2 className="font-display text-4xl pt-2">Design System</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="font-display text-2xl pt-1 flex items-center gap-2">
                <div className="w-2 h-6 bg-[var(--lingo-green)] rounded-full" />
                Color Palette
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: 'Green', var: '--lingo-green' },
                  { name: 'Blue', var: '--lingo-blue' },
                  { name: 'Red', var: '--lingo-red' },
                  { name: 'Yellow', var: '--lingo-yellow' },
                  { name: 'Orange', var: '--lingo-orange' },
                  { name: 'Purple', var: '--lingo-purple' },
                ].map(color => (
                  <div key={color.name} className="space-y-2">
                    <div className="h-16 rounded-xl border-2 border-[var(--lingo-border)]" style={{ backgroundColor: `var(${color.var})` }} />
                    <p className="text-xs font-bold text-center">{color.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-display text-2xl pt-1 flex items-center gap-2">
                <div className="w-2 h-6 bg-[var(--lingo-blue)] rounded-full" />
                Typography
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-[var(--lingo-muted)] mb-1">Display (Nunito Bold)</p>
                  <p className="font-display text-3xl">The quick brown fox</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--lingo-muted)] mb-1">Body (Nunito Sans)</p>
                  <p className="font-body text-lg italic">The quick brown fox jumps over the lazy dog.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Components Gallery */}
        <section id="components" className="space-y-16">
          <div className="flex items-center gap-3">
            <Component className="w-8 h-8 text-[var(--lingo-purple)]" />
            <h2 className="font-display text-4xl pt-2">Components</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            
            {/* LingoButton */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">LingoButton</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-button.tsx</span>
              </div>
              <div className="p-8 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)] flex flex-wrap gap-4 items-center justify-center">
                <LingoButton>Primary</LingoButton>
                <LingoButton variant="secondary">Secondary</LingoButton>
                <LingoButton variant="danger">Danger</LingoButton>
                <LingoButton variant="ghost">Ghost</LingoButton>
              </div>
            </div>

            {/* LingoProgress */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">LingoProgress</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-progress.tsx</span>
              </div>
              <div className="p-8 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)] space-y-8">
                <LingoProgress value={45} max={100} label="45 / 100 XP" />
                <LingoProgress value={80} color="var(--lingo-blue)" label="Unit 4 Progress" />
              </div>
            </div>

            {/* LingoHearts & Streak */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">Status Badges</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-hearts.tsx, lingo-streak.tsx</span>
              </div>
              <div className="p-8 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)] flex justify-around">
                <LingoHearts value={3} />
                <LingoStreak value={15} />
              </div>
            </div>

            {/* LingoCharacterBubble */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">Character Bubble</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-character-bubble.tsx</span>
              </div>
              <div className="p-8 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)] flex items-center justify-center">
                <LingoCharacterBubble 
                  message="Great job today! You're 15% closer to your goal." 
                  character={<div className="w-12 h-12 bg-[var(--lingo-green)] rounded-full shadow-[0_2px_0_var(--lingo-green-shadow)] flex items-center justify-center text-white font-bold">🦉</div>}
                />
              </div>
            </div>

             {/* LingoLessonPath */}
             <div className="space-y-6 col-span-1 md:col-span-2">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">Lesson Path</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-lesson-path.tsx</span>
              </div>
              <div className="p-12 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)] flex items-center justify-center overflow-hidden">
                <LingoLessonPath 
                  levels={[
                    { id: '1', title: 'Basics', status: 'completed' },
                    { id: '2', title: 'Phrases', status: 'current' },
                    { id: '3', title: 'Food', status: 'locked' },
                    { id: '4', title: 'Travel', status: 'locked' },
                  ]} 
                />
              </div>
            </div>

            {/* LingoLeaderboard */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">Leaderboard</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-leaderboard.tsx</span>
              </div>
              <div className="p-8 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)]">
                <LingoLeaderboard 
                  users={[
                    { id: '1', name: 'Alex', xp: 2450, rank: 1, avatar: '🦊' },
                    { id: '2', name: 'Sam', xp: 2100, rank: 2, avatar: '🐱' },
                    { id: '3', name: 'Jordan', xp: 1800, rank: 3, avatar: '🐻' },
                    { id: '4', name: 'You', xp: 1750, rank: 4, avatar: '👤', isUser: true },
                  ]}
                />
              </div>
            </div>

            {/* LingoRewardDialog */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">Reward Dialog</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-reward-dialog.tsx</span>
              </div>
              <div className="p-8 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)] flex items-center justify-center">
                 <LingoButton onClick={() => alert('Check the component code for Radix Dialog integration!')}>
                   Show Reward Preview
                 </LingoButton>
              </div>
            </div>

            {/* LingoInput & LingoToggle */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h3 className="font-display text-2xl pt-1">Forms & Inputs</h3>
                <span className="text-xs text-[var(--lingo-muted)] font-mono">lingo-input.tsx, lingo-toggle.tsx</span>
              </div>
              <div className="p-8 bg-[var(--lingo-surface-subtle)] rounded-3xl border-2 border-[var(--lingo-border)] space-y-6">
                <LingoInput placeholder="Type your answer..." />
                <div className="flex items-center gap-4">
                  <LingoToggle pressed={true} />
                  <span className="font-bold">Sound Effects</span>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t-2 border-[var(--lingo-border)] bg-[var(--lingo-surface-subtle)] py-12">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[var(--lingo-green)] rounded flex items-center justify-center shadow-[0_2px_0_var(--lingo-green-shadow)] text-[10px] text-white pt-0.5 font-display">L</div>
            <span className="font-display text-xl text-[var(--lingo-green)] pt-1">LingoKit UI</span>
          </div>
          <p className="text-[var(--lingo-muted)] text-sm">
            Built for the learning community. Not affiliated with Duolingo.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/shade-solutions/lingokit-ui" className="text-[var(--lingo-muted)] hover:text-[var(--lingo-ink)]">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
