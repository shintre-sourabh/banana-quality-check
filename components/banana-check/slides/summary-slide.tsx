'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Clock, XCircle, MapPin, Calendar, Sparkles, TrendingUp } from 'lucide-react'
import Image from 'next/image'
import type { FormData } from '@/lib/types'

interface SummarySlideProps {
  data: FormData
}

export function SummarySlide({ data }: SummarySlideProps) {
  // Simulated final decision based on collected data
  const decision = {
    action: 'HARVEST NOW' as const,
    confidence: 92,
    notes: 'Based on the analysis of all submitted images and farm data, the banana bunch shows optimal ripeness indicators. Surface condition is clean, leaf health is good, and the overall quality score indicates premium grade produce.',
  }

  const getDecisionStyles = (action: string) => {
    switch (action) {
      case 'HARVEST NOW':
        return {
          bg: 'bg-accent',
          text: 'text-accent-foreground',
          icon: CheckCircle2,
        }
      case 'WAIT':
        return {
          bg: 'bg-warning',
          text: 'text-warning-foreground',
          icon: Clock,
        }
      case 'REJECT':
        return {
          bg: 'bg-destructive',
          text: 'text-destructive-foreground',
          icon: XCircle,
        }
      default:
        return {
          bg: 'bg-muted',
          text: 'text-muted-foreground',
          icon: Clock,
        }
    }
  }

  const decisionStyle = getDecisionStyles(decision.action)
  const DecisionIcon = decisionStyle.icon

  const images = [
    { url: data.closeUpPhoto.imageUrl, label: 'Close-up' },
    { url: data.leafPhoto.imageUrl, label: 'Leaf' },
    { url: data.wholeBunchPhoto.imageUrl, label: 'Bunch' },
    { url: data.fullViewPhoto.imageUrl, label: 'Full View' },
  ].filter((img) => img.url)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">Quality Assessment Summary</h2>
        <p className="text-muted-foreground mt-1">
          Complete overview of your banana quality check
        </p>
      </div>

      {/* Final Decision Card */}
      <Card className={`border-2 ${decisionStyle.bg} ${decisionStyle.text}`}>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center">
            <DecisionIcon className="w-16 h-16 mb-4" />
            <h3 className="text-2xl font-bold mb-2">{decision.action}</h3>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" />
              <span className="text-lg font-semibold">
                Confidence: {decision.confidence}%
              </span>
            </div>
            <p className="text-sm opacity-90 leading-relaxed max-w-sm">
              {decision.notes}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Farm Info Summary */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Farm Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-muted-foreground">Location</p>
              <p className="font-medium text-foreground">{data.farmInfo.location || 'N/A'}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-muted-foreground">Acreage</p>
              <p className="font-medium text-foreground">{data.farmInfo.acreage || 'N/A'}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-muted-foreground">Row Distance</p>
              <p className="font-medium text-foreground">{data.farmInfo.rowDistance || 'N/A'} m</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-muted-foreground">Plant Distance</p>
              <p className="font-medium text-foreground">{data.farmInfo.plantDistance || 'N/A'} m</p>
            </div>
          </div>
          {data.farmInfo.plantationDate && (
            <div className="flex items-center gap-2 text-sm bg-muted/50 rounded-lg p-3">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Planted:</span>
              <span className="font-medium text-foreground">{data.farmInfo.plantationDate}</span>
            </div>
          )}
          {data.farmInfo.harvestStatus && (
            <Badge variant="secondary" className="mt-2">
              {data.farmInfo.harvestStatus === 'ready' ? 'Ready to Harvest' : 'Wait for a Few Days'}
            </Badge>
          )}
        </CardContent>
      </Card>

      {/* Uploaded Images */}
      {images.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Captured Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {images.map((img, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-border">
                  <Image
                    src={img.url!}
                    alt={img.label}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                    <p className="text-xs text-white font-medium">{img.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Analysis Summary */}
      <Card className="border-accent/30">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            AI Analysis Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.closeUpPhoto.analysis && (
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-1">Close-up Analysis</p>
              <p className="text-xs text-muted-foreground">
                Shape: {data.closeUpPhoto.analysis.fields.Shape} | 
                Surface: {data.closeUpPhoto.analysis.fields['Surface Condition']}
              </p>
            </div>
          )}
          {data.leafPhoto.analysis && (
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-1">Leaf Health</p>
              <p className="text-xs text-muted-foreground">
                Condition: {data.leafPhoto.analysis.fields['Leaf Condition']}
              </p>
            </div>
          )}
          {data.wholeBunchPhoto.analysis && (
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-1">Bunch Structure</p>
              <p className="text-xs text-muted-foreground">
                Score: {data.wholeBunchPhoto.analysis.fields['Overall Quality Score']} | 
                Density: {data.wholeBunchPhoto.analysis.fields['Density / Compactness']}
              </p>
            </div>
          )}
          {data.fullViewPhoto.analysis && (
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-1">Final Grade</p>
              <p className="text-xs text-muted-foreground">
                Grade: {data.fullViewPhoto.analysis.fields['Overall Grade']}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes */}
      {data.farmInfo.notes && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Additional Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{data.farmInfo.notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
