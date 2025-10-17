import { ModeToggle } from '@/components/theme-toggle'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div>
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <ModeToggle />
        WTF IS HAPPENING
      </section>
    </div>
  )
}
