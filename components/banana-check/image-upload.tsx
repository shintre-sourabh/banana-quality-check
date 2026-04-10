'use client'

import { useRef, useState } from 'react'
import { Camera, Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface ImageUploadProps {
  imageUrl: string | null
  onImageChange: (url: string | null) => void
  label: string
  description: string
}

export function ImageUpload({ imageUrl, onImageChange, label, description }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      onImageChange(url)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFileSelect(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const removeImage = () => {
    onImageChange(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground">{label}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>

      {imageUrl ? (
        <div className="relative rounded-xl overflow-hidden border-2 border-primary bg-muted">
          <div className="relative aspect-[4/3]">
            <Image
              src={imageUrl}
              alt="Uploaded preview"
              fill
              className="object-cover"
            />
          </div>
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-3 right-3 h-10 w-10 rounded-full shadow-lg"
            onClick={removeImage}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      ) : (
        <div
          className={`
            relative border-2 border-dashed rounded-xl p-8 transition-all
            ${isDragging ? 'border-primary bg-primary/10' : 'border-border bg-muted/50'}
          `}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleInputChange}
            className="hidden"
          />

          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Camera className="w-8 h-8 text-primary-foreground" />
            </div>
            
            <div className="text-center">
              <p className="text-foreground font-medium">Tap to capture or upload</p>
              <p className="text-sm text-muted-foreground mt-1">
                Drag and drop or click below
              </p>
            </div>

            <div className="flex gap-3 w-full">
              <Button
                variant="default"
                size="lg"
                className="flex-1 h-12"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="w-5 h-5 mr-2" />
                Camera
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex-1 h-12"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-5 h-5 mr-2" />
                Upload
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
