import { timestampCell } from '@/composables/useTimelinePreferences'

// Rows for the plain list pages of doctypes from other apps (see DocList.vue).

export interface ListColumn {
  key: string
  label?: string
  type?: string
  align?: string
  width?: string
}

export interface DocList {
  data?: {
    data: Record<string, unknown>[]
    rows: string[]
    columns: ListColumn[]
    view_type: string
    page_length_count: number
    row_count: number
    total_count: number
  }
  params?: { filters?: Record<string, unknown> }
  reload?: () => void
}

const statusColorMap: Record<string, string> = {
  Draft: 'gray',
  Scheduled: 'blue',
  Queued: 'blue',
  'In Progress': 'orange',
  Paused: 'amber',
  Completed: 'green',
  'Partially Failed': 'amber',
  Failed: 'red',
  Cancelled: 'gray',
}

export function getDocRow(row: string, doc: Record<string, unknown>) {
  if (row === 'status') {
    const status = (doc.status as string) || ''
    return { label: status, color: statusColorMap[status] || 'gray' }
  }
  if (['modified', 'creation', 'scheduled_time'].includes(row)) {
    return timestampCell(doc[row])
  }
  return doc[row]
}
