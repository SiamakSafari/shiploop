'use client'

import { useState } from 'react'
import { ArrowLeft, ExternalLink, Github, Settings } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ShipLogForm } from '@/components/shiplog/ship-log-form'
import { ShipLogEntry } from '@/components/shiplog/ship-log-entry'
import { ChecklistList } from '@/components/checklist/checklist-list'

interface PageProps {
  params: { id: string }
}

// Mock data - will replace with Supabase queries
const mockProject = {
  id: '1',
  name: 'ImStillHere',
  description: 'Daily check-ins for solo living. Simple peace of mind for people who live alone.',
  status: 'building' as const,
  url: 'https://imstillhere.xyz',
  repo_url: 'https://github.com/user/imstillhere',
  is_public: true,
  created_at: new Date('2026-01-15'),
  updated_at: new Date('2026-02-05'),
}

const mockShipLogs = [
  {
    id: '1',
    content: 'Added push notifications for daily check-ins. iOS and Android both working. Testing with 5 beta users.',
    created_at: new Date('2026-02-05T10:30:00'),
  },
  {
    id: '2', 
    content: 'Built the main dashboard. Clean, simple design. One-tap check-in working perfectly.',
    created_at: new Date('2026-02-04T14:22:00'),
  },
  {
    id: '3',
    content: 'Set up Supabase backend. User auth, database schema, and RLS policies all configured.',
    created_at: new Date('2026-02-03T16:45:00'),
  },
]

const mockChecklist = [
  { id: '1', label: 'Landing page live', is_completed: true, is_default: true },
  { id: '2', label: 'Auth / user accounts working', is_completed: true, is_default: true },
  { id: '3', label: 'Core feature functional', is_completed: true, is_default: true },
  { id: '4', label: 'Payments integrated', is_completed: false, is_default: true },
  { id: '5', label: 'Analytics installed', is_completed: false, is_default: true },
  { id: '6', label: 'Privacy policy & terms', is_completed: false, is_default: true },
  { id: '7', label: 'Social meta tags / OG image', is_completed: false, is_default: true },
  { id: '8', label: 'Product Hunt listing', is_completed: false, is_default: true },
  { id: '9', label: 'Launch tweet drafted', is_completed: false, is_default: true },
  { id: '10', label: 'Shared in 3+ communities', is_completed: false, is_default: true },
]

const statusConfig = {
  idea: { emoji: '💡', label: 'Idea', variant: 'secondary' as const },
  building: { emoji: '🔨', label: 'Building', variant: 'default' as const },
  launched: { emoji: '🚀', label: 'Launched', variant: 'default' as const },
  growing: { emoji: '📈', label: 'Growing', variant: 'default' as const },
  dead: { emoji: '💀', label: 'Dead', variant: 'destructive' as const },
}

export default function ProjectDetailPage({ params }: PageProps) {
  const statusInfo = statusConfig[mockProject.status]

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
                <h1 className="text-2xl font-bold">{mockProject.name}</h1>
                <Badge variant={statusInfo.variant}>
                  {statusInfo.emoji} {statusInfo.label}
                </Badge>
                {mockProject.is_public && (
                  <Badge variant="outline">Public</Badge>
                )}
              </div>
              {mockProject.description && (
                <p className="text-muted-foreground max-w-2xl">
                  {mockProject.description}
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
            {mockProject.url && (
              <Button variant="outline" size="sm" asChild>
                <a href={mockProject.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Site
                </a>
              </Button>
            )}
            {mockProject.repo_url && (
              <Button variant="outline" size="sm" asChild>
                <a href={mockProject.repo_url} target="_blank" rel="noopener noreferrer">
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
          <TabsTrigger value="checklist">Launch Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="shiplog" className="space-y-4">
          {/* Ship Log Form */}
          <Card>
            <CardHeader>
              <CardTitle>What did you ship today?</CardTitle>
            </CardHeader>
            <CardContent>
              <ShipLogForm projectId={mockProject.id} />
            </CardContent>
          </Card>

          {/* Ship Log Entries */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Updates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockShipLogs.map((entry) => (
                <ShipLogEntry key={entry.id} entry={entry} />
              ))}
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
              <ChecklistList items={mockChecklist} projectId={mockProject.id} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}