import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

export function AboutPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">About</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">CareFlow AI</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">A polished internal dashboard for healthcare teams that need clarity around clinic leads, counselor action, and conversion momentum.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>What it does</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-600">
            <p>• Track leads and follow-up timelines in one place.</p>
            <p>• Organize work with a visual kanban workflow.</p>
            <p>• Surface actionable insights from simple, rule-based logic.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Stack</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-600">
            <p>React, Vite, Tailwind CSS, React Router, Zustand, Recharts, Framer Motion, React Hook Form, Lucide Icons.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
