'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { useChecklist } from '@/hooks/use-checklist'
import { toast } from 'sonner'
import type { V1ChecklistItemRow } from '@/types/database-v1.types'

interface ChecklistListProps {
  items: V1ChecklistItemRow[]
  projectId: string
}

export function ChecklistList({ items, projectId }: ChecklistListProps) {
  const [newItemLabel, setNewItemLabel] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { toggleItem, addItem } = useChecklist(projectId)

  const completedCount = items.filter(item => item.is_completed).length
  const progressPercentage = items.length > 0 ? (completedCount / items.length) * 100 : 0

  const handleToggleItem = async (itemId: string, completed: boolean) => {
    try {
      await toggleItem(itemId, completed)
    } catch (error) {
      console.error('Failed to update checklist item:', error)
      toast.error('Failed to update checklist item')
    }
  }

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newItemLabel.trim()) return

    setIsSubmitting(true)

    try {
      await addItem(newItemLabel.trim())
      toast.success('Checklist item added!')
      
      setNewItemLabel('')
      setIsAdding(false)
    } catch (error) {
      console.error('Failed to add checklist item:', error)
      toast.error('Failed to add checklist item')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Progress</span>
          <span>{completedCount}/{items.length} completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-orange-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-start gap-3">
            <Checkbox
              id={item.id}
              checked={item.is_completed}
              onCheckedChange={(checked) => handleToggleItem(item.id, checked as boolean)}
              className="mt-1"
            />
            <label
              htmlFor={item.id}
              className={`text-sm cursor-pointer ${
                item.is_completed ? 'line-through text-muted-foreground' : ''
              }`}
            >
              {item.label}
            </label>
          </div>
        ))}
      </div>

      {/* Add New Item */}
      {isAdding ? (
        <form onSubmit={handleAddItem} className="flex gap-2">
          <Input
            value={newItemLabel}
            onChange={(e) => setNewItemLabel(e.target.value)}
            placeholder="Add custom checklist item..."
            className="flex-1"
            autoFocus
            disabled={isSubmitting}
          />
          <Button type="submit" size="sm" disabled={isSubmitting || !newItemLabel.trim()}>
            {isSubmitting ? 'Adding...' : 'Add'}
          </Button>
          <Button 
            type="button" 
            size="sm" 
            variant="ghost"
            onClick={() => {
              setIsAdding(false)
              setNewItemLabel('')
            }}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        </form>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsAdding(true)}
          className="w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Custom Item
        </Button>
      )}
    </div>
  )
}