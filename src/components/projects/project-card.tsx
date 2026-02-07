'use client'

import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { ExternalLink, Github } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface Project {
  id: string
  name: string
  description?: string
  status: 'idea' | 'building' | 'launched' | 'growing' | 'dead'
  url?: string
  repo_url?: string
  updated_at: string
}

interface ProjectCardProps {
  project: Project
}

const statusConfig = {
  idea: { emoji: '💡', label: 'Idea', variant: 'secondary' as const },
  building: { emoji: '🔨', label: 'Building', variant: 'default' as const },
  launched: { emoji: '🚀', label: 'Launched', variant: 'default' as const },
  growing: { emoji: '📈', label: 'Growing', variant: 'default' as const },
  dead: { emoji: '💀', label: 'Dead', variant: 'destructive' as const },
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusInfo = statusConfig[project.status]
  
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <Link 
              href={`/dashboard/projects/${project.id}`}
              className="text-lg font-semibold hover:underline"
            >
              {project.name}
            </Link>
            {project.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {project.description}
              </p>
            )}
          </div>
          <Badge variant={statusInfo.variant} className="ml-2">
            {statusInfo.emoji} {statusInfo.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Links */}
        <div className="flex items-center gap-2">
          {project.url && (
            <Button variant="ghost" size="sm" asChild>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-1" />
                Live
              </a>
            </Button>
          )}
          {project.repo_url && (
            <Button variant="ghost" size="sm" asChild>
              <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-1" />
                Code
              </a>
            </Button>
          )}
        </div>
        
        {/* Last updated */}
        <div className="text-xs text-muted-foreground">
          Last updated {formatDistanceToNow(new Date(project.updated_at))} ago
        </div>
      </CardContent>
    </Card>
  )
}