export type LeadStatus = 'New' | 'Contacted' | 'Consultation' | 'Approved' | 'Converted' | 'Lost'
export type Priority = 'Low' | 'Medium' | 'High'
export type LeadSource = 'Website' | 'Referral' | 'Clinic Partner' | 'Instagram' | 'Google Ads'

export interface Lead {
  id: string
  patientName: string
  phone: string
  clinic: string
  assignedCounselor: string
  leadSource: LeadSource
  status: LeadStatus
  priority: Priority
  nextFollowUp: string
  notes: string
  createdAt: string
  conversionValue: number
}

export interface Insight {
  title: string
  description: string
  type: 'follow-up' | 'reminder' | 'improvement'
  priority: 'High' | 'Medium' | 'Low'
}
