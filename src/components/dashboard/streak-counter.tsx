'use client'

import { Card, CardContent } from '@/components/ui/card'

interface StreakCounterProps {
  current: number
}

export function StreakCounter({ current }: StreakCounterProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-500 mb-1">
            {current} 🔥
          </div>
          <div className="text-sm text-muted-foreground">
            {current === 1 ? 'day shipping' : 'days shipping'}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}