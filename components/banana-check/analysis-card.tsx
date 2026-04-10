'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles } from 'lucide-react'

interface AnalysisCardProps {
  title: string
  fields: Record<string, string>
  comment: string
  isLoading?: boolean
}

export function AnalysisCard({ title, fields, comment, isLoading = false }: AnalysisCardProps) {
  if (isLoading) {
    return (
      <Card className="border-2 border-primary/30 bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            Analyzing...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="h-4 bg-muted rounded animate-pulse" />
            <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 border-accent/30 bg-gradient-to-br from-card to-accent/5">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-accent-foreground" />
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          {Object.entries(fields).map(([key, value]) => (
            <div
              key={key}
              className="flex justify-between items-center py-2 px-3 bg-muted/50 rounded-lg"
            >
              <span className="text-sm text-muted-foreground">{key}</span>
              <span className="font-semibold text-foreground">{value}</span>
            </div>
          ))}
        </div>
        <div className="pt-2 border-t border-border">
          <p className="text-sm text-muted-foreground leading-relaxed">
            <span className="font-medium text-foreground">AI Insight: </span>
            {comment}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
