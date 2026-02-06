'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'

// Mock user data - will replace with Supabase
const mockUser = {
  id: '1',
  username: 'siamak',
  display_name: 'Siamak',
  bio: 'Building micro-SaaS products with AI. Bootstrapped founder. Shipping daily.',
  avatar_url: 'https://github.com/siamak.png',
  twitter_handle: '21ada_',
  github_handle: 'siamak',
  website_url: 'https://21ada.com',
}

export default function SettingsPage() {
  const [profile, setProfile] = useState(mockUser)
  const [isPublic, setIsPublic] = useState(true)

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      // TODO: Replace with actual Supabase mutation
      console.log('Updating profile:', profile)
    } catch (error) {
      console.error('Failed to update profile:', error)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and profile settings.</p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="display_name" className="text-sm font-medium mb-2 block">
                  Display Name
                </label>
                <Input
                  id="display_name"
                  value={profile.display_name}
                  onChange={(e) => setProfile({ ...profile, display_name: e.target.value })}
                  placeholder="Your display name"
                />
              </div>
              <div>
                <label htmlFor="username" className="text-sm font-medium mb-2 block">
                  Username
                </label>
                <Input
                  id="username"
                  value={profile.username}
                  onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                  placeholder="username"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  shiploop.com/u/{profile.username}
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="bio" className="text-sm font-medium mb-2 block">
                Bio
              </label>
              <Textarea
                id="bio"
                value={profile.bio || ''}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                placeholder="Tell people about yourself..."
                rows={3}
              />
            </div>

            <Separator />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="twitter_handle" className="text-sm font-medium mb-2 block">
                  Twitter Handle
                </label>
                <div className="flex items-center">
                  <span className="text-muted-foreground mr-2">@</span>
                  <Input
                    id="twitter_handle"
                    value={profile.twitter_handle || ''}
                    onChange={(e) => setProfile({ ...profile, twitter_handle: e.target.value })}
                    placeholder="username"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="github_handle" className="text-sm font-medium mb-2 block">
                  GitHub Handle
                </label>
                <Input
                  id="github_handle"
                  value={profile.github_handle || ''}
                  onChange={(e) => setProfile({ ...profile, github_handle: e.target.value })}
                  placeholder="username"
                />
              </div>
            </div>

            <div>
              <label htmlFor="website_url" className="text-sm font-medium mb-2 block">
                Website
              </label>
              <Input
                id="website_url"
                type="url"
                value={profile.website_url || ''}
                onChange={(e) => setProfile({ ...profile, website_url: e.target.value })}
                placeholder="https://yoursite.com"
              />
            </div>

            <Button type="submit">Save Changes</Button>
          </form>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Privacy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium">Public Profile</h4>
              <p className="text-sm text-muted-foreground">
                Allow others to see your profile and public projects
              </p>
            </div>
            <Switch
              checked={isPublic}
              onCheckedChange={setIsPublic}
            />
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Delete Account</h4>
              <p className="text-sm text-muted-foreground mb-4">
                This will permanently delete your account and all associated data. This action cannot be undone.
              </p>
              <Button variant="destructive" size="sm">
                Delete Account
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}