import { useMemo } from 'react'
import type { Insight, Lead } from '../types'

export function useInsights(leads: Lead[]) {
  return useMemo(() => {
    const total = leads.length
    const converted = leads.filter((lead) => lead.status === 'Converted').length
    const pending = leads.filter((lead) => lead.status !== 'Converted' && lead.status !== 'Lost').length
    const overdue = leads.filter((lead) => {
      const today = new Date('2026-07-06')
      const followUp = new Date(lead.nextFollowUp)
      return followUp < today && lead.status !== 'Converted' && lead.status !== 'Lost'
    }).length

    const insights: Insight[] = []

    if (overdue > 3) {
      insights.push({
        title: 'Follow-up backlog',
        description: 'More than 3 leads are overdue for follow-up. Route them to the next available counselor.',
        type: 'follow-up',
        priority: 'High',
      })
    }

    if (leads.some((lead) => lead.status === 'Consultation')) {
      insights.push({
        title: 'Consultation reminder',
        description: 'Leads sitting in consultation need a personal counselor reminder to keep momentum high.',
        type: 'reminder',
        priority: 'Medium',
      })
    }

    if (converted / Math.max(total, 1) < 0.2) {
      insights.push({
        title: 'Conversion opportunity',
        description: 'Conversion is below target. Consider refining the onboarding handoff and follow-up cadence.',
        type: 'improvement',
        priority: 'High',
      })
    }

    return { total, converted, pending, overdue, insights }
  }, [leads])
}
