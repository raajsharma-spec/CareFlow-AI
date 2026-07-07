import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lead } from '../types'

interface LeadStore {
  leads: Lead[]
  addLead: (lead: Lead) => void
  updateLead: (id: string, lead: Partial<Lead>) => void
  deleteLead: (id: string) => void
  reorderLead: (id: string, status: Lead['status']) => void
}

const initialLeads: Lead[] = [
  {
    id: 'lead-1',
    patientName: 'Amira Khan',
    phone: '+1 555 0148',
    clinic: 'Northstar Dental',
    assignedCounselor: 'Mina Patel',
    leadSource: 'Website',
    status: 'New',
    priority: 'High',
    nextFollowUp: '2026-07-06',
    notes: 'Interested in full smile package.',
    createdAt: '2026-06-20',
    conversionValue: 1800,
  },
  {
    id: 'lead-2',
    patientName: 'Daniel Ortiz',
    phone: '+1 555 0182',
    clinic: 'Evergreen Clinic',
    assignedCounselor: 'Leo Chen',
    leadSource: 'Referral',
    status: 'Contacted',
    priority: 'Medium',
    nextFollowUp: '2026-07-08',
    notes: 'Requested pricing details.',
    createdAt: '2026-06-18',
    conversionValue: 1200,
  },
  {
    id: 'lead-3',
    patientName: 'Sana Idris',
    phone: '+1 555 0139',
    clinic: 'Harbor Care',
    assignedCounselor: 'Rahul Shah',
    leadSource: 'Clinic Partner',
    status: 'Consultation',
    priority: 'High',
    nextFollowUp: '2026-06-30',
    notes: 'Follow-up overdue by 3 days.',
    createdAt: '2026-06-10',
    conversionValue: 2600,
  },
  {
    id: 'lead-4',
    patientName: 'Mason Lee',
    phone: '+1 555 0177',
    clinic: 'BrightSmile',
    assignedCounselor: 'Nadia Brooks',
    leadSource: 'Instagram',
    status: 'Approved',
    priority: 'Medium',
    nextFollowUp: '2026-07-10',
    notes: 'Ready for treatment plan.',
    createdAt: '2026-06-16',
    conversionValue: 3100,
  },
  {
    id: 'lead-5',
    patientName: 'Olivia Grant',
    phone: '+1 555 0123',
    clinic: 'Luma Health',
    assignedCounselor: 'Arjun Singh',
    leadSource: 'Google Ads',
    status: 'Converted',
    priority: 'High',
    nextFollowUp: '2026-07-01',
    notes: 'Converted after consultation.',
    createdAt: '2026-06-05',
    conversionValue: 4200,
  },
  {
    id: 'lead-6',
    patientName: 'Noah Brooks',
    phone: '+1 555 0155',
    clinic: 'Orchid Wellness',
    assignedCounselor: 'Eva Martinez',
    leadSource: 'Website',
    status: 'Lost',
    priority: 'Low',
    nextFollowUp: '2026-06-21',
    notes: 'Decided to postpone.',
    createdAt: '2026-05-28',
    conversionValue: 0,
  },
]

export const useLeadStore = create<LeadStore>()(
  persist(
    (set) => ({
      leads: initialLeads,
      addLead: (lead) => set((state) => ({ leads: [lead, ...state.leads] })),
      updateLead: (id, updatedLead) =>
        set((state) => ({
          leads: state.leads.map((lead) => (lead.id === id ? { ...lead, ...updatedLead } : lead)),
        })),
      deleteLead: (id) => set((state) => ({ leads: state.leads.filter((lead) => lead.id !== id) })),
      reorderLead: (id, status) =>
        set((state) => ({
          leads: state.leads.map((lead) => (lead.id === id ? { ...lead, status } : lead)),
        })),
    }),
    { name: 'careflow-leads' },
  ),
)
