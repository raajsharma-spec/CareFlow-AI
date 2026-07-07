import { Sparkles, ArrowRightCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { useLeadStore } from '../store/useLeadStore'
import { useInsights } from '../hooks/useInsights'

export function ProductInsightsPage() {
  const leads = useLeadStore((state) => state.leads)
  const { insights } = useInsights(leads)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Product insights</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Rule-based recommendations</h1>
        <p className="mt-2 text-sm text-slate-600">The system automatically surfaces the next best action based on pipeline risk and conversion health.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {insights.length === 0 ? (
          <Card className="lg:col-span-3">
            <CardContent><p className="text-sm text-slate-500">No recommendations right now. Your team is operating smoothly.</p></CardContent>
          </Card>
        ) : insights.map((insight) => (
          <Card key={insight.title}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                <CardTitle>{insight.title}</CardTitle>
              </div>
              <CardDescription>{insight.priority} priority</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600">{insight.description}</p>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <ArrowRightCircle className="h-4 w-4" /> Recommended action
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
