import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, BadgeCheck, CalendarClock, TrendingUp, UsersRound, X } from 'lucide-react'
import { useState } from 'react'
import { LeadCharts } from '../components/charts/LeadCharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { useLeadStore } from '../store/useLeadStore'
import { useInsights } from '../hooks/useInsights'

const stats = [
  { label: 'Total Leads', value: '24', icon: UsersRound, accent: 'from-slate-900 to-slate-700' },
  { label: 'Converted', value: '7', icon: BadgeCheck, accent: 'from-emerald-500 to-emerald-400' },
  { label: 'Pending Follow-ups', value: '9', icon: CalendarClock, accent: 'from-amber-500 to-orange-400' },
  { label: 'Lost', value: '3', icon: TrendingUp, accent: 'from-rose-500 to-rose-400' },
]

export function DashboardPage() {
  const [isWeeklyPlanOpen, setIsWeeklyPlanOpen] = useState(false)
  const leads = useLeadStore((state) => state.leads)
  const { converted, pending, insights } = useInsights(leads)
  const conversionRate = Math.round((converted / Math.max(leads.length, 1)) * 100)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">CareFlow AI</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Clinic lead management dashboard</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">A modern operating layer for growth teams managing leads, follow-ups, and conversion health across clinics.</p>
        </div>
        <Button className="w-fit" onClick={() => setIsWeeklyPlanOpen(true)}>Review weekly plan <ArrowRight className="ml-2 h-4 w-4" /></Button>
      </div>

      <AnimatePresence>
        {isWeeklyPlanOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4"
            onClick={() => setIsWeeklyPlanOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Weekly plan</p>
                  <h2 className="mt-1 text-2xl font-semibold">Focus priorities for the next 7 days</h2>
                </div>
                <button onClick={() => setIsWeeklyPlanOpen(false)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {[
                  { title: 'Service follow-up sprint', body: 'Re-engage the 3 overdue consult leads and confirm next calls.' },
                  { title: 'Counselor coverage check', body: 'Balance outreach load across Mina, Rahul, and Leo for better conversion pacing.' },
                  { title: 'Onboarding handoff', body: 'Prepare a short welcome sequence for approved leads to reduce drop-off.' },
                  { title: 'Clinic momentum review', body: 'Highlight Northstar Dental and BrightSmile as the strongest growth channels this week.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, accent }, index) => (
          <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
            <Card className="overflow-hidden">
              <div className={`h-1.5 bg-gradient-to-r ${accent}`} />
              <CardContent className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-3xl font-semibold">{value}</p>
                </div>
                <div className="rounded-2xl bg-slate-100 p-2">
                  <Icon className="h-5 w-5 text-slate-700" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Pipeline health</CardTitle>
            <CardDescription>Conversion velocity and lead movement across the funnel.</CardDescription>
          </CardHeader>
          <CardContent>
            <LeadCharts leads={leads} />
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Team snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl bg-slate-950 p-4 text-white">
                <p className="text-sm text-slate-300">Conversion rate</p>
                <p className="mt-2 text-3xl font-semibold">{conversionRate}%</p>
                <p className="mt-1 text-sm text-slate-400">{converted} conversions from {leads.length} active leads.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">Pending follow-ups</p>
                <p className="mt-2 text-2xl font-semibold">{pending}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Smart recommendations</CardTitle>
              <CardDescription>Rule-based guidance generated for your next moves.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {insights.length === 0 ? <p className="text-sm text-slate-500">No immediate recommendations. Great job keeping the pipeline healthy.</p> : insights.map((insight) => (
                <div key={insight.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-sm font-semibold">{insight.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{insight.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
