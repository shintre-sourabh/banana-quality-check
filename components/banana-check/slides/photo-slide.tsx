'use client'

import { ImageUpload } from '../image-upload'
import { AnalysisCard } from '../analysis-card'
import type { ImageAnalysis } from '@/lib/types'

interface PhotoSlideProps {
  title: string
  description: string
  uploadLabel: string
  uploadDescription: string
  data: ImageAnalysis
  onChange: (data: ImageAnalysis) => void
  analysisData: {
    title: string
    fields: Record<string, string>
    comment: string
  }
}

export function PhotoSlide({
  title,
  description,
  uploadLabel,
  uploadDescription,
  data,
  onChange,
  analysisData,
}: PhotoSlideProps) {
  const handleImageChange = (url: string | null) => {
    onChange({
      imageUrl: url,
      analysis: url ? analysisData : null,
    })
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        <p className="text-muted-foreground mt-1">{description}</p>
      </div>

      <ImageUpload
        imageUrl={data.imageUrl}
        onImageChange={handleImageChange}
        label={uploadLabel}
        description={uploadDescription}
      />

      {data.imageUrl && data.analysis && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <AnalysisCard
            title={data.analysis.title}
            fields={data.analysis.fields}
            comment={data.analysis.comment}
          />
        </div>
      )}
    </div>
  )
}
