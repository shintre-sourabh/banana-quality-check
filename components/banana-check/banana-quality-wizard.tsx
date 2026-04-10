'use client'

import { useState } from 'react'
import { ProgressHeader } from './progress-header'
import { NavButtons } from './nav-buttons'
import { FarmInfoSlide } from './slides/farm-info-slide'
import { PhotoSlide } from './slides/photo-slide'
import { SummarySlide } from './slides/summary-slide'
import { type FormData, initialFormData, dummyAnalysis } from '@/lib/types'
import { Banana, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

const TOTAL_STEPS = 6

const slideConfig = [
  { title: 'Farm Information' },
  { title: 'Close-up Photo' },
  { title: 'Leaf Photo' },
  { title: 'Bunch Photo' },
  { title: 'Full View Photo' },
  { title: 'Summary' },
]

export function BananaQualityWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isComplete, setIsComplete] = useState(false)

  const goNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1)
    } else {
      setIsComplete(true)
    }
  }

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const resetForm = () => {
    setFormData(initialFormData)
    setCurrentStep(1)
    setIsComplete(false)
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-6 max-w-sm">
          <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mx-auto">
            <Banana className="w-12 h-12 text-accent-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Assessment Complete!
            </h1>
            <p className="text-muted-foreground">
              Your banana quality check has been saved successfully. The data is ready for processing.
            </p>
          </div>
          <Button
            size="lg"
            onClick={resetForm}
            className="h-14 px-8 text-base font-semibold"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Start New Assessment
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <ProgressHeader
        currentStep={currentStep}
        totalSteps={TOTAL_STEPS}
        title={slideConfig[currentStep - 1].title}
      />

      <main className="flex-1 overflow-y-auto px-4 py-6 pb-28">
        <div className="max-w-lg mx-auto">
          {currentStep === 1 && (
            <FarmInfoSlide
              data={formData.farmInfo}
              onChange={(data) => setFormData({ ...formData, farmInfo: data })}
            />
          )}

          {currentStep === 2 && (
            <PhotoSlide
              title="Banana Bunch Close-up"
              description="Capture a close-up photo of the banana fingers"
              uploadLabel="Close-up Photo"
              uploadDescription="Take a clear close-up shot showing the banana surface and shape"
              data={formData.closeUpPhoto}
              onChange={(data) => setFormData({ ...formData, closeUpPhoto: data })}
              analysisData={dummyAnalysis.closeUp}
            />
          )}

          {currentStep === 3 && (
            <PhotoSlide
              title="Top Leaf Photo"
              description="Capture the top leaf of the banana plant"
              uploadLabel="Leaf Photo"
              uploadDescription="Take a photo showing the leaf condition and color"
              data={formData.leafPhoto}
              onChange={(data) => setFormData({ ...formData, leafPhoto: data })}
              analysisData={dummyAnalysis.leaf}
            />
          )}

          {currentStep === 4 && (
            <PhotoSlide
              title="Whole Bunch Photo"
              description="Capture the entire banana bunch"
              uploadLabel="Whole Bunch Photo"
              uploadDescription="Take a photo showing the full bunch structure"
              data={formData.wholeBunchPhoto}
              onChange={(data) => setFormData({ ...formData, wholeBunchPhoto: data })}
              analysisData={dummyAnalysis.wholeBunch}
            />
          )}

          {currentStep === 5 && (
            <PhotoSlide
              title="Fruit Bunch Full View"
              description="Final overview of the banana bunch"
              uploadLabel="Full View Photo"
              uploadDescription="Capture a complete view for final quality assessment"
              data={formData.fullViewPhoto}
              onChange={(data) => setFormData({ ...formData, fullViewPhoto: data })}
              analysisData={dummyAnalysis.fullView}
            />
          )}

          {currentStep === 6 && <SummarySlide data={formData} />}
        </div>
      </main>

      <NavButtons
        onBack={goBack}
        onNext={goNext}
        showBack={currentStep > 1}
        isLastStep={currentStep === TOTAL_STEPS}
        nextLabel={currentStep === TOTAL_STEPS ? 'Submit Assessment' : undefined}
      />
    </div>
  )
}
