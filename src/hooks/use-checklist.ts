'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { V1ChecklistItemRow, V1InsertTables } from '@/types/database-v1.types'

export function useChecklist(projectId: string) {
  const [items, setItems] = useState<V1ChecklistItemRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  const fetchItems = async () => {
    if (!projectId) {
      setItems([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('checklist_items')
        .select('*')
        .eq('project_id', projectId)
        .order('sort_order', { ascending: true })

      if (error) throw error

      setItems(data || [])
    } catch (err) {
      console.error('Error fetching checklist items:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch checklist items')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [projectId])

  const addItem = async (label: string) => {
    try {
      const maxSortOrder = items.length > 0 ? Math.max(...items.map(item => item.sort_order)) : 0
      
      const { data, error } = await supabase
        .from('checklist_items')
        .insert({
          project_id: projectId,
          label,
          sort_order: maxSortOrder + 1,
          is_default: false,
        })
        .select()
        .single()

      if (error) throw error

      // Refresh items
      fetchItems()

      return data
    } catch (err) {
      console.error('Error adding checklist item:', err)
      throw err
    }
  }

  const toggleItem = async (id: string, isCompleted: boolean) => {
    try {
      const { data, error } = await supabase
        .from('checklist_items')
        .update({ is_completed: isCompleted })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      // Update local state immediately for better UX
      setItems(prev => prev.map(item => 
        item.id === id ? { ...item, is_completed: isCompleted } : item
      ))

      return data
    } catch (err) {
      console.error('Error toggling checklist item:', err)
      throw err
    }
  }

  const updateItem = async (id: string, updates: Partial<V1ChecklistItemRow>) => {
    try {
      const { data, error } = await supabase
        .from('checklist_items')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      // Refresh items
      fetchItems()

      return data
    } catch (err) {
      console.error('Error updating checklist item:', err)
      throw err
    }
  }

  const deleteItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from('checklist_items')
        .delete()
        .eq('id', id)

      if (error) throw error

      // Refresh items
      fetchItems()
    } catch (err) {
      console.error('Error deleting checklist item:', err)
      throw err
    }
  }

  const reorderItems = async (reorderedItems: V1ChecklistItemRow[]) => {
    try {
      // Update sort_order for all items
      const updates = reorderedItems.map((item, index) => ({
        id: item.id,
        sort_order: index
      }))

      const { error } = await supabase.rpc('bulk_update_checklist_sort_order', {
        updates
      })

      if (error) throw error

      // Refresh items
      fetchItems()
    } catch (err) {
      console.error('Error reordering checklist items:', err)
      // Fallback: update items one by one if bulk update fails
      try {
        for (let i = 0; i < reorderedItems.length; i++) {
          await supabase
            .from('checklist_items')
            .update({ sort_order: i })
            .eq('id', reorderedItems[i].id)
        }
        fetchItems()
      } catch (fallbackErr) {
        console.error('Fallback reorder also failed:', fallbackErr)
        throw err
      }
    }
  }

  const completionPercentage = items.length > 0 
    ? Math.round((items.filter(item => item.is_completed).length / items.length) * 100)
    : 0

  const completedCount = items.filter(item => item.is_completed).length
  const totalCount = items.length

  return {
    items,
    loading,
    error,
    addItem,
    toggleItem,
    updateItem,
    deleteItem,
    reorderItems,
    completionPercentage,
    completedCount,
    totalCount,
    refetch: fetchItems,
  }
}