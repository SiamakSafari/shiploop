'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useShipLogs } from '@/hooks/use-ship-logs'
import { useUser } from '@/hooks/use-user'
import { toast } from 'sonner'

interface ShipLogFormProps {
  projectId: string
}

export function ShipLogForm({ projectId }: ShipLogFormProps) {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { user } = useUser()
  const { createShipLog } = useShipLogs(projectId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    if (!user) {
      toast.error('You must be logged in to create ship logs')
      return
    }

    setIsSubmitting(true)
    
    try {
      await createShipLog(content.trim(), user.id)
      toast.success('Ship log posted!')
      
      // Reset form
      setContent('')
    } catch (error) {
      console.error('Failed to create ship log:', error)
      toast.error('Failed to post ship log')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Describe what you shipped today... Features added, bugs fixed, progress made, lessons learned."
        rows={4}
        disabled={isSubmitting}
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={!content.trim() || isSubmitting}>
          {isSubmitting ? 'Posting...' : 'Ship It! 🚀'}
        </Button>
      </div>
    </form>
  )
}