'use client'

interface ProgressHeaderProps {
  currentStep: number
  totalSteps: number
  title: string
}

export function ProgressHeader({ currentStep, totalSteps, title }: ProgressHeaderProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-sm font-semibold text-foreground">{title}</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
