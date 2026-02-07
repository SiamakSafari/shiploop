'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { V1ShipLogRow, V1InsertTables } from '@/types/database-v1.types'

export function useShipLogs(projectId: string) {
  const [shipLogs, setShipLogs] = useState<V1ShipLogRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  const fetchShipLogs = async () => {
    if (!projectId) {
      setShipLogs([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('ship_logs')
        .select('*')
        .eq('project_id', projectId)
        .order('created_at', { ascending: false })

      if (error) throw error

      setShipLogs(data || [])
    } catch (err) {
      console.error('Error fetching ship logs:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch ship logs')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchShipLogs()
  }, [projectId])

  const createShipLog = async (content: string, userId: string, imageUrl?: string) => {
    try {
      const { data, error } = await supabase
        .from('ship_logs')
        .insert({
          project_id: projectId,
          user_id: userId,
          content,
          image_url: imageUrl,
        })
        .select()
        .single()

      if (error) throw error

      // Refresh ship logs
      fetchShipLogs()

      return data
    } catch (err) {
      console.error('Error creating ship log:', err)
      throw err
    }
  }

  const updateShipLog = async (id: string, updates: { content?: string; image_url?: string }) => {
    try {
      const { data, error } = await supabase
        .from('ship_logs')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      // Refresh ship logs
      fetchShipLogs()

      return data
    } catch (err) {
      console.error('Error updating ship log:', err)
      throw err
    }
  }

  const deleteShipLog = async (id: string) => {
    try {
      const { error } = await supabase
        .from('ship_logs')
        .delete()
        .eq('id', id)

      if (error) throw error

      // Refresh ship logs
      fetchShipLogs()
    } catch (err) {
      console.error('Error deleting ship log:', err)
      throw err
    }
  }

  return {
    shipLogs,
    loading,
    error,
    createShipLog,
    updateShipLog,
    deleteShipLog,
    refetch: fetchShipLogs,
  }
}

// Hook for getting recent ship logs across all projects for a user
export function useRecentShipLogs(userId?: string, limit = 10) {
  const [shipLogs, setShipLogs] = useState<(V1ShipLogRow & { project_name: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createClient()

  useEffect(() => {
    const fetchRecentShipLogs = async () => {
      if (!userId) {
        setShipLogs([])
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const { data, error } = await supabase
          .from('ship_logs')
          .select(`
            *,
            projects!inner (
              name
            )
          `)
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(limit)

        if (error) throw error

        // Transform the data to flatten project name
        const transformedData = data?.map(log => ({
          ...log,
          project_name: (log.projects as any).name
        })) || []

        setShipLogs(transformedData)
      } catch (err) {
        console.error('Error fetching recent ship logs:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch recent ship logs')
      } finally {
        setLoading(false)
      }
    }

    fetchRecentShipLogs()
  }, [userId, limit])

  return { shipLogs, loading, error }
}