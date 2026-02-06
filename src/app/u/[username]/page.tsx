import Link from 'next/link'
import { ExternalLink, Github, Globe, Twitter } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface PageProps {
  params: { username: string }
}

// Mock data - will replace with Supabase queries
const mockProfile = {
  id: '1',
  username: 'siamak',
  display_name: 'Siamak',
  bio: 'Building micro-SaaS products with AI. Bootstrapped founder. Shipping daily.',
  avatar_url: 'https://github.com/siamak.png',
  twitter_handle: '21ada_',
  github_handle: 'siamak', 
  website_url: 'https://21ada.com',
  streak_current: 12,
  created_at: new Date('2026-01-15'),
}

const mockPublicProjects = [
  {
    id: '1',
    name: 'ImStillHere',
    description: 'Daily check-ins for solo living. Peace of mind for people who live alone.',
    status: 'launched' as const,
    url: 'https://imstillhere.xyz',
    latest_log: 'Added emergency contacts feature. Users can now set up automatic alerts.',
    updated_at: new Date('2026-02-05'),
  },
  {
    id: '2',
    name: 'AgentShield',
    description: 'Security scanner for AI agents. Detect vulnerabilities before they ship.',
    status: 'growing' as const,
    url: 'https://agentshield.dev',
    latest_log: 'Hit $500 MRR! Added enterprise team features and Slack integration.',
    updated_at: new Date('2026-02-04'),
  },
  {
    id: '3',
    name: 'Drift',
    description: 'Sleep optimization app with smart tracking and personalized insights.',
    status: 'building' as const,
    latest_log: 'Finished the iOS app. App Store review in progress. Android version next.',
    updated_at: new Date('2026-02-03'),
  },
]

const statusConfig = {
  idea: { emoji: '💡', label: 'Idea', variant: 'secondary' as const },
  building: { emoji: '🔨', label: 'Building', variant: 'default' as const },
  launched: { emoji: '🚀', label: 'Launched', variant: 'default' as const },
  growing: { emoji: '📈', label: 'Growing', variant: 'default' as const },
  dead: { emoji: '💀', label: 'Dead', variant: 'destructive' as const },
}

export default async function PublicProfilePage({ params }: PageProps) {
  // TODO: Fetch real profile data from Supabase
  // const profile = await getProfileByUsername(params.username)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-6">
              <Avatar className="w-24 h-24 mx-auto sm:mx-0">
                <AvatarImage src={mockProfile.avatar_url} alt={mockProfile.display_name} />
                <AvatarFallback className="text-xl">
                  {mockProfile.display_name?.slice(0, 2).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold mb-2">{mockProfile.display_name}</h1>
                <p className="text-muted-foreground text-sm mb-3">@{mockProfile.username}</p>
                {mockProfile.bio && (
                  <p className="text-gray-700 mb-4 max-w-2xl">{mockProfile.bio}</p>
                )}
                
                {/* Streak Badge */}
                <div className="mb-4">
                  <Badge variant="outline" className="text-orange-600 border-orange-200">
                    🔥 {mockProfile.streak_current} day shipping streak
                  </Badge>
                </div>
                
                {/* Links */}
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {mockProfile.website_url && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={mockProfile.website_url} target="_blank" rel="noopener noreferrer">
                        <Globe className="w-4 h-4 mr-1" />
                        Website
                      </a>
                    </Button>
                  )}
                  {mockProfile.twitter_handle && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={`https://x.com/${mockProfile.twitter_handle}`} target="_blank" rel="noopener noreferrer">
                        <Twitter className="w-4 h-4 mr-1" />
                        Twitter
                      </a>
                    </Button>
                  )}
                  {mockProfile.github_handle && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={`https://github.com/${mockProfile.github_handle}`} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-1" />
                        GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {mockPublicProjects.map((project, index) => {
                const statusInfo = statusConfig[project.status]
                return (
                  <div key={project.id}>
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-lg font-semibold">{project.name}</h3>
                            <Badge variant={statusInfo.variant}>
                              {statusInfo.emoji} {statusInfo.label}
                            </Badge>
                          </div>
                          {project.description && (
                            <p className="text-muted-foreground">{project.description}</p>
                          )}
                          {project.latest_log && (
                            <div className="border-l-2 border-orange-500 pl-4 py-2 bg-orange-50 rounded-r">
                              <p className="text-sm">{project.latest_log}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Updated {project.updated_at.toLocaleDateString()}
                              </p>
                            </div>
                          )}
                        </div>
                        {project.url && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={project.url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-1" />
                              Visit
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                    {index < mockPublicProjects.length - 1 && (
                      <Separator className="my-6" />
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Powered by{' '}
            <Button variant="link" className="p-0 h-auto text-sm" asChild>
              <Link href="/">ShipLoop</Link>
            </Button>
          </p>
        </div>
      </div>
    </div>
  )
}