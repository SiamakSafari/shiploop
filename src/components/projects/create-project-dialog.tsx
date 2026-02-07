'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useUser } from '@/hooks/use-user'
import { useProjects } from '@/hooks/use-projects'
import { toast } from 'sonner'

interface CreateProjectDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateProjectDialog({ open, onOpenChange }: CreateProjectDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'idea' as const,
    url: '',
    repo_url: '',
  })
  const [loading, setLoading] = useState(false)

  const { user } = useUser()
  const { createProject } = useProjects(user?.id)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) {
      toast.error('You must be logged in to create a project')
      return
    }

    setLoading(true)
    
    try {
      await createProject({
        name: formData.name,
        description: formData.description || null,
        status: formData.status,
        url: formData.url || null,
        repo_url: formData.repo_url || null,
      })

      toast.success('Project created successfully!')
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        status: 'idea',
        url: '',
        repo_url: '',
      })
      
      onOpenChange(false)
    } catch (error) {
      console.error('Failed to create project:', error)
      toast.error('Failed to create project')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium mb-2 block">
              Project Name *
            </label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. My Awesome App"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="text-sm font-medium mb-2 block">
              Description
            </label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What does this project do?"
              rows={3}
            />
          </div>

          <div>
            <label htmlFor="status" className="text-sm font-medium mb-2 block">
              Status
            </label>
            <Select
              value={formData.status}
              onValueChange={(value: any) => setFormData({ ...formData, status: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="idea">💡 Idea</SelectItem>
                <SelectItem value="building">🔨 Building</SelectItem>
                <SelectItem value="launched">🚀 Launched</SelectItem>
                <SelectItem value="growing">📈 Growing</SelectItem>
                <SelectItem value="dead">💀 Dead</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="url" className="text-sm font-medium mb-2 block">
              Live URL
            </label>
            <Input
              id="url"
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://myapp.com"
            />
          </div>

          <div>
            <label htmlFor="repo_url" className="text-sm font-medium mb-2 block">
              Repository URL
            </label>
            <Input
              id="repo_url"
              type="url"
              value={formData.repo_url}
              onChange={(e) => setFormData({ ...formData, repo_url: e.target.value })}
              placeholder="https://github.com/user/repo"
            />
          </div>

          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Project'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}