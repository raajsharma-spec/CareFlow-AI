import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Trash2, PencilLine, ArrowUpDown } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { useLeadStore } from '../store/useLeadStore'
import type { Lead, LeadSource, LeadStatus, Priority } from '../types'

const statusOptions: LeadStatus[] = ['New', 'Contacted', 'Consultation', 'Approved', 'Converted', 'Lost']
const priorityOptions: Priority[] = ['Low', 'Medium', 'High']
const sourceOptions: LeadSource[] = ['Website', 'Referral', 'Clinic Partner', 'Instagram', 'Google Ads']

const blankLead: Omit<Lead, 'id' | 'createdAt' | 'conversionValue'> = {
  patientName: '',
  phone: '',
  clinic: '',
  assignedCounselor: '',
  leadSource: 'Website',
  status: 'New',
  priority: 'Medium',
  nextFollowUp: '',
  notes: '',
}

export function LeadManagementPage() {
  const leads = useLeadStore((state) => state.leads)
  const addLead = useLeadStore((state) => state.addLead)
  const updateLead = useLeadStore((state) => state.updateLead)
  const deleteLead = useLeadStore((state) => state.deleteLead)

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All')
  const [sortBy, setSortBy] = useState<'createdAt' | 'nextFollowUp' | 'priority'>('createdAt')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState(blankLead)

  const visibleLeads = useMemo(() => {
    const filtered = leads.filter((lead) => {
      const matchesQuery = [lead.patientName, lead.clinic, lead.assignedCounselor, lead.notes]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase())
      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter
      return matchesQuery && matchesStatus
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'nextFollowUp') return a.nextFollowUp.localeCompare(b.nextFollowUp)
      if (sortBy === 'priority') return priorityWeight[b.priority] - priorityWeight[a.priority]
      return b.createdAt.localeCompare(a.createdAt)
    })
  }, [leads, query, sortBy, statusFilter])

  const resetDraft = () => {
    setDraft(blankLead)
    setEditingId(null)
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const payload: Lead = {
      id: editingId ?? `${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      conversionValue: 0,
      ...draft,
      nextFollowUp: draft.nextFollowUp || new Date().toISOString().slice(0, 10),
    }

    if (editingId) {
      updateLead(editingId, payload)
    } else {
      addLead(payload)
    }
    resetDraft()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Lead operations</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">CareFlow lead management</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">Create, refine, and organize leads with search, filtering, and rapid follow-up status updates.</p>
        </div>
        <Button onClick={() => setDraft(blankLead)} className="w-fit"><Plus className="mr-2 h-4 w-4" />Add lead</Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Leads</CardTitle>
            <CardDescription>Search, filter, sort, and manage each record.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-3 md:flex-row">
              <label className="flex flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                <Search className="h-4 w-4 text-slate-400" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search leads" className="w-full bg-transparent outline-none" />
              </label>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as LeadStatus | 'All')} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm">
                <option value="All">All statuses</option>
                {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
              <button onClick={() => setSortBy(sortBy === 'createdAt' ? 'nextFollowUp' : 'createdAt')} className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm">
                <ArrowUpDown className="h-4 w-4" /> Sort
              </button>
            </div>

            <div className="space-y-3">
              {visibleLeads.map((lead) => (
                <motion.div key={lead.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-semibold">{lead.patientName}</p>
                      <p className="text-sm text-slate-500">{lead.clinic} · {lead.assignedCounselor}</p>
                      <p className="mt-1 text-sm text-slate-600">Next follow-up {lead.nextFollowUp}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => { setEditingId(lead.id); setDraft(lead) }}><PencilLine className="mr-2 h-4 w-4" />Edit</Button>
                      <Button variant="outline" onClick={() => deleteLead(lead.id)}><Trash2 className="mr-2 h-4 w-4" />Delete</Button>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1">{lead.status}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1">{lead.priority}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1">{lead.leadSource}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Edit lead' : 'Add a new lead'}</CardTitle>
            <CardDescription>Capture the fields needed for strong care coordination.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-3" onSubmit={handleSubmit}>
              <input required value={draft.patientName} onChange={(event) => setDraft({ ...draft, patientName: event.target.value })} placeholder="Patient Name" className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" />
              <input required value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} placeholder="Phone" className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" />
              <input required value={draft.clinic} onChange={(event) => setDraft({ ...draft, clinic: event.target.value })} placeholder="Clinic" className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" />
              <input required value={draft.assignedCounselor} onChange={(event) => setDraft({ ...draft, assignedCounselor: event.target.value })} placeholder="Assigned Counselor" className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" />
              <select value={draft.leadSource} onChange={(event) => setDraft({ ...draft, leadSource: event.target.value as LeadSource })} className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm">
                {sourceOptions.map((source) => <option key={source} value={source}>{source}</option>)}
              </select>
              <select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as LeadStatus })} className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm">
                {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
              <select value={draft.priority} onChange={(event) => setDraft({ ...draft, priority: event.target.value as Priority })} className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm">
                {priorityOptions.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
              </select>
              <input type="date" value={draft.nextFollowUp} onChange={(event) => setDraft({ ...draft, nextFollowUp: event.target.value })} className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" />
              <textarea value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} placeholder="Notes" className="min-h-24 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" />
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">Save lead</Button>
                <Button type="button" variant="outline" onClick={resetDraft}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const priorityWeight: Record<Priority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
}
