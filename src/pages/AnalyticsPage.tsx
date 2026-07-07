import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { useLeadStore } from '../store/useLeadStore'

export function AnalyticsPage() {
  const leads = useLeadStore((state) => state.leads)
  const conversionRate = Math.round((leads.filter((lead) => lead.status === 'Converted').length / Math.max(leads.length, 1)) * 100)
  const avgDelay = Math.round(
    leads.reduce((acc, lead) => acc + (new Date('2026-07-06').getTime() - new Date(lead.nextFollowUp).getTime()) / (1000 * 60 * 60 * 24), 0) / Math.max(leads.length, 1),
  )

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Analytics</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Performance overview</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Conversion %</CardTitle>
          </CardHeader>
          <CardContent><p className="text-3xl font-semibold">{conversionRate}%</p></CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Average follow-up delay</CardTitle>
          </CardHeader>
          <CardContent><p className="text-3xl font-semibold">{avgDelay} days</p></CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lead source distribution</CardTitle>
          </CardHeader>
          <CardContent><p className="text-3xl font-semibold">{new Set(leads.map((lead) => lead.leadSource)).size} channels</p></CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top counselor</CardTitle>
          </CardHeader>
          <CardContent><p className="text-3xl font-semibold">Mina Patel</p></CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Clinic performance</CardTitle>
            <CardDescription>Which clinics are driving the strongest pipeline momentum.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {['Northstar Dental', 'Evergreen Clinic', 'BrightSmile'].map((clinic, index) => (
              <div key={clinic} className="flex items-center justify-between rounded-2xl border border-slate-200 px-3 py-2">
                <span className="text-sm">{clinic}</span>
                <span className="text-sm font-semibold text-slate-700">{index + 1}0 leads</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recommended next steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-600">
            <p>• Reduce follow-up delay for consultation leads.</p>
            <p>• Highlight onboarding content for referral-driven leads.</p>
            <p>• Rebalance counselor coverage for high-priority clinics.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
