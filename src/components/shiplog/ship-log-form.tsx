'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

interface ShipLogFormProps {
  projectId: string
}

export function ShipLogForm({ projectId }: ShipLogFormProps) {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setIsSubmitting(true)
    
    try {
      // TODO: Replace with actual Supabase mutation
      console.log('Creating ship log:', { projectId, content })
      
      // Reset form
      setContent('')
    } catch (error) {
      console.error('Failed to create ship log:', error)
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