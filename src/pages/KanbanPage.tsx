import { useState } from 'react'
import { motion } from 'framer-motion'
import { GripVertical } from 'lucide-react'
import { useLeadStore } from '../store/useLeadStore'
import type { Lead, LeadStatus } from '../types'

const columns: LeadStatus[] = ['New', 'Contacted', 'Consultation', 'Approved', 'Converted', 'Lost']

export function KanbanPage() {
  const leads = useLeadStore((state) => state.leads)
  const reorderLead = useLeadStore((state) => state.reorderLead)
  const [draggedId, setDraggedId] = useState<string | null>(null)

  const grouped = columns.reduce<Record<LeadStatus, Lead[]>>((acc, status) => {
    acc[status] = leads.filter((lead) => lead.status === status)
    return acc
  }, {} as Record<LeadStatus, Lead[]>)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Workflow</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Kanban board</h1>
        <p className="mt-2 text-sm text-slate-600">Drag and drop leads through the conversion journey.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-6">
        {columns.map((column) => (
          <div key={column} onDragOver={(event) => event.preventDefault()} onDrop={() => draggedId && reorderLead(draggedId, column)} className="rounded-3xl border border-slate-200 bg-white/70 p-3 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">{column}</h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{grouped[column].length}</span>
            </div>
            <div className="space-y-2">
              {grouped[column].map((lead) => (
                <motion.div key={lead.id} draggable onDragStart={() => setDraggedId(lead.id)} className="cursor-grab rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold">{lead.patientName}</p>
                      <p className="text-xs text-slate-500">{lead.clinic}</p>
                    </div>
                    <GripVertical className="h-4 w-4 text-slate-400" />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{lead.assignedCounselor}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded-full bg-white px-2 py-1">{lead.priority}</span>
                    <span className="rounded-full bg-white px-2 py-1">{lead.leadSource}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
