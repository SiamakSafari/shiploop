'use client'

import { formatDistanceToNow } from 'date-fns'

interface ShipLogEntry {
  id: string
  content: string
  created_at: string
}

interface ShipLogEntryProps {
  entry: ShipLogEntry
}

export function ShipLogEntry({ entry }: ShipLogEntryProps) {
  return (
    <div className="border-l-2 border-orange-500 pl-4 py-2">
      <div className="text-sm text-muted-foreground mb-1">
        {formatDistanceToNow(new Date(entry.created_at))} ago
      </div>
      <div className="prose prose-sm max-w-none">
        {entry.content}
      </div>
    </div>
  )
}