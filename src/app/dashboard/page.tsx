'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreateProjectDialog } from '@/components/projects/create-project-dialog'
import { ProjectCard } from '@/components/projects/project-card'
import { StreakCounter } from '@/components/dashboard/streak-counter'

// Mock data for now - will replace with Supabase queries
const mockProjects = [
  {
    id: '1',
    name: 'ImStillHere',
    description: 'Daily check-ins for solo living',
    status: 'building' as const,
    url: 'https://imstillhere.xyz',
    repo_url: 'https://github.com/user/imstillhere',
    updated_at: new Date('2026-02-05'),
  },
  {
    id: '2', 
    name: 'AgentShield',
    description: 'AI agent security scanner',
    status: 'launched' as const,
    url: 'https://agentshield.dev',
    updated_at: new Date('2026-02-04'),
  },
]

export default function Dashboard() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header with Streak */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Track what you ship. Share what you build.</p>
        </div>
        <StreakCounter current={3} />
      </div>

      {/* Projects Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Projects</CardTitle>
            <Button onClick={() => setCreateDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {mockProjects.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">No projects yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first project to start shipping!
              </p>
              <Button onClick={() => setCreateDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Project Dialog */}
      <CreateProjectDialog 
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />
    </div>
  )
}