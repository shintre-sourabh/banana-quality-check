'use client'

import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Check } from 'lucide-react'

interface NavButtonsProps {
  onBack?: () => void
  onNext: () => void
  showBack?: boolean
  isLastStep?: boolean
  nextDisabled?: boolean
  nextLabel?: string
}

export function NavButtons({
  onBack,
  onNext,
  showBack = true,
  isLastStep = false,
  nextDisabled = false,
  nextLabel,
}: NavButtonsProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-lg">
      <div className="flex gap-3 max-w-lg mx-auto">
        {showBack && onBack && (
          <Button
            variant="outline"
            size="lg"
            onClick={onBack}
            className="flex-1 h-14 text-base font-semibold"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back
          </Button>
        )}
        <Button
          size="lg"
          onClick={onNext}
          disabled={nextDisabled}
          className="flex-1 h-14 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {nextLabel || (isLastStep ? 'Complete' : 'Next')}
          {isLastStep ? (
            <Check className="w-5 h-5 ml-1" />
          ) : (
            <ChevronRight className="w-5 h-5 ml-1" />
          )}
        </Button>
      </div>
    </div>
  )
}
