'use client'

import { ArrowLeft, ExternalLink, Github, Settings } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { ShipLogForm } from '@/components/shiplog/ship-log-form'
import { ShipLogEntry } from '@/components/shiplog/ship-log-entry'
import { ChecklistList } from '@/components/checklist/checklist-list'
import { useProject } from '@/hooks/use-projects'
import { useShipLogs } from '@/hooks/use-ship-logs'
import { useChecklist } from '@/hooks/use-checklist'
import { useUser } from '@/hooks/use-user'

interface PageProps {
  params: { id: string }
}

const statusConfig = {
  idea: { emoji: '💡', label: 'Idea', variant: 'secondary' as const },
  building: { emoji: '🔨', label: 'Building', variant: 'default' as const },
  launched: { emoji: '🚀', label: 'Launched', variant: 'default' as const },
  growing: { emoji: '📈', label: 'Growing', variant: 'default' as const },
  dead: { emoji: '💀', label: 'Dead', variant: 'destructive' as const },
}

export default function ProjectDetailPage({ params }: PageProps) {
  const { user } = useUser()
  const { project, loading: projectLoading, error: projectError } = useProject(params.id)
  const { shipLogs, loading: shipLogsLoading } = useShipLogs(params.id)
  const { items: checklistItems, completionPercentage, loading: checklistLoading } = useChecklist(params.id)

  if (projectLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-32" />
        </div>
        <Card>
          <CardHeader>
            <div className="space-y-2">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-96" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Skeleton className="h-9 w-24" />
              <Skeleton className="h-9 w-28" />
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (projectError || !project) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
        <Card>
          <CardContent className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">Project not found</h3>
            <p className="text-muted-foreground mb-4">
              {projectError || "This project doesn't exist or you don't have access to it."}
            </p>
            <Button asChild>
              <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const statusInfo = statusConfig[project.status]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      {/* Project Info */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold">{project.name}</h1>
                <Badge variant={statusInfo.variant}>
                  {statusInfo.emoji} {statusInfo.label}
                </Badge>
                {project.is_public && (
                  <Badge variant="outline">Public</Badge>
                )}
              </div>
              {project.description && (
                <p className="text-muted-foreground max-w-2xl">
                  {project.description}
                </p>
              )}
            </div>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            {project.url && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Site
                </a>
              </Button>
            )}
            {project.repo_url && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  Repository
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ship Log & Checklist Tabs */}
      <Tabs defaultValue="shiplog" className="space-y-4">
        <TabsList>
          <TabsTrigger value="shiplog">Ship Log</TabsTrigger>
          <TabsTrigger value="checklist">
            Launch Checklist
            {!checklistLoading && checklistItems.length > 0 && (
              <Badge variant="outline" className="ml-2">
                {completionPercentage}%
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="shiplog" className="space-y-4">
          {/* Ship Log Form */}
          <Card>
            <CardHeader>
              <CardTitle>What did you ship today?</CardTitle>
            </CardHeader>
            <CardContent>
              <ShipLogForm projectId={project.id} />
            </CardContent>
          </Card>

          {/* Ship Log Entries */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Updates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {shipLogsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                  ))}
                </div>
              ) : shipLogs.length > 0 ? (
                shipLogs.map((entry) => (
                  <ShipLogEntry key={entry.id} entry={entry} />
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    No ship logs yet. Start logging what you ship!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist">
          <Card>
            <CardHeader>
              <CardTitle>Launch Checklist</CardTitle>
              <p className="text-sm text-muted-foreground">
                Track your progress toward launch
              </p>
            </CardHeader>
            <CardContent>
              {checklistLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Skeleton className="h-4 w-4" />
                      <Skeleton className="h-4 w-48" />
                    </div>
                  ))}
                </div>
              ) : (
                <ChecklistList items={checklistItems} projectId={project.id} />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}